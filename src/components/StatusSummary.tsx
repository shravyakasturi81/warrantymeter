"use client";

import { WarrantyStatus } from "@/lib/types";
import { Ic } from "./Icons";

interface StatusSummaryProps {
  counts: Record<WarrantyStatus, number>;
}

export default function StatusSummary({ counts }: StatusSummaryProps) {
  const total = counts.active + counts.expiring + counts.expired;

  return (
    <div className="sk-box" style={{ padding: "14px 18px", marginBottom: 16 }}>
      <div className="flex items-baseline justify-between mb-2">
        <div>
          <div className="font-hand" style={{ fontSize: 11, color: "var(--ink-faint)", textTransform: "uppercase", letterSpacing: 0.5 }}>
            your protection
          </div>
          <div className="font-display" style={{ fontSize: 32, fontWeight: 700, lineHeight: 1, color: "var(--ink)" }}>
            {total} warranties
          </div>
        </div>
        <div style={{ color: "var(--green-deep)" }}>
          <Ic.Shield s={28} c="var(--green-deep)" />
        </div>
      </div>
      <div className="flex gap-2 mt-2">
        <span className="sk-chip sk-chip-green" style={{ fontSize: 12 }}>
          ✓ {counts.active} active
        </span>
        {counts.expiring > 0 && (
          <span className="sk-chip sk-chip-amber" style={{ fontSize: 12 }}>
            ⚠ {counts.expiring} expiring
          </span>
        )}
        {counts.expired > 0 && (
          <span className="sk-chip sk-chip-red" style={{ fontSize: 12 }}>
            ✕ {counts.expired} expired
          </span>
        )}
      </div>
    </div>
  );
}
