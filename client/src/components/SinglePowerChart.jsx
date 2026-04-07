import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export default function SinglePowerChart({ data, dataKey, title, color, icon: Icon }) {
  const formatTime = (timeStr) => {
    const date = new Date(timeStr);
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className="bg-white rounded-xl p-5 h-[350px] flex flex-col mt-4 border border-slate-200 shadow-sm w-full">
      <div className="flex justify-between items-center mb-6 pl-1 border-b border-slate-100 pb-4">
        <h2 className="text-lg font-semibold text-slate-700 flex items-center gap-2">
          {Icon && <Icon className={`w-5 h-5 ${color}`} />}
          {title}
        </h2>
        <div className="text-xs text-green-600 font-semibold px-2.5 py-1 bg-green-50 rounded-md border border-green-100">
          • Live
        </div>
      </div>

      <div className="flex-1 w-full min-h-[200px]">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id={`gradient-${dataKey}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={dataKey === 'solarPower' ? '#22c55e' : '#ef4444'} stopOpacity={0.2}/>
                <stop offset="95%" stopColor={dataKey === 'solarPower' ? '#22c55e' : '#ef4444'} stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
            <XAxis 
              dataKey="timestamp" 
              tickFormatter={formatTime} 
              stroke="#cbd5e1" 
              tick={{ fill: '#64748b', fontSize: 11 }} 
              tickMargin={10}
              axisLine={false}
            />
            <YAxis 
              stroke="#cbd5e1" 
              tick={{ fill: '#64748b', fontSize: 11 }} 
              tickMargin={10}
              axisLine={false}
              tickLine={false}
            />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: '#ffffff', 
                borderColor: '#e2e8f0',
                borderRadius: '8px',
                boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
                fontSize: '12px',
                color: '#1e293b'
              }} 
              itemStyle={{ color: '#0f172a', fontWeight: '600' }}
              labelStyle={{ color: '#64748b', marginBottom: '4px' }}
              labelFormatter={formatTime}
            />
            <Area 
              type="monotone" 
              dataKey={dataKey} 
              name={title} 
              stroke={dataKey === 'solarPower' ? '#22c55e' : '#ef4444'} 
              strokeWidth={2}
              fillOpacity={1} 
              fill={`url(#gradient-${dataKey})`} 
              activeDot={{ r: 5, strokeWidth: 0, fill: dataKey === 'solarPower' ? '#22c55e' : '#ef4444' }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
