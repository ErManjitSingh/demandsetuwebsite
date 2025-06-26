import React from 'react';
import { CarTaxiFront } from 'lucide-react';

const TransfersTabContent = ({ transferData }) => (
  <div className="w-full my-6 p-6 bg-gray-50 rounded-lg">
    <h2 className="text-3xl font-bold text-orange-500 mb-4">Transfers</h2>
    {!transferData || transferData.length === 0 ? (
      <div className="text-gray-500">No transfer information available.</div>
    ) : (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {transferData.map((transfer, idx) => (
          <div
            key={idx}
            className="bg-white rounded-xl shadow-lg p-4 flex flex-col items-start border-2 border-orange-100 hover:shadow-xl transition-all"
          >
            <div className="font-semibold text-gray-800 mb-1 flex items-center gap-2">
              <CarTaxiFront className="text-orange-400 w-5 h-5" />
              {transfer.type}
            </div>
            <div className="text-gray-600 text-sm text-bold mb-1">Vehicle: {transfer.vehicle}</div>
            <div
              className={`text-sm font-semibold ${
                transfer.included ? 'text-green-600' : 'text-red-500'
              }`}
            >
              {transfer.included ? 'Included' : 'Not Included'}
            </div>
          </div>
        ))}
      </div>
    )}
  </div>
);

export default TransfersTabContent;
