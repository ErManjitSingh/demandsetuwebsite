import React, { useState, useRef } from 'react';

const FAQAccordion = ({ faqs = [] }) => {
  const [openIndex, setOpenIndex] = useState(null);
  const answerRefs = useRef([]);

  const toggleIndex = idx => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <div className="mx-auto w-full max-w-7xl px-2 md:px-0">
      {faqs.map((faq, idx) => (
        <div key={faq._id || idx} className="mb-4 border-b border-gray-300">
          <button
            className="flex w-full items-center justify-between py-4 text-left transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-500"
            aria-expanded={openIndex === idx}
            aria-controls={`faq-panel-${idx}`}
            onClick={() => toggleIndex(idx)}
          >
            <span
              className="text-base font-medium text-gray-900 md:text-lg"
              dangerouslySetInnerHTML={{ __html: faq.question }}
            />
            <svg
              className={`ml-2 h-5 w-5 transform transition-transform duration-300 ${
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
              className="px-1 pb-4 text-sm text-gray-700 md:text-base"
              dangerouslySetInnerHTML={{ __html: faq.answer }}
            />
          </div>
        </div>
      ))}
    </div>
  );
};

export default FAQAccordion;
