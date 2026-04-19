"use client";

import { useState } from "react";
import { categories } from "@/lib/categories";
import { WarrantyStatus } from "@/lib/types";

interface SearchFilterProps {
  onSearch: (query: string) => void;
  onCategoryFilter: (category: string) => void;
  onStatusFilter: (status: WarrantyStatus | "all") => void;
  selectedCategory: string;
  selectedStatus: WarrantyStatus | "all";
}

export default function SearchFilter({
  onSearch,
  onCategoryFilter,
  onStatusFilter,
  selectedCategory,
  selectedStatus,
}: SearchFilterProps) {
  const [query, setQuery] = useState("");

  const handleSearch = (value: string) => {
    setQuery(value);
    onSearch(value);
  };

  return (
    <div style={{ marginBottom: 12 }}>
      <input
        type="text"
        placeholder="search by product, brand, model..."
        value={query}
        onChange={(e) => handleSearch(e.target.value)}
        className="sk-input font-hand"
        style={{ width: "100%", marginBottom: 8 }}
      />
      <div className="flex gap-2 overflow-x-auto pb-1">
        <select
          value={selectedCategory}
          onChange={(e) => onCategoryFilter(e.target.value)}
          className="sk-input font-hand"
          style={{ fontSize: 12, padding: "6px 10px", flexShrink: 0 }}
        >
          <option value="all">all categories</option>
          {Object.entries(categories).map(([key, cat]) => (
            <option key={key} value={key}>
              {cat.icon} {cat.label}
            </option>
          ))}
        </select>
        <select
          value={selectedStatus}
          onChange={(e) =>
            onStatusFilter(e.target.value as WarrantyStatus | "all")
          }
          className="sk-input font-hand"
          style={{ fontSize: 12, padding: "6px 10px", flexShrink: 0 }}
        >
          <option value="all">all status</option>
          <option value="active">✓ active</option>
          <option value="expiring">⚠ expiring</option>
          <option value="expired">✕ expired</option>
        </select>
      </div>
    </div>
  );
}
