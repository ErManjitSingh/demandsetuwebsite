import React from 'react';

const ProductDescription = ({ containerClassName = '' }) => {
  return (
    <div className={`w-full bg-gray-50 rounded-lg shadow-lg p-6 md:p-8 my-8 ${containerClassName}`}>
      <h2 className="text-3xl  font-bold text-orange-500 mb-6 text-center">Trip Highlights</h2>
      <ul className="space-y-4 md:space-y-6">
        <li className="flex items-start space-x-3 md:space-x-4">
          <div className="flex-shrink-0 w-2 h-2 bg-gray-900 rounded-full mt-2 md:mt-3"></div>
          <p className="text-sm md:text-base lg:text-lg text-gray-800 leading-relaxed">
            From the old city of Dubai to the spots highlighting modern innovation, spend a
            memorable vacation exploring Dubai's rich cultural and dynamic heritage.
          </p>
        </li>
        <li className="flex items-start space-x-3 md:space-x-4">
          <div className="flex-shrink-0 w-2 h-2 bg-gray-900 rounded-full mt-2 md:mt-3"></div>
          <p className="text-sm md:text-base lg:text-lg text-gray-800 leading-relaxed">
            Step aboard the Dhow Cruise Marina for an unforgettable evening and enjoy a delicious
            dinner, live music, and unparalleled views of Dubai's skyline.
          </p>
        </li>
        <li className="flex items-start space-x-3 md:space-x-4">
          <div className="flex-shrink-0 w-2 h-2 bg-gray-900 rounded-full mt-2 md:mt-3"></div>
          <p className="text-sm md:text-base lg:text-lg text-gray-800 leading-relaxed">
            Visit Dubai Dolphinarium, the first indoor air-conditioned dolphinarium in the Middle
            East and see interactive performances by dolphins and seals.
          </p>
        </li>
        <li className="flex items-start space-x-3 md:space-x-4">
          <div className="flex-shrink-0 w-2 h-2 bg-gray-900 rounded-full mt-2 md:mt-3"></div>
          <p className="text-sm md:text-base lg:text-lg text-gray-800 leading-relaxed">
            Admire 360-degree views of Dubai's skyline along with the beautiful Arabian Gulf as you
            elevate to the 124th and 125th floors of Burj Khalifa.
          </p>
        </li>
        <li className="flex items-start space-x-3 md:space-x-4">
          <div className="flex-shrink-0 w-2 h-2 bg-gray-900 rounded-full mt-2 md:mt-3"></div>
          <p className="text-sm md:text-base lg:text-lg text-gray-800 leading-relaxed">
            Explore the unique world of AYA Universe and enjoy an amazing blend of technology and
            art installations, offering a wonderful experience.
          </p>
        </li>
      </ul>
    </div>
  );
};

export default ProductDescription;
