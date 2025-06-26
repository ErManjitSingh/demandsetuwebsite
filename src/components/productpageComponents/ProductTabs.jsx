import React from 'react';

const ProductTabs = ({ tabs, activeTab, onSetTabClick }) => (
  <div className="w-full my-6">
    <div
      className="
        flex 
        flex-wrap 
        sm:flex-nowrap 
        gap-2 
        sm:gap-4 
        overflow-x-auto 
        scrollbar-thin 
        scrollbar-thumb-orange-200 
        scrollbar-track-transparent
      "
    >
      {tabs.map(tab => (
        <button
          key={tab}
          className={`
            flex-1
            min-w-[120px]
            px-3 py-3
            rounded font-semibold transition-colors
            text-lg
            whitespace-nowrap
            ${
              activeTab === tab
                ? 'bg-orange-500 text-white'
                : 'bg-orange-100 text-orange-500 hover:bg-orange-200'
            }
          `}
          onClick={() => onSetTabClick(tab)}
          type="button"
        >
          {tab}
        </button>
      ))}
    </div>
  </div>
);

export default ProductTabs;
