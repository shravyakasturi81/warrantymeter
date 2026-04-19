"use client";

import { useState, useRef } from "react";
import { exportAllData, importData, getStorageEstimate } from "@/lib/db";
import { useEffect } from "react";

export default function SettingsPage() {
  const [storageInfo, setStorageInfo] = useState<{
    used: number;
    quota: number;
  } | null>(null);
  const [importing, setImporting] = useState(false);
  const [message, setMessage] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    getStorageEstimate().then(setStorageInfo);
  }, []);

  const handleExport = async () => {
    try {
      const data = await exportAllData();
      const blob = new Blob([data], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `warrantymeter-backup-${new Date().toISOString().split("T")[0]}.json`;
      a.click();
      URL.revokeObjectURL(url);
      setMessage({ type: "success", text: "Backup downloaded successfully!" });
    } catch {
      setMessage({ type: "error", text: "Failed to export data." });
    }
  };

  const handleImport = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setImporting(true);
    setMessage(null);
    try {
      const text = await file.text();
      const count = await importData(text);
      setMessage({
        type: "success",
        text: `Imported ${count} warranties successfully!`,
      });
      getStorageEstimate().then(setStorageInfo);
    } catch {
      setMessage({ type: "error", text: "Invalid backup file." });
    } finally {
      setImporting(false);
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  };

  const formatBytes = (bytes: number): string => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };

  return (
    <div>
      <h1 className="font-display" style={{ fontSize: 24, fontWeight: 700, color: "var(--ink)", marginBottom: 4 }}>
        settings
      </h1>
      <p className="font-hand" style={{ fontSize: 13, color: "var(--ink-soft)", marginBottom: 16 }}>
        manage your data and app
      </p>

      {/* Backup & Restore */}
      <div className="sk-box" style={{ padding: "16px", marginBottom: 12 }}>
        <h2 className="font-hand" style={{ fontSize: 15, fontWeight: 600, color: "var(--ink)", marginBottom: 6 }}>
          💾 backup & restore
        </h2>
        <p className="font-hand" style={{ fontSize: 12, color: "var(--ink-soft)", marginBottom: 12 }}>
          export your warranties as a backup file, or restore from a previous backup.
        </p>
        <div className="flex gap-3">
          <button onClick={handleExport} className="sk-btn-primary flex-1" style={{ padding: "10px 0", fontSize: 13 }}>
            📥 Export
          </button>
          <label className="flex-1">
            <span className="sk-btn-ghost block text-center" style={{ padding: "10px 0", fontSize: 13, cursor: "pointer" }}>
              {importing ? "Importing..." : "📤 Import"}
            </span>
            <input ref={fileInputRef} type="file" accept=".json" onChange={handleImport} disabled={importing} className="hidden" />
          </label>
        </div>
      </div>

      {/* Storage */}
      {storageInfo && (
        <div className="sk-box" style={{ padding: "16px", marginBottom: 12 }}>
          <h2 className="font-hand" style={{ fontSize: 15, fontWeight: 600, color: "var(--ink)", marginBottom: 8 }}>
            📊 storage
          </h2>
          <div className="flex justify-between mb-2">
            <span className="font-hand" style={{ fontSize: 12, color: "var(--ink-soft)" }}>Used</span>
            <span className="font-ui" style={{ fontSize: 12, fontWeight: 600, color: "var(--ink)" }}>{formatBytes(storageInfo.used)}</span>
          </div>
          <div className="warranty-progress" style={{ marginBottom: 4 }}>
            <div className="warranty-progress-fill" style={{ width: `${Math.min((storageInfo.used / storageInfo.quota) * 100, 100)}%`, background: "var(--green)" }} />
          </div>
          <p className="font-ui" style={{ fontSize: 10, color: "var(--ink-faint)" }}>{formatBytes(storageInfo.quota)} available</p>
        </div>
      )}

      {/* About */}
      <div className="sk-box" style={{ padding: "16px", marginBottom: 12 }}>
        <h2 className="font-hand" style={{ fontSize: 15, fontWeight: 600, color: "var(--ink)", marginBottom: 6 }}>
          ℹ️ about
        </h2>
        <p className="font-display" style={{ fontSize: 16, fontWeight: 700, color: "var(--ink)" }}>warranty</p>
        <p className="font-hand" style={{ fontSize: 12, color: "var(--ink-soft)", marginTop: 2 }}>
          track and manage warranty cards for your household appliances.
        </p>
        <p className="font-ui" style={{ fontSize: 10, color: "var(--ink-faint)", marginTop: 8 }}>
          All data stored locally on your device. No servers, no tracking.
        </p>
      </div>

      {/* Message toast */}
      {message && (
        <div
          className="sk-box fixed left-4 right-4 max-w-lg mx-auto"
          style={{
            bottom: 96,
            padding: "12px 16px",
            zIndex: 50,
            borderColor: message.type === "success" ? "var(--green)" : "var(--red-soft)",
            background: message.type === "success" ? "var(--green-tint)" : "var(--red-tint)",
          }}
        >
          <span className="font-hand" style={{ fontSize: 13, color: message.type === "success" ? "var(--green-deep)" : "var(--red-soft)" }}>
            {message.text}
          </span>
          <button onClick={() => setMessage(null)} style={{ float: "right", fontSize: 18, lineHeight: 1, color: "var(--ink-soft)" }}>×</button>
        </div>
      )}
    </div>
  );
}
