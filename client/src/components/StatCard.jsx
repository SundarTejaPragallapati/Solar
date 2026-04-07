import React from 'react';

export default function StatCard({ title, value, unit, icon: Icon, colorClass, dataKey, onClick }) {
  // A clean, corporate UI card with hover click effects
  return (
    <div 
      onClick={() => onClick(dataKey, title, unit)}
      className={`bg-white rounded-xl p-5 relative w-full border border-slate-200 shadow-sm hover:shadow-md hover:border-blue-300 transition-all duration-200 cursor-pointer group`}
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="text-slate-500 text-sm font-medium mb-1 tracking-wide group-hover:text-blue-600 transition-colors">{title}</p>
          <div className="flex items-baseline gap-1 mt-1">
            <h3 className="text-3xl font-bold text-slate-800 tracking-tight">{value !== null && value !== undefined ? Number(value).toFixed(2) : '--'}</h3>
            <span className="text-slate-500 font-semibold text-sm">{unit}</span>
          </div>
        </div>
        
        {/* Minimalist Icon Container */}
        <div className={`p-2.5 rounded-lg ${colorClass} bg-opacity-10 text-slate-700 group-hover:bg-opacity-20 transition-all`}>
          {Icon && <Icon className={`w-6 h-6 ${colorClass.replace('bg-', 'text-')}`} />}
        </div>
      </div>
      <div className="mt-3 text-xs text-slate-400 font-medium opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1">
        <span>Click to view history</span>
      </div>
    </div>
  );
}
