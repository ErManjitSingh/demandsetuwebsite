// Accordion.jsx
import React from 'react';

const Accordion = ({ items = [], containerClassName = '', openAll = true }) => {
  return (
    <div className={`w-full space-y-6 ${containerClassName}`}>
      {items.map((item, idx) => {
        return (
          <div
            key={item.id ?? idx}
            className="group relative overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm hover:shadow-lg transition-all duration-300"
          >
            {/* Day Header - Always visible */}
            <div className="flex items-center justify-between p-6 bg-gradient-to-r from-gray-50 to-white border-b border-gray-100">
              <div className="flex items-center gap-6">
                {/* Professional Day Indicator */}
                <div className="relative">
                  <div className="flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-orange-500 to-orange-600 shadow-lg">
                    <div className="text-center">
                      <div className="text-xs font-bold text-white uppercase tracking-wider">Day</div>
                      <div className="text-xl font-bold text-white leading-none">{idx + 1}</div>
                    </div>
                  </div>
                  {/* Subtle glow effect */}
                  <div className="absolute inset-0 w-16 h-16 rounded-full bg-orange-400 opacity-20 blur-xl"></div>
                </div>

                {/* Day Title */}
                <div className="flex-1 min-w-0">
                  <h3 className="text-xl font-bold text-gray-900 leading-tight group-hover:text-orange-600 transition-colors">
                    {item.title}
                  </h3>
                  {item.date && (
                    <p className="text-sm text-gray-500 mt-1 font-medium">{item.date}</p>
                  )}
                </div>
              </div>

              {/* Status Indicator */}
              <div className="flex items-center gap-3">
                {openAll && (
                  <div className="flex items-center gap-2 px-3 py-1.5 bg-green-50 rounded-full border border-green-200">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span className="text-xs font-medium text-green-700">Details Visible</span>
                  </div>
                )}
                {!openAll && (
                  <div className="flex items-center gap-2 px-3 py-1.5 bg-gray-50 rounded-full border border-gray-200">
                    <div className="w-2 h-2 bg-gray-400 rounded-full"></div>
                    <span className="text-xs font-medium text-gray-600">Details Hidden</span>
                  </div>
                )}
              </div>
            </div>

            {/* Day Content - Always visible when openAll is true */}
            {openAll && (
              <div className="p-6 bg-white">
                <div className="prose prose-gray max-w-none">
                  {typeof item.content === 'string' ? (
                    <div 
                      className="text-gray-700 leading-relaxed"
                      dangerouslySetInnerHTML={{ __html: item.content }} 
                    />
                  ) : (
                    <div className="text-gray-700 leading-relaxed">
                      {item.content}
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Hover Effect Overlay */}
            <div className="absolute inset-0 bg-gradient-to-r from-orange-500/0 to-orange-500/0 group-hover:from-orange-500/5 group-hover:to-orange-500/5 transition-all duration-300 pointer-events-none"></div>
          </div>
        );
      })}
    </div>
  );
};

export default Accordion;
