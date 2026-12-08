import HighlightText from './HighlightText';
import BriefSection from './BriefSection';
import Checklist from './Checklist';
import QuestionsCard from './QuestionsCard';

export default function ResultDashboard({ data, originalText }) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      
      {/* Left: Original Text */}
      <div className="lg:col-span-5">
        <div className="bg-[#0a0a0a] border border-white/10 p-6 rounded-2xl sticky top-8 shadow-2xl">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-blue-500/10 rounded-lg text-blue-400 border border-blue-500/20">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path></svg>
            </div>
            <h2 className="text-lg font-semibold text-gray-200">Original Request</h2>
          </div>
          <div className="text-gray-300 leading-relaxed text-base p-5 bg-black/40 rounded-xl border border-white/5 font-medium">
            <HighlightText text={originalText} unclearTerms={data.unclear.map(item => item.term)} />
          </div>
        </div>
      </div>

      {/* Right: Details */}
      <div className="lg:col-span-7 flex flex-col gap-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          <BriefSection title="Confirmed" type="confirmed" items={data.confirmed} />
          <BriefSection title="Unclear" type="unclear" items={data.unclear} />
        </div>
        
        <BriefSection title="Missing Fields" type="missing" items={data.missing} />
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          <Checklist items={data.deliverables} />
          <QuestionsCard questions={data.client_questions} />
        </div>
      </div>
    </div>
  );
}