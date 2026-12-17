// Server-only text extraction for uploaded documents. Each extractor takes the
// raw file bytes and returns the full plain text, or throws an
// ExtractionError whose message is safe to show to the user.

import mammoth from "mammoth";
import type { FileType } from "@/types/document";

export class ExtractionError extends Error {}

export async function extractText(
  data: Uint8Array,
  fileType: FileType,
): Promise<string> {
  const text = await EXTRACTORS[fileType](data);

  if (text.trim().length === 0) {
    throw new ExtractionError(EMPTY_TEXT_MESSAGES[fileType]);
  }

  return text;
}

const EXTRACTORS: Record<FileType, (data: Uint8Array) => Promise<string>> = {
  pdf: extractPdfText,
  docx: extractDocxText,
  txt: extractTxtText,
};

const EMPTY_TEXT_MESSAGES: Record<FileType, string> = {
  pdf: "No extractable text found. This PDF may be scanned or image-only.",
  docx: "This document doesn't contain any text.",
  txt: "This text file is empty.",
};

async function extractPdfText(data: Uint8Array): Promise<string> {
  // The legacy build is the one pdf.js supports in Node.js.
  const pdfjs = await import("pdfjs-dist/legacy/build/pdf.mjs");

  const loadingTask = pdfjs.getDocument({
    data,
    disableFontFace: true,
    verbosity: pdfjs.VerbosityLevel.ERRORS,
  });

  let pdf;
  try {
    pdf = await loadingTask.promise;
  } catch (error) {
    await loadingTask.destroy();
    if (error instanceof pdfjs.PasswordException) {
      throw new ExtractionError("This PDF is password-protected.");
    }
    throw new ExtractionError("This PDF appears to be corrupted or invalid.");
  }

  try {
    const pages: string[] = [];

    for (let pageNumber = 1; pageNumber <= pdf.numPages; pageNumber++) {
      const page = await pdf.getPage(pageNumber);
      const content = await page.getTextContent();

      let pageText = "";
      for (const item of content.items) {
        if (!("str" in item)) continue;
        pageText += item.str;
        if (item.hasEOL) pageText += "\n";
      }

      pages.push(pageText.trim());
      page.cleanup();
    }

    return pages.join("\n\n");
  } catch {
    throw new ExtractionError("Couldn't read the text in this PDF.");
  } finally {
    await loadingTask.destroy();
  }
}

async function extractDocxText(data: Uint8Array): Promise<string> {
  try {
    const result = await mammoth.extractRawText({ buffer: Buffer.from(data) });
    return result.value;
  } catch {
    throw new ExtractionError(
      "This DOCX file appears to be corrupted or invalid.",
    );
  }
}

async function extractTxtText(data: Uint8Array): Promise<string> {
  // Non-fatal decoding: invalid UTF-8 bytes become U+FFFD instead of failing.
  return new TextDecoder("utf-8").decode(data);
}
