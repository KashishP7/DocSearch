// Displays one mock document. Renders as a compact row inside the dark
// sidebar list, or as a fuller card inside the main content grid.

import type { Document } from "@/types/document";
import FileTypeBadge from "./FileTypeBadge";

interface DocumentCardProps {
  document: Document;
  variant?: "sidebar" | "grid";
}

export default function DocumentCard({
  document,
  variant = "grid",
}: DocumentCardProps) {
  if (variant === "sidebar") {
    return (
      <div className="flex flex-col gap-1 rounded-md px-2 py-2 hover:bg-gray-800/60 cursor-default">
        <p className="truncate text-sm font-medium text-gray-100">
          {document.filename}
        </p>
        <div className="flex items-center gap-2 text-xs text-gray-400">
          <FileTypeBadge fileType={document.fileType} />
          <span>{document.fileSize}</span>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-3 rounded-lg border border-gray-200 bg-white p-4 hover:border-gray-300 hover:shadow-sm transition-colors">
      <div className="flex items-start justify-between gap-2">
        <p className="truncate text-sm font-semibold text-gray-900">
          {document.filename}
        </p>
        <FileTypeBadge fileType={document.fileType} />
      </div>
      <div className="flex items-center justify-between text-xs text-gray-500">
        <span>{document.fileSize}</span>
        <span>Uploaded {document.uploadedAt}</span>
      </div>
    </div>
  );
}
