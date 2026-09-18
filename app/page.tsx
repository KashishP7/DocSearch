"use client";

// DocSearch home: sidebar of documents + main search/answer/upload area.
// Owns the document list as state so uploads can appear immediately.

import { useState } from "react";
import Sidebar from "@/components/Sidebar";
import SearchBar from "@/components/SearchBar";
import EmptyState from "@/components/EmptyState";
import AnswerPanel from "@/components/AnswerPanel";
import UploadZone from "@/components/UploadZone";
import DocumentCard from "@/components/DocumentCard";
import { mockDocuments } from "@/lib/mockData";
import { getFileType, formatFileSize } from "@/lib/fileValidation";
import type { Document } from "@/types/document";

function filesToDocuments(files: File[]): Document[] {
  return files.flatMap((file) => {
    const fileType = getFileType(file);
    if (!fileType) return [];

    return [
      {
        id: crypto.randomUUID(),
        filename: file.name,
        fileType,
        fileSize: formatFileSize(file.size),
        uploadedAt: new Date().toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
          year: "numeric",
        }),
        status: "ready",
      },
    ];
  });
}

export default function Home() {
  const [documents, setDocuments] = useState<Document[]>(mockDocuments);

  function handleFilesAdded(files: File[]) {
    setDocuments((prev) => [...filesToDocuments(files), ...prev]);
  }

  return (
    <div className="flex flex-1 min-h-screen bg-gray-50">
      <Sidebar documents={documents} />

      <main className="flex-1 overflow-y-auto px-6 py-8 sm:px-10">
        <div className="mx-auto flex max-w-4xl flex-col gap-8">
          <div className="flex flex-col gap-4">
            <SearchBar />
            <AnswerPanel />
            <EmptyState />
          </div>

          <UploadZone onFilesAdded={handleFilesAdded} />

          <div>
            <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-gray-500">
              Your Documents
            </h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {documents.map((document) => (
                <DocumentCard key={document.id} document={document} variant="grid" />
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
