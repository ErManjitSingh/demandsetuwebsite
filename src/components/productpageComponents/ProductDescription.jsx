import React from 'react';

const ProductDescription = ({ containerClassName = '', packageData }) => {
  const description = packageData?.package?.packageDescription;
  return (
    <div className={`w-full bg-gray-50 rounded-lg shadow-lg p-6 md:p-8 my-8 ${containerClassName}`}>
      <h2 className="text-3xl  font-bold text-orange-500 mb-6 text-center">Package Description</h2>
      {description ? (
        <div className="prose max-w-none" dangerouslySetInnerHTML={{ __html: description }} />
      ) : (
        <div className="text-gray-500 text-center">No description is available.</div>
      )}
    </div>
  );
};

export default ProductDescription;
