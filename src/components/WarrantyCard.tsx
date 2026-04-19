"use client";

import Link from "next/link";
import { WarrantyWithStatus } from "@/lib/types";
import { formatTimeRemaining } from "@/lib/date-utils";
import { categoryIcons, Ic } from "./Icons";

interface WarrantyCardProps {
  warranty: WarrantyWithStatus;
}

export default function WarrantyCard({ warranty }: WarrantyCardProps) {
  const CategoryIcon = categoryIcons[warranty.category] || Ic.Shield;

  const statusChip: Record<string, string> = {
    active: "sk-chip-green",
    expiring: "sk-chip-amber",
    expired: "sk-chip-red",
  };
  const statusLabel: Record<string, string> = {
    active: "Active",
    expiring: "Expiring",
    expired: "Expired",
  };

  // Calculate progress percentage (how much of warranty period has elapsed)
  const totalDays = warranty.warrantyPeriodMonths * 30;
  const elapsed = totalDays - warranty.daysRemaining;
  const pct = Math.max(0, Math.min(100, (elapsed / totalDays) * 100));

  return (
    <Link href={`/warranty/${warranty.id}`}>
      <div className="sk-box" style={{ padding: 12, marginBottom: 8 }}>
        <div className="flex items-center gap-3">
          {/* Brand monogram */}
          <div
            className="flex items-center justify-center flex-shrink-0"
            style={{
              width: 44,
              height: 44,
              borderRadius: 8,
              background: "var(--paper-warm)",
              border: "1.2px solid var(--rule)",
              color: "var(--ink-soft)",
            }}
          >
            <CategoryIcon s={28} c="var(--ink-soft)" />
          </div>
          <div className="flex-1 min-w-0">
            <div
              className="font-hand truncate"
              style={{ fontSize: 15, fontWeight: 700, lineHeight: 1.1, color: "var(--ink)" }}
            >
              {warranty.productName}
            </div>
            <div
              className="font-ui truncate"
              style={{ fontSize: 11, color: "var(--ink-faint)", marginTop: 3 }}
            >
              {warranty.brand}
              {warranty.modelNumber && ` · ${warranty.modelNumber}`}
            </div>
            <div
              className="font-hand"
              style={{ fontSize: 11, color: "var(--ink-soft)", marginTop: 2 }}
            >
              {formatTimeRemaining(warranty.daysRemaining)}
            </div>
          </div>
          <span className={`sk-chip ${statusChip[warranty.status]}`} style={{ fontSize: 10 }}>
            {statusLabel[warranty.status]}
          </span>
        </div>
        {/* Progress bar */}
        <div className="warranty-progress" style={{ marginTop: 8 }}>
          <div
            className="warranty-progress-fill"
            style={{
              width: `${pct}%`,
              background: warranty.status === "expiring" ? "var(--amber)" : warranty.status === "expired" ? "var(--red-soft)" : "var(--green)",
            }}
          />
        </div>
      </div>
    </Link>
  );
}
