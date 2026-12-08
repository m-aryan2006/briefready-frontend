export default function Checklist({ items }) {
  return (
    <div className="bg-[#0f0f0f] border border-white/5 rounded-2xl p-6">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 bg-purple-500/10 rounded-lg text-purple-400">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"></path></svg>
        </div>
        <h3 className="font-bold text-gray-200">Deliverables Checklist</h3>
      </div>
      <ul className="space-y-4">
        {items.map((item, index) => (
          <li key={index} className="flex items-center gap-3 group cursor-pointer">
            <div className="relative flex items-center justify-center w-5 h-5 border-2 border-gray-600 rounded group-hover:border-green-500 transition-colors">
              <input type="checkbox" className="absolute opacity-0 w-full h-full cursor-pointer peer" />
              <svg className="w-3.5 h-3.5 text-green-500 opacity-0 peer-checked:opacity-100 transition-opacity pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path></svg>
            </div>
            <span className="text-sm text-gray-300 group-hover:text-white transition-colors">{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}