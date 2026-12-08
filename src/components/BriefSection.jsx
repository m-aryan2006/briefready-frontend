export default function BriefSection({ title, type, items }) {
  const config = {
    confirmed: { 
      color: 'text-green-400', 
      bg: 'bg-green-500/10', 
      border: 'border-green-500/20',
      icon: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg> 
    },
    unclear: { 
      color: 'text-yellow-400', 
      bg: 'bg-yellow-500/10', 
      border: 'border-yellow-500/20',
      icon: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg> 
    },
    missing: { 
      color: 'text-red-400', 
      bg: 'bg-red-500/10', 
      border: 'border-red-500/20',
      icon: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg> 
    }
  };

  const style = config[type];

  return (
    <div className="bg-[#0a0a0a] border border-white/5 rounded-2xl p-6 h-full flex flex-col hover:border-white/10 transition-colors shadow-lg">
      <div className="flex items-center gap-3 mb-5 border-b border-white/5 pb-4">
        <div className={`p-2 rounded-lg ${style.bg} ${style.color} border ${style.border}`}>
          {style.icon}
        </div>
        <h3 className="font-semibold text-gray-200">{title}</h3>
      </div>
      
      <ul className="space-y-4 flex-1">
        {items.map((item, index) => (
          <li key={index} className="flex items-start text-sm text-gray-400">
            <span className={`mr-3 mt-1 ${style.color}`}>•</span>
            <span className="leading-relaxed">
              {typeof item === 'object' ? (
                <span><strong className="text-gray-200">"{item.term}"</strong> — {item.reason}</span>
              ) : (
                <span>{item}</span>
              )}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}