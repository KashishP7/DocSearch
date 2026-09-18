// Small colored pill that labels a document's file type (PDF/DOCX/TXT).

import type { FileType } from "@/types/document";

interface FileTypeBadgeProps {
  fileType: FileType;
}

const STYLES: Record<FileType, string> = {
  pdf: "bg-red-50 text-red-700 ring-1 ring-inset ring-red-200",
  docx: "bg-blue-50 text-blue-700 ring-1 ring-inset ring-blue-200",
  txt: "bg-gray-100 text-gray-700 ring-1 ring-inset ring-gray-300",
};

const LABELS: Record<FileType, string> = {
  pdf: "PDF",
  docx: "DOCX",
  txt: "TXT",
};

export default function FileTypeBadge({ fileType }: FileTypeBadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded-md px-1.5 py-0.5 text-xs font-medium ${STYLES[fileType]}`}
    >
      {LABELS[fileType]}
    </span>
  );
}
