// Shared types describing a document uploaded to DocSearch.

export type FileType = "pdf" | "docx" | "txt";

export type DocumentStatus = "extracting" | "ready" | "error";

export interface Document {
  id: string;
  filename: string;
  fileType: FileType;
  fileSize: string;
  uploadedAt: string;
  status: DocumentStatus;
  // Full extracted text, set once extraction succeeds.
  text?: string;
  // Human-readable reason extraction failed, set when status is "error".
  error?: string;
}

// Response body returned by POST /api/extract.
export type ExtractResponse =
  | { success: true; text: string }
  | { success: false; error: string };
