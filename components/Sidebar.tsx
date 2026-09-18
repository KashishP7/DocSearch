// Fixed-width dark sidebar: wordmark, document list, and upload trigger.
// Hidden on small screens for now (mobile nav is a later step).

import type { Document } from "@/types/document";
import DocumentCard from "./DocumentCard";

interface SidebarProps {
  documents: Document[];
}

export default function Sidebar({ documents }: SidebarProps) {
  return (
    <aside className="hidden md:flex md:w-[260px] md:shrink-0 flex-col bg-gray-900 px-4 py-5">
      <div className="flex items-center gap-2 px-2 pb-6">
        <span className="flex h-7 w-7 items-center justify-center rounded-md bg-indigo-500 text-sm font-bold text-white">
          D
        </span>
        <span className="text-base font-semibold text-white">DocSearch</span>
      </div>

      <div className="flex items-center justify-between px-2 pb-2">
        <h2 className="text-xs font-semibold uppercase tracking-wide text-gray-400">
          Documents
        </h2>
        <span className="rounded-full bg-gray-800 px-2 py-0.5 text-xs font-medium text-gray-300">
          {documents.length}
        </span>
      </div>

      <nav className="flex flex-1 flex-col gap-1 overflow-y-auto">
        {documents.map((document) => (
          <DocumentCard key={document.id} document={document} variant="sidebar" />
        ))}
      </nav>

      <button
        type="button"
        className="mt-4 w-full rounded-md bg-indigo-500 px-3 py-2 text-sm font-medium text-white hover:bg-indigo-400 transition-colors"
      >
        Upload Document
      </button>
    </aside>
  );
}
