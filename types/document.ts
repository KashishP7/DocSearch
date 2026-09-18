// Shared types describing a document uploaded to DocSearch.

export type FileType = "pdf" | "docx" | "txt";

export type DocumentStatus = "ready" | "processing" | "error";

export interface Document {
  id: string;
  filename: string;
  fileType: FileType;
  fileSize: string;
  uploadedAt: string;
  status: DocumentStatus;
}
