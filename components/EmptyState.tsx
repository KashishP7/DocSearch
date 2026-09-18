// Friendly placeholder shown before the user has asked a question.

export default function EmptyState() {
  return (
    <div className="flex flex-col items-center gap-4 rounded-xl border border-dashed border-gray-200 bg-gray-50 px-6 py-12 text-center">
      <svg
        width="72"
        height="72"
        viewBox="0 0 72 72"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <rect x="16" y="10" width="32" height="42" rx="4" fill="#E0E7FF" />
        <path d="M24 22h16M24 30h16M24 38h10" stroke="#6366F1" strokeWidth="2" strokeLinecap="round" />
        <circle cx="46" cy="48" r="12" fill="#EEF2FF" stroke="#6366F1" strokeWidth="2" />
        <path d="M55 57l6 6" stroke="#6366F1" strokeWidth="2" strokeLinecap="round" />
      </svg>
      <div className="max-w-sm">
        <h3 className="text-sm font-semibold text-gray-900">
          Ask anything about your documents
        </h3>
        <p className="mt-1 text-sm text-gray-500">
          Upload a PDF, Word doc, or text file, then ask a question in plain
          English. DocSearch will find the answer for you.
        </p>
      </div>
    </div>
  );
}
