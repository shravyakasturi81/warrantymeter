"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import CameraCapture from "@/components/CameraCapture";
import { recognizeWarrantyCard } from "@/lib/ocr";
import { OCRResult } from "@/lib/types";

export default function ScanPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [preview, setPreview] = useState<string | null>(null);

  const handleCapture = async (file: File) => {
    setLoading(true);
    setPreview(URL.createObjectURL(file));

    try {
      const result: OCRResult = await recognizeWarrantyCard(file);

      // Store OCR result and photo in sessionStorage for the add page
      const ocrData = {
        ...result.extractedFields,
        confidence: result.confidence,
        rawText: result.rawText,
      };
      sessionStorage.setItem("ocr_data", JSON.stringify(ocrData));
      sessionStorage.setItem("scan_photo_name", file.name);

      // Store the file in a temporary way — we'll use a global variable
      // since sessionStorage can't hold File objects
      (window as unknown as { __scanPhoto?: File }).__scanPhoto = file;

      router.push("/add?from=scan");
    } catch (error) {
      console.error("OCR failed:", error);
      // Still navigate to add page, just without OCR data
      (window as unknown as { __scanPhoto?: File }).__scanPhoto = file;
      router.push("/add?from=scan");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h1 className="font-display" style={{ fontSize: 24, fontWeight: 700, color: "var(--ink)", marginBottom: 4 }}>
        scan warranty card
      </h1>
      <p className="font-hand" style={{ fontSize: 13, color: "var(--ink-soft)", marginBottom: 16 }}>
        take a photo and we&apos;ll try to extract the details
      </p>

      {preview && (
        <div className="sk-box" style={{ marginBottom: 12, overflow: "hidden", padding: 0 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={preview}
            alt="Captured warranty card"
            style={{ width: "100%", maxHeight: 260, objectFit: "contain", background: "var(--paper-warm)" }}
          />
        </div>
      )}

      <CameraCapture onCapture={handleCapture} loading={loading} />

      {loading && (
        <div className="sk-box" style={{ padding: "12px 14px", marginTop: 12, borderColor: "var(--green)", background: "var(--green-tint)" }}>
          <p className="font-hand" style={{ fontSize: 13, color: "var(--green-deep)" }}>
            🔍 Running OCR... This may take a few seconds on the first scan
            (downloading language data).
          </p>
        </div>
      )}

      <div className="sk-box" style={{ padding: "12px 14px", marginTop: 16 }}>
        <h3 className="font-hand" style={{ fontSize: 14, fontWeight: 600, color: "var(--ink)", marginBottom: 6 }}>💡 tips for better scanning</h3>
        <ul className="font-hand" style={{ fontSize: 12, color: "var(--ink-soft)", lineHeight: 1.6 }}>
          <li>• place the card on a flat, well-lit surface</li>
          <li>• avoid shadows and glare</li>
          <li>• include the full card in the frame</li>
          <li>• you can always edit the extracted details</li>
        </ul>
      </div>
    </div>
  );
}
