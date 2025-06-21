const WhyDemandSetuFooterBanner = () => {
  return (
    // Outer wrapper: split background (top half white, bottom half orange)
    <div
      className="w-full px-6 py-12"
      style={{
        backgroundImage: 'linear-gradient(to bottom, white 49.9%, #f97316 50%)',
      }}
    >
      {/* Flex wrapper to center the inner content */}
      <div className="w-full flex justify-center">
        {/* Constrain width and add side padding */}
        <div className="w-full max-w-7xl px-4 pb-4 border-b-4 border-white">
          {/* Inner card */}
          <div className="bg-white rounded-3xl shadow-lg p-6">
            {/* Responsive flex: stack on small, row on large */}
            <div className="flex flex-col lg:flex-row justify-between items-start gap-6">
              {/* Left Section - Info Links */}
              <div className="text-orange-500 w-full lg:w-[35%] border-b lg:border-b-0 lg:border-r-2 border-gray-300 pb-6 lg:pb-0 lg:pr-6">
                <div className="space-y-2">
                  <p className="text-base font-medium">
                    ABOUT <span className="font-bold text-orange-500">Demandsetu Tours</span>
                  </p>
                  <ul className="space-y-1">
                    <li className="hover:underline cursor-pointer">WE ARE HIRING</li>
                    <li className="hover:underline cursor-pointer">Pluto Tours REVIEWS</li>
                    <li className="hover:underline cursor-pointer">TERMS & CONDITIONS</li>
                    <li className="hover:underline cursor-pointer">PRIVACY POLICIES</li>
                    <li className="hover:underline cursor-pointer">COPYRIGHT POLICIES</li>
                    <li className="hover:underline cursor-pointer">SUPPORT</li>
                    <li className="hover:underline cursor-pointer">Beware of Frauds</li>
                  </ul>
                </div>
              </div>

              {/* Middle Section - For Suppliers */}
              <div className="text-orange-500 w-full lg:w-[25%] border-b lg:border-b-0 lg:border-r-2 border-gray-300 pb-6 lg:pb-0 lg:pr-6">
                <div className="space-y-4">
                  <div>
                    <p className="font-bold text-orange-600">FOR SUPPLIERS</p>
                    <ul className="space-y-1">
                      <li className="hover:underline cursor-pointer">LIST YOUR ACTIVITIES</li>
                      <li className="hover:underline cursor-pointer">FOR BRANDS</li>
                    </ul>
                  </div>
                  <div>
                    <p className="font-bold text-orange-600">PARTNER WITH US</p>
                    <ul className="space-y-1">
                      <li className="hover:underline cursor-pointer">DESTINATION MARKETING</li>
                    </ul>
                  </div>
                  <div>
                    <p className="font-bold text-orange-600">FOR TRAVELLERS</p>
                    <ul className="space-y-1">
                      <li className="hover:underline cursor-pointer">GIFT AN EXPERIENCE</li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Right Section - Travel Destinations */}
              <div className="text-black w-full lg:w-[40%]">
                <h2 className="text-xl font-bold text-center mb-4 text-orange-600">
                  Travel Destinations
                </h2>
                {/* Responsive grid: 2 cols on very small, 3 from sm upwards */}
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                  {[
                    'Dubai',
                    'Bali',
                    'Thailand',
                    'Maldives',
                    'Europe',
                    'Andaman',
                    'Delhi',
                    'Leh',
                    'Sri Lanka',
                  ].map((place, index) => (
                    <div
                      key={index}
                      className="relative h-24 w-full flex items-end justify-center text-white font-semibold rounded overflow-hidden bg-cover bg-center"
                      style={{
                        backgroundImage: `url(/images/${place
                          .toLowerCase()
                          .replace(/\s+/g, '')}.jpg)`,
                      }}
                    >
                      {/* Overlay for readability */}
                      <div className="absolute inset-0 bg-black bg-opacity-40"></div>
                      <div className="relative w-full text-center py-1 text-sm">{place}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WhyDemandSetuFooterBanner;
