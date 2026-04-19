import { createWorker, Worker } from "tesseract.js";
import { preprocessForOCR } from "./image-utils";
import { parseOCRText } from "./ocr-parser";
import { OCRResult } from "./types";

let worker: Worker | null = null;

async function getWorker(): Promise<Worker> {
  if (!worker) {
    worker = await createWorker("eng");
  }
  return worker;
}

/**
 * Run OCR on an image file and extract warranty fields
 */
export async function recognizeWarrantyCard(
  imageFile: File | Blob
): Promise<OCRResult> {
  try {
    // Preprocess image for better OCR
    const processed = await preprocessForOCR(imageFile);

    const w = await getWorker();
    const { data } = await w.recognize(processed);

    return parseOCRText(data.text);
  } catch (error) {
    console.error("OCR failed:", error);
    return {
      rawText: "",
      extractedFields: {},
      confidence: 0,
    };
  }
}

/**
 * Terminate the OCR worker (call on cleanup)
 */
export async function terminateOCR(): Promise<void> {
  if (worker) {
    await worker.terminate();
    worker = null;
  }
}
