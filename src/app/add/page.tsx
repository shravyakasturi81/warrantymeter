"use client";

import { useState, useEffect, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { v4 as uuidv4 } from "uuid";
import WarrantyForm from "@/components/WarrantyForm";
import { addWarranty, addPhoto } from "@/lib/db";
import { compressImage, generateThumbnail } from "@/lib/image-utils";
import { Warranty } from "@/lib/types";

function AddWarrantyContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const fromScan = searchParams.get("from") === "scan";

  const [initialData, setInitialData] = useState<Partial<Warranty>>({});
  const [initialPhotos, setInitialPhotos] = useState<File[]>([]);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (fromScan) {
      // Load OCR data from sessionStorage
      const ocrStr = sessionStorage.getItem("ocr_data");
      if (ocrStr) {
        try {
          const ocrData = JSON.parse(ocrStr);
          setInitialData({
            productName: ocrData.productName || "",
            brand: ocrData.brand || "",
            modelNumber: ocrData.modelNumber || "",
            serialNumber: ocrData.serialNumber || "",
            purchaseDate: ocrData.purchaseDate || "",
            purchasePrice: ocrData.purchasePrice || null,
            storeName: ocrData.storeName || "",
            invoiceNumber: ocrData.invoiceNumber || "",
          });
        } catch {
          // ignore parse errors
        }
        sessionStorage.removeItem("ocr_data");
      }

      // Load scanned photo
      const win = window as unknown as { __scanPhoto?: File };
      const scanPhoto = win.__scanPhoto;
      if (scanPhoto) {
        setInitialPhotos([scanPhoto]);
        delete win.__scanPhoto;
      }
    }
  }, [fromScan]);

  const handleSubmit = async (
    data: Omit<Warranty, "id" | "createdAt" | "updatedAt" | "photoIds">,
    photos: File[]
  ) => {
    setSaving(true);
    try {
      const warrantyId = uuidv4();
      const now = new Date().toISOString();
      const photoIds: string[] = [];

      // Process and save photos
      for (const file of photos) {
        const photoId = uuidv4();
        const compressed = await compressImage(file);
        const thumbnail = await generateThumbnail(file);

        await addPhoto({
          id: photoId,
          warrantyId,
          blob: compressed,
          thumbnailBlob: thumbnail,
          createdAt: now,
        });
        photoIds.push(photoId);
      }

      // Save warranty
      await addWarranty({
        id: warrantyId,
        ...data,
        photoIds,
        createdAt: now,
        updatedAt: now,
      });

      router.push("/");
    } catch (error) {
      console.error("Failed to save warranty:", error);
      alert("Failed to save. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div>
      <h1 className="font-display" style={{ fontSize: 24, fontWeight: 700, color: "var(--ink)", marginBottom: 4 }}>
        add warranty
      </h1>
      {fromScan && (
        <div className="sk-box" style={{ padding: "10px 14px", marginBottom: 12, borderColor: "var(--green)", background: "var(--green-tint)" }}>
          <p className="font-hand" style={{ fontSize: 13, color: "var(--green-deep)" }}>
            ✨ Fields pre-filled from scan. Please review and correct if needed.
          </p>
        </div>
      )}
      <p className="font-hand" style={{ fontSize: 13, color: "var(--ink-soft)", marginBottom: 12 }}>
        {fromScan
          ? "review the scanned details below"
          : "enter your warranty details"}
      </p>

      <WarrantyForm
        initialData={initialData}
        photoFiles={initialPhotos}
        onSubmit={handleSubmit}
        submitLabel={saving ? "Saving..." : "💾 Save Warranty"}
      />
    </div>
  );
}

export default function AddWarrantyPage() {
  return (
    <Suspense fallback={<div className="text-center py-12 font-hand" style={{ color: "var(--ink-soft)" }}>Loading...</div>}>
      <AddWarrantyContent />
    </Suspense>
  );
}
