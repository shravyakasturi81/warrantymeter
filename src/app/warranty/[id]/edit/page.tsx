"use client";

import { useState, useEffect, useCallback } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { v4 as uuidv4 } from "uuid";
import WarrantyForm from "@/components/WarrantyForm";
import { getWarrantyById, updateWarranty, addPhoto } from "@/lib/db";
import { compressImage, generateThumbnail } from "@/lib/image-utils";
import { Warranty } from "@/lib/types";

export default function EditWarrantyPage() {
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;

  const [warranty, setWarranty] = useState<Warranty | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const loadWarranty = useCallback(async () => {
    try {
      const w = await getWarrantyById(id);
      if (!w) { router.push("/"); return; }
      setWarranty(w);
    } catch (err) {
      console.error("Failed to load warranty:", err);
    } finally {
      setLoading(false);
    }
  }, [id, router]);

  useEffect(() => {
    loadWarranty();
  }, [loadWarranty]);

  const handleSubmit = async (
    data: Omit<Warranty, "id" | "createdAt" | "updatedAt" | "photoIds">,
    newPhotos: File[]
  ) => {
    if (!warranty) return;
    setSaving(true);

    try {
      const now = new Date().toISOString();
      const newPhotoIds: string[] = [];

      // Process new photos
      for (const file of newPhotos) {
        const photoId = uuidv4();
        const compressed = await compressImage(file);
        const thumbnail = await generateThumbnail(file);

        await addPhoto({
          id: photoId,
          warrantyId: id,
          blob: compressed,
          thumbnailBlob: thumbnail,
          createdAt: now,
        });
        newPhotoIds.push(photoId);
      }

      await updateWarranty({
        ...warranty,
        ...data,
        photoIds: [...warranty.photoIds, ...newPhotoIds],
        updatedAt: now,
      });

      router.push(`/warranty/${id}`);
    } catch (error) {
      console.error("Failed to update warranty:", error);
      alert("Failed to save changes. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin h-8 w-8 rounded-full" style={{ border: "3px solid var(--rule)", borderTopColor: "var(--green)" }} />
      </div>
    );
  }

  if (!warranty) return null;

  return (
    <div>
      <Link href={`/warranty/${id}`} className="font-hand inline-flex items-center gap-1" style={{ fontSize: 13, color: "var(--ink-soft)", marginBottom: 12 }}>
        ← back
      </Link>

      <h1 className="font-display" style={{ fontSize: 24, fontWeight: 700, color: "var(--ink)", marginBottom: 4 }}>
        edit warranty
      </h1>
      <p className="font-hand" style={{ fontSize: 13, color: "var(--ink-soft)", marginBottom: 12 }}>
        update details for {warranty.productName}
      </p>

      <WarrantyForm
        initialData={warranty}
        onSubmit={handleSubmit}
        submitLabel={saving ? "Saving..." : "💾 Save Changes"}
      />
    </div>
  );
}
