// Large question input + search button. Purely presentational for now —
// wiring this up to a real answer comes in a later step.

export default function SearchBar() {
  return (
    <div className="flex w-full items-center gap-3 rounded-xl border border-gray-200 bg-white p-2 shadow-sm">
      <input
        type="text"
        placeholder="Ask a question about your documents..."
        className="flex-1 bg-transparent px-3 py-2 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none"
      />
      <button
        type="button"
        className="rounded-lg bg-indigo-500 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-400 transition-colors"
      >
        Search
      </button>
    </div>
  );
}
