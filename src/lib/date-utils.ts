import { addMonths, differenceInDays, format } from "date-fns";
import { WarrantyStatus } from "./types";

export function calculateExpiryDate(
  purchaseDate: string,
  warrantyPeriodMonths: number
): string {
  const date = new Date(purchaseDate);
  const expiry = addMonths(date, warrantyPeriodMonths);
  return format(expiry, "yyyy-MM-dd");
}

export function getDaysRemaining(expiryDate: string): number {
  const expiry = new Date(expiryDate);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  expiry.setHours(0, 0, 0, 0);
  return differenceInDays(expiry, today);
}

export function getWarrantyStatus(daysRemaining: number): WarrantyStatus {
  if (daysRemaining < 0) return "expired";
  if (daysRemaining <= 30) return "expiring";
  return "active";
}

export function formatDisplayDate(dateStr: string): string {
  if (!dateStr) return "";
  const date = new Date(dateStr);
  return format(date, "dd MMM yyyy");
}

export function formatTimeRemaining(daysRemaining: number): string {
  if (daysRemaining < 0) {
    const absDays = Math.abs(daysRemaining);
    if (absDays >= 365) return `Expired ${Math.floor(absDays / 365)}y ago`;
    if (absDays >= 30) return `Expired ${Math.floor(absDays / 30)}mo ago`;
    return `Expired ${absDays}d ago`;
  }
  if (daysRemaining === 0) return "Expires today";
  if (daysRemaining === 1) return "1 day left";
  if (daysRemaining < 30) return `${daysRemaining} days left`;
  if (daysRemaining < 365)
    return `${Math.floor(daysRemaining / 30)} months left`;
  const years = Math.floor(daysRemaining / 365);
  const months = Math.floor((daysRemaining % 365) / 30);
  if (months === 0) return `${years}y left`;
  return `${years}y ${months}mo left`;
}

export function formatPrice(price: number | null): string {
  if (price === null || price === undefined) return "";
  return `₹${price.toLocaleString("en-IN")}`;
}

/**
 * Parse common Indian date formats to YYYY-MM-DD
 */
export function parseIndianDate(dateStr: string): string | null {
  // DD/MM/YYYY or DD-MM-YYYY or DD.MM.YYYY
  const ddmmyyyy = dateStr.match(/(\d{1,2})[\/\-.](\d{1,2})[\/\-.](\d{4})/);
  if (ddmmyyyy) {
    const [, day, month, year] = ddmmyyyy;
    const d = parseInt(day), m = parseInt(month), y = parseInt(year);
    if (m >= 1 && m <= 12 && d >= 1 && d <= 31 && y >= 1990 && y <= 2040) {
      return `${y}-${String(m).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
    }
  }
  // YYYY-MM-DD
  const iso = dateStr.match(/(\d{4})-(\d{2})-(\d{2})/);
  if (iso) return iso[0];

  return null;
}
