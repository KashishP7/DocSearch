// Validates files before they're accepted into the document list, and
// provides small helpers for turning a raw File into display metadata.

import type { FileType } from "@/types/document";

export const MAX_FILE_SIZE_MB = 10;
const MAX_FILE_SIZE_BYTES = MAX_FILE_SIZE_MB * 1024 * 1024;

const EXTENSION_TO_FILE_TYPE: Record<string, FileType> = {
  pdf: "pdf",
  docx: "docx",
  txt: "txt",
};

function getExtension(filename: string): string {
  const dotIndex = filename.lastIndexOf(".");
  return dotIndex === -1 ? "" : filename.slice(dotIndex + 1).toLowerCase();
}

export function getFileType(file: File): FileType | null {
  return EXTENSION_TO_FILE_TYPE[getExtension(file.name)] ?? null;
}

export function validateFile(file: File): string | null {
  if (!getFileType(file)) {
    return `"${file.name}" is not a supported file type. Please upload PDF, DOCX, or TXT files.`;
  }

  if (file.size > MAX_FILE_SIZE_BYTES) {
    return `"${file.name}" exceeds the ${MAX_FILE_SIZE_MB}MB size limit.`;
  }

  return null;
}

export function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;

  const kb = bytes / 1024;
  if (kb < 1024) return `${kb.toFixed(kb < 10 ? 1 : 0)} KB`;

  const mb = kb / 1024;
  return `${mb.toFixed(mb < 10 ? 1 : 0)} MB`;
}
