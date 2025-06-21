import React, { useState, useRef } from 'react';

const FAQAccordion = ({ faqs = [] }) => {
  const [openIndex, setOpenIndex] = useState(null);
  const answerRefs = useRef([]);

  const toggleIndex = idx => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <div className="w-full max-w-7xl mx-auto px-2 md:px-0">
      {faqs.map((faq, idx) => (
        <div key={faq._id || idx} className="mb-4 border-b border-gray-300">
          <button
            className="w-full flex justify-between items-center py-4 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 transition-colors"
            aria-expanded={openIndex === idx}
            aria-controls={`faq-panel-${idx}`}
            onClick={() => toggleIndex(idx)}
          >
            <span
              className="text-base md:text-lg font-medium text-gray-900"
              dangerouslySetInnerHTML={{ __html: faq.question }}
            />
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
            id={`faq-panel-${idx}`}
            className="overflow-hidden transition-all duration-300"
            style={{
              height:
                openIndex === idx && answerRefs.current[idx]
                  ? answerRefs.current[idx].scrollHeight + 'px'
                  : '0px',
            }}
            aria-hidden={openIndex !== idx}
          >
            <div
              ref={el => (answerRefs.current[idx] = el)}
              className="text-gray-700 text-sm md:text-base px-1 pb-4"
              dangerouslySetInnerHTML={{ __html: faq.answer }}
            />
          </div>
        </div>
      ))}
    </div>
  );
};

export default FAQAccordion;
