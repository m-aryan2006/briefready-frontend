
function getItemText(item) {
  if (typeof item === 'string') return item;
  if (typeof item === 'number') return String(item);
  if (!item || typeof item !== 'object') return '';

  return (
    item.term ||
    item.text ||
    item.requirement ||
    item.description ||
    item.title ||
    item.name ||
    JSON.stringify(item)
  );
}

function ResultSection({ title, items, color = 'green' }) {
  const safeItems = Array.isArray(items) ? items : [];

  const colors = {
    green: 'text-green-400 border-green-500/20',
    yellow: 'text-yellow-400 border-yellow-500/20',
    blue: 'text-blue-400 border-blue-500/20',
    purple: 'text-purple-400 border-purple-500/20'
  };

  return (
    <div className="bg-[#0a0a0a] border border-white/10 p-6 rounded-2xl shadow-xl">
      <h3 className={`text-lg font-semibold mb-5 ${colors[color]}`}>
        {title}
      </h3>

      {safeItems.length > 0 ? (
        <ul className="space-y-3">
          {safeItems.map((item, index) => (
            <li
              key={`${index}-${getItemText(item).slice(0, 30)}`}
              className="flex gap-3 text-gray-300 text-sm leading-relaxed"
            >
              <span className={`mt-1 h-2 w-2 rounded-full shrink-0 ${
                color === 'green' ? 'bg-green-400' :
                color === 'yellow' ? 'bg-yellow-400' :
                color === 'blue' ? 'bg-blue-400' :
                'bg-purple-400'
              }`} />

              <span>{getItemText(item)}</span>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-gray-500 text-sm">
          No information available.
        </p>
      )}
    </div>
  );
}

export default function ResultDashboard({ data, originalText }) {

  // Always use a safe object
  const result = data && typeof data === 'object' ? data : {};

  // Support both new and previous API response formats
  const confirmed = Array.isArray(result.confirmedRequirements)
    ? result.confirmedRequirements
    : Array.isArray(result.confirmed)
      ? result.confirmed
      : [];

  const unclear = Array.isArray(result.unclearRequirements)
    ? result.unclearRequirements
    : Array.isArray(result.unclear)
      ? result.unclear
      : [];

  const missing = Array.isArray(result.missingInformation)
    ? result.missingInformation
    : Array.isArray(result.missing)
      ? result.missing
      : [];

  const questions = Array.isArray(result.suggestedQuestions)
    ? result.suggestedQuestions
    : Array.isArray(result.client_questions)
      ? result.client_questions
      : [];

  const deliverables = Array.isArray(result.deliverables)
    ? result.deliverables
    : [];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">

      {/* Left: Original Request */}
      <div className="lg:col-span-5">
        <div className="bg-[#0a0a0a] border border-white/10 p-6 rounded-2xl sticky top-8 shadow-2xl">

          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-blue-500/10 rounded-lg text-blue-400 border border-blue-500/20">
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                />
              </svg>
            </div>

            <h2 className="text-lg font-semibold text-gray-200">
              Original Request
            </h2>
          </div>

          <div className="text-gray-300 leading-relaxed text-base p-5 bg-black/40 rounded-xl border border-white/5 font-medium whitespace-pre-wrap">
            {originalText || 'No original request available.'}
          </div>

          {result.summary && (
            <div className="mt-6">
              <h3 className="text-sm font-semibold text-green-400 mb-3">
                AI Summary
              </h3>

              <p className="text-gray-300 text-sm leading-relaxed">
                {result.summary}
              </p>
            </div>
          )}

        </div>
      </div>

      {/* Right: Analysis Results */}
      <div className="lg:col-span-7 flex flex-col gap-6">

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">

          <ResultSection
            title="✓ Confirmed Requirements"
            items={confirmed}
            color="green"
          />

          <ResultSection
            title="? Unclear Requirements"
            items={unclear}
            color="yellow"
          />

        </div>

        <ResultSection
          title="Missing Information"
          items={missing}
          color="blue"
        />

        {deliverables.length > 0 && (
          <ResultSection
            title="Project Deliverables"
            items={deliverables}
            color="purple"
          />
        )}

        <ResultSection
          title="Questions for Client"
          items={questions}
          color="purple"
        />

        {/* Complete Project Brief */}
        {result.projectBrief && (
          <div className="bg-[#0a0a0a] border border-green-500/20 p-6 rounded-2xl shadow-xl">

            <h2 className="text-xl font-bold text-green-400 mb-5">
              Complete Project Brief
            </h2>

            <div className="text-gray-300 text-sm leading-7 whitespace-pre-wrap">
              {typeof result.projectBrief === 'string'
                ? result.projectBrief
                : JSON.stringify(result.projectBrief, null, 2)}
            </div>

          </div>
        )}

      </div>
    </div>
  );
}
