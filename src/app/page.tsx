"use client";

import { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import { getAllWarranties } from "@/lib/db";
import { getDaysRemaining, getWarrantyStatus } from "@/lib/date-utils";
import { WarrantyStatus, WarrantyWithStatus } from "@/lib/types";
import StatusSummary from "@/components/StatusSummary";
import WarrantyCard from "@/components/WarrantyCard";
import SearchFilter from "@/components/SearchFilter";

export default function HomePage() {
  const [warranties, setWarranties] = useState<WarrantyWithStatus[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState<WarrantyStatus | "all">("all");

  useEffect(() => {
    loadWarranties();
  }, []);

  async function loadWarranties() {
    try {
      const data = await getAllWarranties();
      const withStatus: WarrantyWithStatus[] = data.map((w) => {
        const daysRemaining = getDaysRemaining(w.expiryDate);
        return { ...w, status: getWarrantyStatus(daysRemaining), daysRemaining };
      });
      setWarranties(withStatus);
    } catch (err) {
      console.error("Failed to load warranties:", err);
    } finally {
      setLoading(false);
    }
  }

  const counts = useMemo(() => {
    const c: Record<WarrantyStatus, number> = { active: 0, expiring: 0, expired: 0 };
    warranties.forEach((w) => c[w.status]++);
    return c;
  }, [warranties]);

  const filtered = useMemo(() => {
    let result = [...warranties];
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (w) =>
          w.productName.toLowerCase().includes(q) ||
          w.brand.toLowerCase().includes(q) ||
          w.modelNumber.toLowerCase().includes(q) ||
          w.storeName.toLowerCase().includes(q)
      );
    }
    if (categoryFilter !== "all") {
      result = result.filter((w) => w.category === categoryFilter);
    }
    if (statusFilter !== "all") {
      result = result.filter((w) => w.status === statusFilter);
    }
    result.sort((a, b) => a.daysRemaining - b.daysRemaining);
    return result;
  }, [warranties, searchQuery, categoryFilter, statusFilter]);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin h-8 w-8 border-4 border-blue-600 border-t-transparent rounded-full" />
      </div>
    );
  }

  return (
    <div>
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div
            className="flex items-center justify-center"
            style={{
              width: 28,
              height: 28,
              borderRadius: 6,
              background: "var(--green)",
              transform: "rotate(-4deg)",
              color: "#fff",
            }}
          >
            <span style={{ fontSize: 16 }}>🛡️</span>
          </div>
          <span className="font-display" style={{ fontSize: 22, fontWeight: 700, color: "var(--ink)" }}>
            warranty
          </span>
        </div>
        <Link href="/add" className="sk-btn-primary" style={{ padding: "8px 16px", fontSize: 14 }}>
          + Add
        </Link>
      </div>

      <StatusSummary counts={counts} />

      {warranties.length > 0 && (
        <SearchFilter
          onSearch={setSearchQuery}
          onCategoryFilter={setCategoryFilter}
          onStatusFilter={setStatusFilter}
          selectedCategory={categoryFilter}
          selectedStatus={statusFilter}
        />
      )}

      {filtered.length === 0 ? (
        <div className="text-center py-12">
          {warranties.length === 0 ? (
            <>
              <div style={{ color: "var(--ink-ghost)" }}>
                <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3 L20 6 V12 Q20 18 12 21 Q4 18 4 12 V6 Z" /><path d="M9 12 L11 14 L15 10" /></svg>
              </div>
              <h2 className="font-display mt-4" style={{ fontSize: 28, fontWeight: 700, color: "var(--ink)" }}>
                no warranties yet
              </h2>
              <p className="font-hand mt-1" style={{ fontSize: 14, color: "var(--ink-soft)" }}>
                scan a warranty card or add one manually
              </p>
              <div className="flex gap-3 justify-center mt-4">
                <Link href="/scan" className="sk-btn-primary" style={{ padding: "10px 18px", fontSize: 15 }}>
                  📷 Scan Card
                </Link>
                <Link href="/add" className="sk-btn-ghost" style={{ padding: "10px 18px", fontSize: 15 }}>
                  ✏️ Add Manually
                </Link>
              </div>
            </>
          ) : (
            <>
              <div className="font-display" style={{ fontSize: 24, color: "var(--ink-faint)" }}>🔍</div>
              <p className="font-hand" style={{ fontSize: 14, color: "var(--ink-soft)" }}>
                no warranties match your filters
              </p>
            </>
          )}
        </div>
      ) : (
        <div className="space-y-1">
          {filtered.map((warranty) => (
            <WarrantyCard key={warranty.id} warranty={warranty} />
          ))}
        </div>
      )}
    </div>
  );
}
