"use client";

import { useState, useEffect, useCallback } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { getWarrantyById, getPhotosByWarrantyId, deleteWarranty } from "@/lib/db";
import { getDaysRemaining, getWarrantyStatus, formatDisplayDate, formatTimeRemaining, formatPrice } from "@/lib/date-utils";
import { categories } from "@/lib/categories";
import { blobToURL } from "@/lib/image-utils";
import { Warranty } from "@/lib/types";
import { categoryIcons, Ic } from "@/components/Icons";

export default function WarrantyDetailPage() {
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;

  const [warranty, setWarranty] = useState<Warranty | null>(null);
  const [photos, setPhotos] = useState<{ url: string; fullUrl: string }[]>([]);
  const [loading, setLoading] = useState(true);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [selectedPhoto, setSelectedPhoto] = useState<string | null>(null);

  const loadData = useCallback(async () => {
    try {
      const w = await getWarrantyById(id);
      if (!w) {
        router.push("/");
        return;
      }
      setWarranty(w);

      const p = await getPhotosByWarrantyId(id);
      setPhotos(
        p.map((photo) => ({
          url: blobToURL(photo.thumbnailBlob),
          fullUrl: blobToURL(photo.blob),
        }))
      );
    } catch (err) {
      console.error("Failed to load warranty:", err);
    } finally {
      setLoading(false);
    }
  }, [id, router]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const handleDelete = async () => {
    try {
      await deleteWarranty(id);
      router.push("/");
    } catch (err) {
      console.error("Failed to delete:", err);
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

  const daysRemaining = getDaysRemaining(warranty.expiryDate);
  const status = getWarrantyStatus(daysRemaining);
  const category = categories[warranty.category];
  const CategoryIcon = categoryIcons[warranty.category] || Ic.Shield;

  const statusColors: Record<string, { bg: string; text: string; border: string }> = {
    active: { bg: "var(--green-tint)", text: "var(--green-deep)", border: "var(--green)" },
    expiring: { bg: "var(--amber-tint)", text: "var(--amber-deep)", border: "var(--amber)" },
    expired: { bg: "var(--red-tint)", text: "var(--red-soft)", border: "var(--red-soft)" },
  };
  const sc = statusColors[status];

  return (
    <div>
      {/* Back */}
      <Link href="/" className="font-hand inline-flex items-center gap-1" style={{ fontSize: 13, color: "var(--ink-soft)", marginBottom: 12 }}>
        ← back
      </Link>

      {/* Hero card */}
      <div className="sk-box" style={{ padding: "18px 16px", marginBottom: 12 }}>
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center gap-3">
            <div style={{ width: 48, height: 48, borderRadius: 10, background: "var(--paper-warm)", border: "1.5px solid var(--rule)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <CategoryIcon s={30} c="var(--ink-soft)" />
            </div>
            <div>
              <h1 className="font-display" style={{ fontSize: 22, fontWeight: 700, color: "var(--ink)", lineHeight: 1.1 }}>
                {warranty.productName}
              </h1>
              <p className="font-ui" style={{ fontSize: 12, color: "var(--ink-faint)", marginTop: 3 }}>
                {warranty.brand}{warranty.modelNumber && ` · ${warranty.modelNumber}`}
              </p>
            </div>
          </div>
        </div>

        {/* Status banner */}
        <div style={{ padding: "8px 12px", borderRadius: 8, background: sc.bg, border: `1.2px solid ${sc.border}`, marginBottom: 14 }}>
          <span className="font-hand" style={{ fontSize: 14, fontWeight: 600, color: sc.text }}>
            {status === "active" ? "✓ " : status === "expiring" ? "⚠ " : "✕ "}
            {formatTimeRemaining(daysRemaining)}
          </span>
        </div>

        {/* Details grid */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px 16px" }}>
          <DetailItem label="Category" value={category?.label || warranty.category} />
          <DetailItem label="Brand" value={warranty.brand} />
          {warranty.modelNumber && <DetailItem label="Model No." value={warranty.modelNumber} />}
          {warranty.serialNumber && <DetailItem label="Serial No." value={warranty.serialNumber} />}
          <DetailItem label="Purchase Date" value={formatDisplayDate(warranty.purchaseDate)} />
          <DetailItem label="Warranty" value={`${warranty.warrantyPeriodMonths} months`} />
          <DetailItem label="Expiry Date" value={formatDisplayDate(warranty.expiryDate)} />
          {warranty.purchasePrice && <DetailItem label="Price" value={formatPrice(warranty.purchasePrice)} />}
          {warranty.storeName && <DetailItem label="Store" value={warranty.storeName} />}
          {warranty.invoiceNumber && <DetailItem label="Invoice" value={warranty.invoiceNumber} />}
        </div>

        {warranty.notes && (
          <div style={{ marginTop: 12, paddingTop: 10, borderTop: "1px dashed var(--rule)" }}>
            <p className="font-ui" style={{ fontSize: 10, color: "var(--ink-faint)", textTransform: "uppercase", letterSpacing: 0.5 }}>Notes</p>
            <p className="font-hand" style={{ fontSize: 13, color: "var(--ink)", marginTop: 2 }}>{warranty.notes}</p>
          </div>
        )}
      </div>

      {/* Photos */}
      {photos.length > 0 && (
        <div className="sk-box" style={{ padding: "14px 16px", marginBottom: 12 }}>
          <h2 className="font-hand" style={{ fontSize: 14, fontWeight: 600, color: "var(--ink)", marginBottom: 8 }}>
            📎 photos ({photos.length})
          </h2>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 6 }}>
            {photos.map((photo, i) => (
              <button
                key={i}
                onClick={() => setSelectedPhoto(photo.fullUrl)}
                style={{ aspectRatio: "1", borderRadius: 8, overflow: "hidden", border: "1.2px solid var(--rule)" }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={photo.url} alt={`Photo ${i + 1}`} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Actions */}
      <div className="flex gap-3">
        <Link href={`/warranty/${id}/edit`} className="sk-btn-primary flex-1 text-center" style={{ padding: "12px 0", fontSize: 14 }}>
          ✏️ Edit
        </Link>
        <button
          onClick={() => setShowDeleteConfirm(true)}
          className="sk-btn-ghost flex-1"
          style={{ padding: "12px 0", fontSize: 14, color: "var(--red-soft)", borderColor: "var(--red-soft)" }}
        >
          🗑️ Delete
        </button>
      </div>

      {/* Delete confirmation */}
      {showDeleteConfirm && (
        <div className="fixed inset-0 flex items-center justify-center z-50 p-4" style={{ background: "rgba(0,0,0,0.4)" }}>
          <div className="sk-box" style={{ padding: 24, maxWidth: 340, width: "100%" }}>
            <h3 className="font-display" style={{ fontSize: 20, fontWeight: 700, color: "var(--ink)", marginBottom: 6 }}>
              delete warranty?
            </h3>
            <p className="font-hand" style={{ fontSize: 13, color: "var(--ink-soft)", marginBottom: 16 }}>
              This will permanently delete &quot;{warranty.productName}&quot; and all its photos.
            </p>
            <div className="flex gap-3">
              <button onClick={() => setShowDeleteConfirm(false)} className="sk-btn-ghost flex-1" style={{ padding: "10px 0" }}>
                Cancel
              </button>
              <button onClick={handleDelete} className="sk-btn-primary flex-1" style={{ padding: "10px 0", background: "var(--red-soft)" }}>
                Delete
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Lightbox */}
      {selectedPhoto && (
        <div className="fixed inset-0 flex items-center justify-center z-50 p-4" style={{ background: "rgba(0,0,0,0.9)" }} onClick={() => setSelectedPhoto(null)}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={selectedPhoto} alt="Full size" style={{ maxWidth: "100%", maxHeight: "100%", objectFit: "contain" }} />
          <button onClick={() => setSelectedPhoto(null)} className="absolute top-4 right-4" style={{ color: "#fff", fontSize: 28, background: "rgba(0,0,0,0.5)", width: 40, height: 40, borderRadius: 20, display: "flex", alignItems: "center", justifyContent: "center" }}>
            ×
          </button>
        </div>
      )}
    </div>
  );
}

function DetailItem({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="font-ui" style={{ fontSize: 10, color: "var(--ink-faint)", textTransform: "uppercase", letterSpacing: 0.5 }}>{label}</p>
      <p className="font-hand" style={{ fontSize: 14, fontWeight: 600, color: "var(--ink)", marginTop: 1 }}>{value}</p>
    </div>
  );
}
