// Hard-coded documents used to build out the UI before real uploads exist.

import type { Document } from "@/types/document";

export const mockDocuments: Document[] = [
  {
    id: "doc-1",
    filename: "Q3-Financial-Report.pdf",
    fileType: "pdf",
    fileSize: "2.4 MB",
    uploadedAt: "Sep 12, 2026",
    status: "ready",
  },
  {
    id: "doc-2",
    filename: "Employee-Handbook.docx",
    fileType: "docx",
    fileSize: "864 KB",
    uploadedAt: "Sep 15, 2026",
    status: "ready",
  },
  {
    id: "doc-3",
    filename: "Meeting-Notes-Raw.txt",
    fileType: "txt",
    fileSize: "12 KB",
    uploadedAt: "Sep 17, 2026",
    status: "processing",
  },
];
