// Dashed drop area for uploading documents. No real upload logic yet —
// this is just the UI we'll wire up once storage/processing exists.

export default function UploadZone() {
  return (
    <div className="flex flex-col items-center gap-2 rounded-xl border-2 border-dashed border-gray-300 bg-white px-6 py-8 text-center hover:border-indigo-300 hover:bg-indigo-50/30 transition-colors">
      <p className="text-sm font-medium text-gray-700">
        Drag and drop files here, or click to browse
      </p>
      <p className="text-xs text-gray-400">Accepted formats: PDF, DOCX, TXT</p>
    </div>
  );
}
