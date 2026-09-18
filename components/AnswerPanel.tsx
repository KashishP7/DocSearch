// Placeholder for the AI-generated answer. Renders nothing until an `answer`
// is provided — a future step will pass real results from the search bar.

interface AnswerPanelProps {
  answer?: string;
}

export default function AnswerPanel({ answer }: AnswerPanelProps) {
  if (!answer) return null;

  return (
    <div className="rounded-xl border border-indigo-100 bg-indigo-50 p-4 text-sm text-gray-800">
      {answer}
    </div>
  );
}
