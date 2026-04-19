"use client";

import { useRef } from "react";

interface CameraCaptureProps {
  onCapture: (file: File) => void;
  loading?: boolean;
}

export default function CameraCapture({
  onCapture,
  loading,
}: CameraCaptureProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const galleryInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      onCapture(file);
    }
  };

  return (
    <div className="flex flex-col items-center gap-4">
      <input ref={fileInputRef} type="file" accept="image/*" capture="environment" onChange={handleFileChange} className="hidden" />
      <input ref={galleryInputRef} type="file" accept="image/*" onChange={handleFileChange} className="hidden" />

      <div className="sk-box w-full text-center" style={{ padding: "28px 20px", borderStyle: "dashed", borderWidth: 2 }}>
        <div style={{ fontSize: 48, marginBottom: 12 }}>📷</div>
        <p className="font-hand" style={{ fontSize: 14, color: "var(--ink-soft)", marginBottom: 16 }}>
          take a photo of your warranty card or bill
        </p>

        <div className="flex flex-col gap-3">
          <button
            onClick={() => fileInputRef.current?.click()}
            disabled={loading}
            className="sk-btn-primary w-full"
            style={{ padding: "12px 0", fontSize: 15 }}
          >
            {loading ? "Scanning..." : "📸 Take Photo"}
          </button>
          <button
            onClick={() => galleryInputRef.current?.click()}
            disabled={loading}
            className="sk-btn-ghost w-full"
            style={{ padding: "12px 0", fontSize: 15 }}
          >
            {loading ? "Scanning..." : "🖼️ Upload from Gallery"}
          </button>
        </div>
      </div>

      {loading && (
        <div className="flex items-center gap-2" style={{ color: "var(--green-deep)" }}>
          <div className="animate-spin" style={{ width: 20, height: 20, border: "2px solid var(--rule)", borderTopColor: "var(--green)", borderRadius: "50%" }} />
          <span className="font-hand" style={{ fontSize: 13 }}>scanning your warranty card...</span>
        </div>
      )}
    </div>
  );
}
