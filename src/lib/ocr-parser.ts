import { allBrands } from "./categories";
import { parseIndianDate } from "./date-utils";
import { OCRResult } from "./types";

/**
 * Extract warranty fields from raw OCR text using heuristics
 */
export function parseOCRText(rawText: string): OCRResult {
  const text = rawText.trim();
  const lines = text.split("\n").map((l) => l.trim()).filter(Boolean);
  const fields: OCRResult["extractedFields"] = {};
  let matchCount = 0;

  // Brand detection — match against known brand list
  const lowerText = text.toLowerCase();
  for (const brand of allBrands) {
    if (lowerText.includes(brand.toLowerCase())) {
      fields.brand = brand;
      matchCount++;
      break;
    }
  }

  // Model number — patterns like RT28T3022SE, WM-1234, etc.
  const modelPatterns = [
    /(?:model|model\s*no\.?|model\s*number)\s*[:\-]?\s*([A-Z0-9][\w\-\/]{3,})/i,
    /\b([A-Z]{2,4}[\-]?\d{2,}[A-Z0-9\-\/]*)\b/,
  ];
  for (const pattern of modelPatterns) {
    const match = text.match(pattern);
    if (match) {
      fields.modelNumber = match[1].trim();
      matchCount++;
      break;
    }
  }

  // Serial number
  const serialPatterns = [
    /(?:serial|sr\.?\s*no\.?|s\/n|imei)\s*[:\-]?\s*([A-Z0-9][\w\-]{5,})/i,
  ];
  for (const pattern of serialPatterns) {
    const match = text.match(pattern);
    if (match) {
      fields.serialNumber = match[1].trim();
      matchCount++;
      break;
    }
  }

  // Invoice number
  const invoicePatterns = [
    /(?:invoice|inv|bill)\s*(?:no\.?|number|#)\s*[:\-]?\s*([A-Z0-9][\w\-\/]{2,})/i,
  ];
  for (const pattern of invoicePatterns) {
    const match = text.match(pattern);
    if (match) {
      fields.invoiceNumber = match[1].trim();
      matchCount++;
      break;
    }
  }

  // Purchase date — look for date patterns near keywords
  const dateKeywords = /(?:date|purchase|bought|invoice\s*date|bill\s*date)/i;
  for (const line of lines) {
    if (dateKeywords.test(line)) {
      const dateMatch = line.match(/\d{1,2}[\/\-\.]\d{1,2}[\/\-\.]\d{2,4}/);
      if (dateMatch) {
        const parsed = parseIndianDate(dateMatch[0]);
        if (parsed) {
          fields.purchaseDate = parsed;
          matchCount++;
          break;
        }
      }
    }
  }
  // Fallback: find any date in text
  if (!fields.purchaseDate) {
    const anyDate = text.match(/\d{1,2}[\/\-\.]\d{1,2}[\/\-\.]\d{4}/);
    if (anyDate) {
      const parsed = parseIndianDate(anyDate[0]);
      if (parsed) {
        fields.purchaseDate = parsed;
        matchCount++;
      }
    }
  }

  // Price — ₹ or Rs. or INR followed by digits
  const pricePatterns = [
    /(?:₹|rs\.?|inr)\s*([0-9,]+(?:\.\d{2})?)/i,
    /(?:total|amount|price|mrp)\s*[:\-]?\s*(?:₹|rs\.?|inr)?\s*([0-9,]+(?:\.\d{2})?)/i,
  ];
  for (const pattern of pricePatterns) {
    const match = text.match(pattern);
    if (match) {
      const price = parseInt(match[1].replace(/,/g, ""));
      if (price > 0 && price < 10000000) {
        fields.purchasePrice = price;
        matchCount++;
        break;
      }
    }
  }

  // Store name — near keywords
  const storePatterns = [
    /(?:dealer|store|shop|seller|retailer|sold\s*by)\s*[:\-]?\s*(.{3,50})/i,
  ];
  for (const pattern of storePatterns) {
    const match = text.match(pattern);
    if (match) {
      fields.storeName = match[1].trim().replace(/[,.]$/, "");
      matchCount++;
      break;
    }
  }

  // Confidence: 0-1 based on how many fields we extracted
  const totalFields = 7;
  const confidence = Math.min(matchCount / totalFields, 1);

  return { rawText: text, extractedFields: fields, confidence };
}
