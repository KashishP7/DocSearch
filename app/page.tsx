"use client";

// DocSearch home: sidebar of documents + main search/answer/upload area.
// Owns the document list as state so uploads can appear immediately, then
// sends each upload to /api/extract and stores the returned text.

import { useState } from "react";
import Sidebar from "@/components/Sidebar";
import SearchBar from "@/components/SearchBar";
import EmptyState from "@/components/EmptyState";
import AnswerPanel from "@/components/AnswerPanel";
import UploadZone from "@/components/UploadZone";
import DocumentCard from "@/components/DocumentCard";
import { mockDocuments } from "@/lib/mockData";
import { getFileType, formatFileSize } from "@/lib/fileValidation";
import type { Document, ExtractResponse } from "@/types/document";

interface PendingUpload {
  document: Document;
  file: File;
}

function filesToUploads(files: File[]): PendingUpload[] {
  return files.flatMap((file) => {
    const fileType = getFileType(file);
    if (!fileType) return [];

    return [
      {
        file,
        document: {
          id: crypto.randomUUID(),
          filename: file.name,
          fileType,
          fileSize: formatFileSize(file.size),
          uploadedAt: new Date().toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
            year: "numeric",
          }),
          status: "extracting",
        },
      },
    ];
  });
}

async function requestExtraction(file: File): Promise<ExtractResponse> {
  const formData = new FormData();
  formData.append("file", file);

  try {
    const response = await fetch("/api/extract", {
      method: "POST",
      body: formData,
    });
    return (await response.json()) as ExtractResponse;
  } catch {
    return {
      success: false,
      error: "Couldn't get a response from the server. Please try again.",
    };
  }
}

export default function Home() {
  const [documents, setDocuments] = useState<Document[]>(mockDocuments);

  function updateDocument(id: string, changes: Partial<Document>) {
    setDocuments((prev) =>
      prev.map((document) =>
        document.id === id ? { ...document, ...changes } : document,
      ),
    );
  }

  async function extractDocument({ document, file }: PendingUpload) {
    const result = await requestExtraction(file);

    if (result.success) {
      updateDocument(document.id, { status: "ready", text: result.text });
    } else {
      updateDocument(document.id, { status: "error", error: result.error });
    }
  }

  function handleFilesAdded(files: File[]) {
    const uploads = filesToUploads(files);
    setDocuments((prev) => [
      ...uploads.map((upload) => upload.document),
      ...prev,
    ]);
    uploads.forEach(extractDocument);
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
