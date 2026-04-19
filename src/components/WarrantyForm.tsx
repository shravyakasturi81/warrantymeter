"use client";

import { useState, useEffect } from "react";
import { Warranty } from "@/lib/types";
import { categories, warrantyPeriodPresets } from "@/lib/categories";
import { calculateExpiryDate, formatDisplayDate } from "@/lib/date-utils";
import { blobToURL } from "@/lib/image-utils";
import { getPhotosByWarrantyId } from "@/lib/db";

interface WarrantyFormProps {
  initialData?: Partial<Warranty>;
  photoFiles?: File[];
  onSubmit: (data: Omit<Warranty, "id" | "createdAt" | "updatedAt" | "photoIds">, photos: File[]) => void;
  submitLabel: string;
}

export default function WarrantyForm({
  initialData,
  photoFiles: initialPhotoFiles,
  onSubmit,
  submitLabel,
}: WarrantyFormProps) {
  const [productName, setProductName] = useState(initialData?.productName || "");
  const [brand, setBrand] = useState(initialData?.brand || "");
  const [category, setCategory] = useState(initialData?.category || "");
  const [modelNumber, setModelNumber] = useState(initialData?.modelNumber || "");
  const [serialNumber, setSerialNumber] = useState(initialData?.serialNumber || "");
  const [purchaseDate, setPurchaseDate] = useState(initialData?.purchaseDate || "");
  const [warrantyPeriodMonths, setWarrantyPeriodMonths] = useState(
    initialData?.warrantyPeriodMonths || 12
  );
  const [customMonths, setCustomMonths] = useState("");
  const [purchasePrice, setPurchasePrice] = useState(
    initialData?.purchasePrice?.toString() || ""
  );
  const [storeName, setStoreName] = useState(initialData?.storeName || "");
  const [invoiceNumber, setInvoiceNumber] = useState(initialData?.invoiceNumber || "");
  const [notes, setNotes] = useState(initialData?.notes || "");
  const [photos, setPhotos] = useState<File[]>(initialPhotoFiles || []);
  const [brandSearch, setBrandSearch] = useState(initialData?.brand || "");
  const [showBrandDropdown, setShowBrandDropdown] = useState(false);
  const [existingThumbnails, setExistingThumbnails] = useState<string[]>([]);

  const selectedCategory = categories[category];
  const brands = selectedCategory?.brands || [];
  const filteredBrands = brands.filter((b) =>
    b.toLowerCase().includes(brandSearch.toLowerCase())
  );

  const expiryDate =
    purchaseDate && warrantyPeriodMonths
      ? calculateExpiryDate(purchaseDate, warrantyPeriodMonths)
      : "";

  // Load existing photo thumbnails for edit mode
  useEffect(() => {
    if (initialData?.id && initialData?.photoIds?.length) {
      getPhotosByWarrantyId(initialData.id).then((existingPhotos) => {
        const urls = existingPhotos.map((p) => blobToURL(p.thumbnailBlob));
        setExistingThumbnails(urls);
      });
    }
  }, [initialData?.id, initialData?.photoIds]);

  const isPreset = warrantyPeriodPresets.some(
    (p) => p.months === warrantyPeriodMonths
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!productName || !category || !purchaseDate) return;

    onSubmit(
      {
        productName,
        brand,
        category,
        modelNumber,
        serialNumber,
        purchaseDate,
        warrantyPeriodMonths,
        expiryDate,
        purchasePrice: purchasePrice ? parseFloat(purchasePrice) : null,
        storeName,
        invoiceNumber,
        notes,
      },
      photos
    );
  };

  const handleAddPhotos = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    setPhotos((prev) => [...prev, ...files]);
  };

  return (
    <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      {/* Category */}
      <div>
        <label className="font-ui" style={{ display: "block", fontSize: 11, color: "var(--ink-soft)", textTransform: "uppercase", letterSpacing: 0.5, marginBottom: 4 }}>
          category *
        </label>
        <select
          value={category}
          onChange={(e) => { setCategory(e.target.value); setBrand(""); setBrandSearch(""); }}
          required
          className="sk-input font-hand"
          style={{ width: "100%" }}
        >
          <option value="">select category</option>
          {Object.entries(categories).map(([key, cat]) => (
            <option key={key} value={key}>{cat.icon} {cat.label}</option>
          ))}
        </select>
      </div>

      {/* Product Name */}
      <div>
        <label className="font-ui" style={{ display: "block", fontSize: 11, color: "var(--ink-soft)", textTransform: "uppercase", letterSpacing: 0.5, marginBottom: 4 }}>
          product name *
        </label>
        <input
          type="text"
          value={productName}
          onChange={(e) => setProductName(e.target.value)}
          placeholder="e.g., Samsung 253L Frost Free Refrigerator"
          required
          className="sk-input font-hand"
          style={{ width: "100%" }}
        />
      </div>

      {/* Brand */}
      <div className="relative">
        <label className="font-ui" style={{ display: "block", fontSize: 11, color: "var(--ink-soft)", textTransform: "uppercase", letterSpacing: 0.5, marginBottom: 4 }}>
          brand
        </label>
        <input
          type="text"
          value={brandSearch}
          onChange={(e) => { setBrandSearch(e.target.value); setBrand(e.target.value); setShowBrandDropdown(true); }}
          onFocus={() => setShowBrandDropdown(true)}
          onBlur={() => setTimeout(() => setShowBrandDropdown(false), 200)}
          placeholder={category ? "type or select brand" : "select category first"}
          className="sk-input font-hand"
          style={{ width: "100%" }}
        />
        {showBrandDropdown && filteredBrands.length > 0 && (
          <div className="sk-box absolute z-10 w-full" style={{ marginTop: 4, maxHeight: 180, overflowY: "auto", padding: 0 }}>
            {filteredBrands.map((b) => (
              <button
                type="button"
                key={b}
                onClick={() => { setBrand(b); setBrandSearch(b); setShowBrandDropdown(false); }}
                className="font-hand"
                style={{ display: "block", width: "100%", textAlign: "left", padding: "8px 12px", fontSize: 13, color: "var(--ink)", background: "transparent", border: "none", cursor: "pointer" }}
              >
                {b}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Model & Serial */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
        <div>
          <label className="font-ui" style={{ display: "block", fontSize: 11, color: "var(--ink-soft)", textTransform: "uppercase", letterSpacing: 0.5, marginBottom: 4 }}>model no.</label>
          <input type="text" value={modelNumber} onChange={(e) => setModelNumber(e.target.value)} placeholder="RT28T3022SE" className="sk-input font-hand" style={{ width: "100%" }} />
        </div>
        <div>
          <label className="font-ui" style={{ display: "block", fontSize: 11, color: "var(--ink-soft)", textTransform: "uppercase", letterSpacing: 0.5, marginBottom: 4 }}>serial no.</label>
          <input type="text" value={serialNumber} onChange={(e) => setSerialNumber(e.target.value)} placeholder="IMEI / S/N" className="sk-input font-hand" style={{ width: "100%" }} />
        </div>
      </div>

      {/* Purchase Date */}
      <div>
        <label className="font-ui" style={{ display: "block", fontSize: 11, color: "var(--ink-soft)", textTransform: "uppercase", letterSpacing: 0.5, marginBottom: 4 }}>
          purchase date *
        </label>
        <input type="date" value={purchaseDate} onChange={(e) => setPurchaseDate(e.target.value)} required className="sk-input font-hand" style={{ width: "100%" }} />
      </div>

      {/* Warranty Period */}
      <div>
        <label className="font-ui" style={{ display: "block", fontSize: 11, color: "var(--ink-soft)", textTransform: "uppercase", letterSpacing: 0.5, marginBottom: 4 }}>
          warranty period
        </label>
        <div className="flex flex-wrap gap-2">
          {warrantyPeriodPresets.map((preset) => (
            <button
              type="button"
              key={preset.months}
              onClick={() => { setWarrantyPeriodMonths(preset.months); setCustomMonths(""); }}
              className={warrantyPeriodMonths === preset.months && isPreset ? "sk-chip sk-chip-green" : "sk-chip"}
              style={{ fontSize: 12, cursor: "pointer", padding: "5px 10px" }}
            >
              {preset.label}
            </button>
          ))}
          <input
            type="number"
            value={customMonths}
            onChange={(e) => { setCustomMonths(e.target.value); const m = parseInt(e.target.value); if (m > 0) setWarrantyPeriodMonths(m); }}
            placeholder="custom (months)"
            className="sk-input font-hand"
            style={{ width: 130, padding: "5px 10px", fontSize: 12 }}
          />
        </div>
      </div>

      {/* Expiry */}
      {expiryDate && (
        <div className="sk-box" style={{ padding: "10px 12px", borderColor: "var(--green)", background: "var(--green-tint)" }}>
          <span className="font-hand" style={{ fontSize: 13, color: "var(--green-deep)" }}>
            📅 warranty expires: <strong>{formatDisplayDate(expiryDate)}</strong>
          </span>
        </div>
      )}

      {/* Price & Invoice */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
        <div>
          <label className="font-ui" style={{ display: "block", fontSize: 11, color: "var(--ink-soft)", textTransform: "uppercase", letterSpacing: 0.5, marginBottom: 4 }}>price (₹)</label>
          <input type="number" value={purchasePrice} onChange={(e) => setPurchasePrice(e.target.value)} placeholder="24990" className="sk-input font-hand" style={{ width: "100%" }} />
        </div>
        <div>
          <label className="font-ui" style={{ display: "block", fontSize: 11, color: "var(--ink-soft)", textTransform: "uppercase", letterSpacing: 0.5, marginBottom: 4 }}>invoice no.</label>
          <input type="text" value={invoiceNumber} onChange={(e) => setInvoiceNumber(e.target.value)} placeholder="INV-2025-1234" className="sk-input font-hand" style={{ width: "100%" }} />
        </div>
      </div>

      {/* Store */}
      <div>
        <label className="font-ui" style={{ display: "block", fontSize: 11, color: "var(--ink-soft)", textTransform: "uppercase", letterSpacing: 0.5, marginBottom: 4 }}>store / dealer</label>
        <input type="text" value={storeName} onChange={(e) => setStoreName(e.target.value)} placeholder="Croma, Indiranagar" className="sk-input font-hand" style={{ width: "100%" }} />
      </div>

      {/* Notes */}
      <div>
        <label className="font-ui" style={{ display: "block", fontSize: 11, color: "var(--ink-soft)", textTransform: "uppercase", letterSpacing: 0.5, marginBottom: 4 }}>notes</label>
        <textarea value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="extended warranty available, AMC details, etc." rows={2} className="sk-input font-hand" style={{ width: "100%", resize: "none" }} />
      </div>

      {/* Photos */}
      <div>
        <label className="font-ui" style={{ display: "block", fontSize: 11, color: "var(--ink-soft)", textTransform: "uppercase", letterSpacing: 0.5, marginBottom: 4 }}>photos</label>
        <div className="flex flex-wrap gap-2 mb-2">
          {existingThumbnails.map((url, i) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={`existing-${i}`} src={url} alt={`Existing photo ${i + 1}`} style={{ width: 60, height: 60, objectFit: "cover", borderRadius: 8, border: "1.2px solid var(--rule)" }} />
          ))}
          {photos.map((file, i) => (
            <div key={i} className="relative">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={URL.createObjectURL(file)} alt={`Photo ${i + 1}`} style={{ width: 60, height: 60, objectFit: "cover", borderRadius: 8, border: "1.2px solid var(--rule)" }} />
              <button
                type="button"
                onClick={() => setPhotos((prev) => prev.filter((_, idx) => idx !== i))}
                style={{ position: "absolute", top: -4, right: -4, background: "var(--red-soft)", color: "#fff", borderRadius: 10, width: 18, height: 18, fontSize: 11, display: "flex", alignItems: "center", justifyContent: "center", border: "none", cursor: "pointer" }}
              >
                ×
              </button>
            </div>
          ))}
          <label style={{ width: 60, height: 60, border: "2px dashed var(--rule)", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>
            <span style={{ fontSize: 22, color: "var(--ink-ghost)" }}>+</span>
            <input type="file" accept="image/*" multiple onChange={handleAddPhotos} className="hidden" />
          </label>
        </div>
      </div>

      {/* Submit */}
      <button type="submit" className="sk-btn-primary w-full" style={{ padding: "14px 0", fontSize: 15, marginTop: 4 }}>
        {submitLabel}
      </button>
    </form>
  );
}
