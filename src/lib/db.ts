import { openDB, DBSchema, IDBPDatabase } from "idb";
import { Warranty, WarrantyPhoto } from "./types";

interface WarrantyMeterDB extends DBSchema {
  warranties: {
    key: string;
    value: Warranty;
    indexes: {
      "by-expiry": string;
      "by-category": string;
      "by-brand": string;
      "by-created": string;
    };
  };
  photos: {
    key: string;
    value: WarrantyPhoto;
    indexes: {
      "by-warranty": string;
    };
  };
}

const DB_NAME = "warrantymeter";
const DB_VERSION = 1;

let dbPromise: Promise<IDBPDatabase<WarrantyMeterDB>> | null = null;

function getDB(): Promise<IDBPDatabase<WarrantyMeterDB>> {
  if (!dbPromise) {
    dbPromise = openDB<WarrantyMeterDB>(DB_NAME, DB_VERSION, {
      upgrade(db) {
        const warrantyStore = db.createObjectStore("warranties", {
          keyPath: "id",
        });
        warrantyStore.createIndex("by-expiry", "expiryDate");
        warrantyStore.createIndex("by-category", "category");
        warrantyStore.createIndex("by-brand", "brand");
        warrantyStore.createIndex("by-created", "createdAt");

        const photoStore = db.createObjectStore("photos", { keyPath: "id" });
        photoStore.createIndex("by-warranty", "warrantyId");
      },
    });
  }
  return dbPromise;
}

// ---- Warranty CRUD ----

export async function getAllWarranties(): Promise<Warranty[]> {
  const db = await getDB();
  return db.getAllFromIndex("warranties", "by-expiry");
}

export async function getWarrantyById(
  id: string
): Promise<Warranty | undefined> {
  const db = await getDB();
  return db.get("warranties", id);
}

export async function addWarranty(warranty: Warranty): Promise<void> {
  const db = await getDB();
  await db.put("warranties", warranty);
}

export async function updateWarranty(warranty: Warranty): Promise<void> {
  const db = await getDB();
  await db.put("warranties", warranty);
}

export async function deleteWarranty(id: string): Promise<void> {
  const db = await getDB();
  const photos = await getPhotosByWarrantyId(id);
  const tx = db.transaction(["warranties", "photos"], "readwrite");
  for (const photo of photos) {
    await tx.objectStore("photos").delete(photo.id);
  }
  await tx.objectStore("warranties").delete(id);
  await tx.done;
}

// ---- Photo CRUD ----

export async function addPhoto(photo: WarrantyPhoto): Promise<void> {
  const db = await getDB();
  await db.put("photos", photo);
}

export async function getPhotoById(
  id: string
): Promise<WarrantyPhoto | undefined> {
  const db = await getDB();
  return db.get("photos", id);
}

export async function getPhotosByWarrantyId(
  warrantyId: string
): Promise<WarrantyPhoto[]> {
  const db = await getDB();
  return db.getAllFromIndex("photos", "by-warranty", warrantyId);
}

export async function deletePhoto(id: string): Promise<void> {
  const db = await getDB();
  await db.delete("photos", id);
}

// ---- Export / Import ----

export async function exportAllData(): Promise<string> {
  const db = await getDB();
  const warranties = await db.getAll("warranties");
  const photos = await db.getAll("photos");

  const photosWithBase64 = await Promise.all(
    photos.map(async (photo) => ({
      ...photo,
      blob: await blobToBase64(photo.blob),
      thumbnailBlob: await blobToBase64(photo.thumbnailBlob),
    }))
  );

  return JSON.stringify(
    { version: 1, warranties, photos: photosWithBase64 },
    null,
    2
  );
}

export async function importData(jsonStr: string): Promise<number> {
  const data = JSON.parse(jsonStr);
  if (!data.version || !data.warranties) {
    throw new Error("Invalid backup file format");
  }

  const db = await getDB();
  let count = 0;

  const tx = db.transaction(["warranties", "photos"], "readwrite");
  for (const warranty of data.warranties) {
    await tx.objectStore("warranties").put(warranty);
    count++;
  }

  if (data.photos) {
    for (const photo of data.photos) {
      await tx.objectStore("photos").put({
        ...photo,
        blob: base64ToBlob(photo.blob as string),
        thumbnailBlob: base64ToBlob(photo.thumbnailBlob as string),
      });
    }
  }
  await tx.done;
  return count;
}

// ---- Storage ----

export async function getStorageEstimate(): Promise<{
  used: number;
  quota: number;
} | null> {
  if (navigator.storage && navigator.storage.estimate) {
    const est = await navigator.storage.estimate();
    return { used: est.usage || 0, quota: est.quota || 0 };
  }
  return null;
}

export async function requestPersistentStorage(): Promise<boolean> {
  if (navigator.storage && navigator.storage.persist) {
    return navigator.storage.persist();
  }
  return false;
}

// ---- Helpers ----

function blobToBase64(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = reject;
    reader.readAsDataURL(blob);
  });
}

function base64ToBlob(dataUrl: string): Blob {
  const parts = dataUrl.split(",");
  const mime = parts[0].match(/:(.*?);/)?.[1] || "image/jpeg";
  const bytes = atob(parts[1]);
  const arr = new Uint8Array(bytes.length);
  for (let i = 0; i < bytes.length; i++) {
    arr[i] = bytes.charCodeAt(i);
  }
  return new Blob([arr], { type: mime });
}
