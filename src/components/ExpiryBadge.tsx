"use client";

import { WarrantyStatus } from "@/lib/types";

const statusConfig: Record<
  WarrantyStatus,
  { bg: string; text: string; label: string }
> = {
  active: { bg: "bg-green-100", text: "text-green-800", label: "Active" },
  expiring: {
    bg: "bg-yellow-100",
    text: "text-yellow-800",
    label: "Expiring Soon",
  },
  expired: { bg: "bg-red-100", text: "text-red-800", label: "Expired" },
};

interface ExpiryBadgeProps {
  status: WarrantyStatus;
  timeRemaining: string;
}

export default function ExpiryBadge({ status, timeRemaining }: ExpiryBadgeProps) {
  const config = statusConfig[status];
  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${config.bg} ${config.text}`}
    >
      {timeRemaining}
    </span>
  );
}
