import React from 'react';

const ProductTabs = ({ tabs, activeTab, onSetTabClick }) => (
  <div className="my-6 w-full">
    <div className="flex flex-wrap gap-2 sm:gap-3 overflow-x-auto sm:flex-nowrap">
      {tabs.map(tab => (
        <button
          key={tab}
          className={`
            relative
            min-w-[100px] sm:min-w-[110px]
            whitespace-nowrap 
            rounded-lg
            px-3 py-2.5 
            text-sm sm:text-base
            font-medium
            transition-all duration-200 ease-in-out
            border
            ${
              activeTab === tab
                ? 'bg-orange-500 text-white border-orange-500 shadow-sm'
                : 'bg-white text-gray-600 border-gray-200 hover:bg-gray-50 hover:border-gray-300 hover:text-gray-800'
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
