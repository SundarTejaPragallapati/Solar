import React, { useState } from 'react';
import { FiX, FiChevronLeft, FiChevronRight } from 'react-icons/fi';

export default function HistoryModal({ isOpen, onClose, dataHistory, parameterKey, title, unit }) {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;
  
  if (!isOpen) return null;

  // Extract just the relevant parameter and timestamps, sort from newest to oldest
  const relevantData = [...dataHistory]
    .map(entry => ({
      value: entry[parameterKey],
      timestamp: new Date(entry.timestamp)
    }))
    .sort((a, b) => b.timestamp - a.timestamp);

  // Pagination Logic
  const totalPages = Math.ceil(relevantData.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentItems = relevantData.slice(startIndex, startIndex + itemsPerPage);

  const handlePrev = () => {
    if (currentPage > 1) setCurrentPage(currentPage - 1);
  };

  const handleNext = () => {
    if (currentPage < totalPages) setCurrentPage(currentPage + 1);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden border border-slate-200">
        
        {/* Modal Header */}
        <div className="flex justify-between items-center px-6 py-4 border-b border-slate-100 bg-slate-50">
          <div>
            <h3 className="text-lg font-bold text-slate-800 tracking-tight">{title} History</h3>
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide">Recorded Values</p>
          </div>
          <button 
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-slate-700 hover:bg-slate-200 rounded-lg transition-colors"
          >
            <FiX className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body - Table List */}
        <div className="p-0">
          {currentItems.length > 0 ? (
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-100 text-xs text-slate-500 font-semibold uppercase tracking-wider">
                  <th className="px-6 py-3">Time</th>
                  <th className="px-6 py-3 text-right">Value ({unit})</th>
                </tr>
              </thead>
              <tbody>
                {currentItems.map((item, idx) => (
                  <tr key={idx} className="border-b border-slate-50 hover:bg-slate-50 transition-colors">
                    <td className="px-6 py-3 text-sm text-slate-600">
                      {item.timestamp.toLocaleString()}
                    </td>
                    <td className="px-6 py-3 text-sm font-bold text-slate-800 text-right">
                      {item.value !== null && item.value !== undefined ? Number(item.value).toFixed(2) : '--'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <div className="p-8 text-center text-slate-500 text-sm">No historical data available.</div>
          )}
        </div>

        {/* Modal Footer - Pagination Controls */}
        <div className="px-6 py-4 border-t border-slate-100 bg-slate-50 flex items-center justify-between">
          <p className="text-xs font-semibold text-slate-500">
            Showing <span className="text-slate-700">{Math.min(startIndex + 1, relevantData.length)}</span> to <span className="text-slate-700">{Math.min(startIndex + itemsPerPage, relevantData.length)}</span> of <span className="text-slate-700">{relevantData.length}</span> entries
          </p>
          
          <div className="flex items-center gap-2">
            <button 
              onClick={handlePrev} 
              disabled={currentPage === 1}
              className="p-1.5 rounded-md border border-slate-200 text-slate-600 hover:bg-white hover:shadow-sm disabled:opacity-50 disabled:cursor-not-allowed transition-all"
            >
              <FiChevronLeft className="w-4 h-4" />
            </button>
            <span className="text-sm font-semibold text-slate-600 px-2">
              {currentPage} / {totalPages || 1}
            </span>
            <button 
              onClick={handleNext} 
              disabled={currentPage >= totalPages}
              className="p-1.5 rounded-md border border-slate-200 text-slate-600 hover:bg-white hover:shadow-sm disabled:opacity-50 disabled:cursor-not-allowed transition-all"
            >
              <FiChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
