// POST /api/extract — receives one uploaded file as multipart form data
// (field name "file") and returns its extracted plain text.

import { extractText, ExtractionError } from "@/lib/extractText";
import { getFileType, validateFile } from "@/lib/fileValidation";
import type { ExtractResponse } from "@/types/document";

export async function POST(request: Request) {
  let file: FormDataEntryValue | null;
  try {
    file = (await request.formData()).get("file");
  } catch {
    return errorResponse("Request must be multipart form data.", 400);
  }

  if (!(file instanceof File)) {
    return errorResponse("No file was uploaded.", 400);
  }

  // Re-run the client-side checks: the browser can't be trusted.
  const validationError = validateFile(file);
  const fileType = getFileType(file);
  if (validationError || !fileType) {
    return errorResponse(validationError ?? "Unsupported file type.", 400);
  }

  if (file.size === 0) {
    return errorResponse("This file is empty.", 422);
  }

  try {
    const data = new Uint8Array(await file.arrayBuffer());
    const text = await extractText(data, fileType);
    return Response.json({ success: true, text } satisfies ExtractResponse);
  } catch (error) {
    if (error instanceof ExtractionError) {
      return errorResponse(error.message, 422);
    }
    console.error(`Failed to extract text from "${file.name}":`, error);
    return errorResponse("Something went wrong while extracting text.", 500);
  }
}

function errorResponse(error: string, status: number) {
  return Response.json({ success: false, error } satisfies ExtractResponse, {
    status,
  });
}
