import React, { useState, useRef } from 'react';

const Accordion = ({ items = [], containerClassName = '' }) => {
  const [openIndex, setOpenIndex] = useState(null);
  const contentRefs = useRef([]);

  const toggleIndex = idx => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <div className={`w-full ${containerClassName}`}>
      {items.map((item, idx) => (
        <div
          key={item.id || idx}
          className="mb-4 border-b  border-gray-300 bg-white rounded-lg shadow-sm"
        >
          <button
            className="w-full flex justify-between items-center py-4 px-4 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 transition-colors"
            aria-expanded={openIndex === idx}
            aria-controls={`accordion-panel-${idx}`}
            onClick={() => toggleIndex(idx)}
          >
            <span className="text-lg font-semibold text-gray-900">{item.title}</span>
            <svg
              className={`w-5 h-5 ml-2 transform transition-transform duration-300 ${
                openIndex === idx ? 'rotate-180' : ''
              }`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 9l-7 7-7-7"
              />
            </svg>
          </button>
          <div
            id={`accordion-panel-${idx}`}
            className="overflow-hidden transition-all duration-300"
            style={{
              height:
                openIndex === idx && contentRefs.current[idx]
                  ? contentRefs.current[idx].scrollHeight + 'px'
                  : '0px',
            }}
            aria-hidden={openIndex !== idx}
          >
            <div
              ref={el => (contentRefs.current[idx] = el)}
              className="text-gray-700 text-sm md:text-base px-4 pb-4"
            >
              {typeof item.content === 'string' ? (
                <div dangerouslySetInnerHTML={{ __html: item.content }} />
              ) : (
                item.content
              )}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Accordion;
