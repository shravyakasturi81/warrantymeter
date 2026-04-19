// Warranty & Photo data types

export interface Warranty {
  id: string;
  productName: string;
  brand: string;
  category: string;
  modelNumber: string;
  serialNumber: string;
  purchaseDate: string; // YYYY-MM-DD
  warrantyPeriodMonths: number;
  expiryDate: string; // YYYY-MM-DD, auto-calculated
  purchasePrice: number | null;
  storeName: string;
  invoiceNumber: string;
  notes: string;
  photoIds: string[];
  createdAt: string;
  updatedAt: string;
}

export interface WarrantyPhoto {
  id: string;
  warrantyId: string;
  blob: Blob;
  thumbnailBlob: Blob;
  createdAt: string;
}

export type WarrantyStatus = "active" | "expiring" | "expired";

export interface WarrantyWithStatus extends Warranty {
  status: WarrantyStatus;
  daysRemaining: number;
}

export interface CategoryData {
  label: string;
  icon: string;
  brands: string[];
}

export type Categories = Record<string, CategoryData>;

export interface OCRResult {
  rawText: string;
  extractedFields: Partial<
    Pick<
      Warranty,
      | "productName"
      | "brand"
      | "modelNumber"
      | "serialNumber"
      | "purchaseDate"
      | "purchasePrice"
      | "storeName"
      | "invoiceNumber"
    >
  >;
  confidence: number;
}
