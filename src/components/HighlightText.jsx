export default function HighlightText({ text, unclearTerms }) {
  if (!unclearTerms || unclearTerms.length === 0) return <span>{text}</span>;

  const regex = new RegExp(`(${unclearTerms.join('|')})`, 'gi');
  const parts = text.split(regex);

  return (
    <span>
      {parts.map((part, i) => 
        regex.test(part) ? (
          <span key={i} className="bg-yellow-500/30 text-yellow-300 px-1 rounded border border-yellow-600/50">
            {part}
          </span>
        ) : (
          <span key={i}>{part}</span>
        )
      )}
    </span>
  );
}