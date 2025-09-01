import React, { useState } from "react";
import { Star, MapPin, ArrowRight, ChevronDown } from "lucide-react";

const destinations = [
  {
    id: 1,
    title: "Bali Escape",
    location: "Bali, Indonesia",
    price: "₹65,000",
    duration: "5D • 4N",
    rating: 4.7,
    image: "/img6bali.webp",
  },
  {
    id: 2,
    title: "Swiss Alps Tour",
    location: "Switzerland",
    price: "₹1,45,000",
    duration: "7D • 6N",
    rating: 4.9,
    image: "/img/img5-swiss.jpg",
  },
  {
    id: 3,
    title: "Italian Adventure",
    location: "Italy",
    price: "₹95,000",
    duration: "4D • 3N",
    rating: 4.8,
    image: "/img/img3-italy.jpg",
  },
  {
    id: 4,
    title: "Lake View Package",
    location: "Scenic Lake Destination",
    price: "₹80,000",
    duration: "5D • 4N",
    rating: 4.6,
    image: "/img/img4-lake.jpg",
  },
  {
    id: 5,
    title: "Village Experience",
    location: "Traditional Village",
    price: "₹1,20,000",
    duration: "6D • 5N",
    rating: 4.8,
    image: "/img/img2-village.jpg",
  },
  {
    id: 6,
    title: "Thailand Adventure",
    location: "Thailand",
    price: "₹55,000",
    duration: "5D • 4N",
    rating: 4.5,
    image: "/img8thailand.webp",
  },
  {
    id: 7,
    title: "Himachal Paradise",
    location: "Himachal Pradesh, India",
    price: "₹40,000",
    duration: "5D • 4N",
    rating: 4.7,
    image: "/himachal1.jpg",
  },
  {
    id: 8,
    title: "Mountain Escape",
    location: "Mountain Region",
    price: "₹35,000",
    duration: "5D • 4N",
    rating: 4.6,
    image: "/mountain.webp",
  },
  {
    id: 9,
    title: "Japan Explorer",
    location: "Japan",
    price: "₹2,20,000",
    duration: "10D • 9N",
    rating: 4.9,
    image: "/img7japan.webp",
  },
  {
    id: 10,
    title: "Sunrise Experience",
    location: "Mountain Peak",
    price: "₹45,000",
    duration: "4D • 3N",
    rating: 4.7,
    image: "/img9sunrise.webp",
  },
  {
    id: 11,
    title: "Fuji Mountain Tour",
    location: "Mount Fuji, Japan",
    price: "₹75,000",
    duration: "6D • 5N",
    rating: 4.8,
    image: "/img8fuji.webp",
  },
  {
    id: 12,
    title: "Sea Adventure",
    location: "Coastal Paradise",
    price: "₹60,000",
    duration: "5D • 4N",
    rating: 4.6,
    image: "/img12sea.webp",
  },
];

// Tab configuration with destinations
const tabConfig = {
  "Domestic Setu": [
    "Himachal Pradesh",
    "Kashmir",
    "Kerala",
    "Rajasthan",
    "Goa",
    "Uttarakhand",
    "Sikkim",
    "Andaman & Nicobar",
  ],
  "International Setu": [
    "Thailand",
    "Singapore",
    "Malaysia",
    "Dubai",
    "Bali",
    "Maldives",
    "Sri Lanka",
    "Nepal",
  ],
  "European Setu": [
    "Switzerland",
    "Italy",
    "France",
    "Germany",
    "Netherlands",
    "Spain",
    "Greece",
    "Norway",
  ],
};

const FeaturedDestinations = () => {
  const [activeTab, setActiveTab] = useState("Domestic Setu");
  const [selectedDestination, setSelectedDestination] = useState(null);
  const [showNoDataMessage, setShowNoDataMessage] = useState(false);

  const handleTabClick = (tabName) => {
    setActiveTab(tabName);
    setSelectedDestination(null);
    setShowNoDataMessage(false);
  };

  const handleDestinationClick = (destination) => {
    setSelectedDestination(destination);
    setShowNoDataMessage(true);

    // Auto-hide message after 3 seconds
    setTimeout(() => {
      setShowNoDataMessage(false);
    }, 3000);
  };

  return (
    <section className="bg-gray-50">
      {/* Main Tabs Navigation */}
      <div className="bg-white py-6 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex justify-center space-x-6">
            {Object.keys(tabConfig).map((tabName) => (
              <button
                key={tabName}
                onClick={() => handleTabClick(tabName)}
                className={`flex items-center space-x-2 px-6 py-3 rounded-full text-sm font-semibold transition-all duration-300 shadow-sm ${
                  activeTab === tabName
                    ? "bg-orange-500 text-white shadow-md scale-105"
                    : "bg-white text-gray-700 border border-gray-300 hover:border-orange-400 hover:text-orange-500"
                }`}
              >
                <span>{tabName}</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-300 ${
                    activeTab === tabName ? "rotate-180" : ""
                  }`}
                />
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Destination Sub-Tabs */}
      <div className="bg-orange-50 py-4 border-b border-orange-200">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-wrap justify-center gap-3">
            {tabConfig[activeTab].map((destination) => (
              <button
                key={destination}
                onClick={() => handleDestinationClick(destination)}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                  selectedDestination === destination
                    ? "bg-orange-500 text-white shadow-md"
                    : "bg-white text-gray-700 border border-gray-300 hover:border-orange-400 hover:text-orange-500"
                }`}
              >
                {destination}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* No Data Message */}
      {showNoDataMessage && (
        <div className="bg-blue-50 border-l-4 border-blue-400 p-4 mx-6 mt-6 rounded">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <svg
                className="h-5 w-5 text-blue-400"
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path
                  fillRule="evenodd"
                  d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
                  clipRule="evenodd"
                />
              </svg>
            </div>
            <div className="ml-3">
              <p className="text-sm text-blue-700">
                <strong>No packages available yet!</strong> We're working on
                fetching packages for <strong>{selectedDestination}</strong>{" "}
                under <strong>{activeTab}</strong>. This feature will be
                available soon!
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Packages Section */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold text-gray-900 text-center">
          Popular Holiday Packages
        </h2>
        <p className="text-gray-600 text-center mt-2">
          Choose from our best-selling travel deals
        </p>

        {/* First 4 Packages */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {destinations.slice(0, 4).map((pkg) => (
            <div
              key={pkg.id}
              className="group flex flex-col cursor-pointer bg-white rounded-2xl shadow-lg overflow-hidden hover:-translate-y-2 hover:shadow-xl transition-all duration-300 active:scale-95 border border-gray-200"
              style={{ maxWidth: '420px' }}
            >
              {/* Image Section */}
              <div className="relative h-64 w-full overflow-hidden">
                <img
                  src={pkg.image}
                  alt={pkg.title}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                
                {/* Overlay with package info */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent">
                  <div className="absolute bottom-0 left-0 right-0 p-4">
                    <div className="flex items-center justify-between text-white">
                      <div className="flex items-center gap-2">
                        <Star className="h-4 w-4 text-yellow-400 fill-current" />
                        <span className="text-sm font-semibold">{pkg.rating}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <span className="text-sm font-semibold">Package</span>
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Duration Badge */}
                <div className="absolute top-4 left-4 rounded-full bg-orange-500 px-3 py-1.5 text-sm font-semibold text-white shadow-lg">
                  {pkg.duration}
                </div>
                
                {/* Price Badge */}
                <div className="absolute top-4 right-4 rounded-full bg-green-500 px-3 py-1.5 text-sm font-semibold text-white shadow-lg">
                  {pkg.price}
                </div>
              </div>

              {/* Content Section */}
              <div className="flex flex-grow flex-col p-5">
                {/* Package Title */}
                <h3 className="mb-3 text-xl font-bold text-gray-800 line-clamp-2 group-hover:text-orange-600 transition-colors duration-300">
                  {pkg.title}
                </h3>
                
                {/* Package Details */}
                <div className="mb-4 space-y-2 text-sm text-gray-600">
                  <div className="flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-orange-500" />
                    <span className="line-clamp-1 text-sm">{pkg.location}</span>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-gray-500">{pkg.duration}</span>
                  </div>
                </div>

                {/* Package Footer */}
                <div className="mt-auto">
                  <button className="w-full bg-orange-500 text-white py-3 rounded-xl font-semibold flex items-center justify-center gap-2 hover:bg-orange-600 transition-colors duration-300 group-hover:shadow-md text-base">
                    View Details <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Beautiful Banner Section - Ultra Compact */}
        <div className="mt-12 relative overflow-hidden bg-gradient-to-r from-orange-500 via-orange-600 to-orange-700 rounded-xl shadow-lg">
          {/* Background Pattern - Minimal */}
          <div className="absolute inset-0 opacity-3">
            <div className="absolute top-0 left-0 w-16 h-16 bg-white rounded-full"></div>
            <div className="absolute bottom-0 right-0 w-12 h-12 bg-white rounded-full"></div>
          </div>

          <div className="relative z-10 px-4 py-5">
            <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-4">
              {/* Left Content - Ultra Compact */}
              <div className="text-white">
                <span className="inline-flex items-center gap-1.5 bg-white bg-opacity-20 text-white text-xs font-semibold px-2 py-1 rounded-full mb-2 animate-pulse">
                  <span className="relative flex h-1.5 w-1.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-white"></span>
                  </span>
                  ✨ Premium Offers
                </span>
                <h3 className="text-lg lg:text-xl font-bold mb-1.5 leading-tight">
                  Unlock Exclusive Group Deals!
                </h3>
                <p className="text-xs opacity-90 mb-3">
                  Planning a trip for a bigger group? Get special discounts and personalized itineraries.
                </p>
                <div className="flex items-center gap-3 mb-3">
                  <div>
                    <p className="text-sm font-bold">50%</p>
                    <p className="text-xs opacity-80">Max Discount</p>
                  </div>
                  <div className="h-5 w-px bg-white opacity-30"></div>
                  <div>
                    <p className="text-sm font-bold">100+</p>
                    <p className="text-xs opacity-80">Group Tours</p>
                  </div>
                  <div className="h-5 w-px bg-white opacity-30"></div>
                  <div>
                    <p className="text-sm font-bold">24/7</p>
                    <p className="text-xs opacity-80">Support</p>
                  </div>
                </div>
                <button className="inline-flex items-center justify-center gap-1.5 px-3 py-1.5 bg-white text-orange-600 font-semibold rounded-lg shadow-md hover:bg-gray-100 transition-colors duration-300 text-xs">
                  Get A Callback <ArrowRight className="w-3 h-3" />
                </button>
              </div>

              {/* Right Image - Ultra Compact */}
              <div className="hidden md:flex justify-center items-center relative">
                <img
                  src="/img/img1-church.webp"
                  alt="Group Travel"
                  className="w-full max-w-[140px] h-auto rounded-lg shadow-md transform rotate-2 hover:rotate-0 transition-transform duration-500"
                />
                {/* Floating elements - Minimal */}
                <div className="absolute -top-2 -left-2 w-5 h-5 bg-white rounded-full opacity-20 animate-bounce animation-delay-1000"></div>
                <div className="absolute bottom-1 right-1 w-4 h-4 bg-white rounded-full opacity-20 animate-bounce animation-delay-2000"></div>
              </div>
            </div>
          </div>
        </div>

        {/* Remaining 8 Packages */}
        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {destinations.slice(4, 12).map((pkg) => (
            <div
              key={pkg.id}
              className="group flex flex-col cursor-pointer bg-white rounded-2xl shadow-lg overflow-hidden hover:-translate-y-2 hover:shadow-xl transition-all duration-300 active:scale-95 border border-gray-200"
              style={{ maxWidth: '420px' }}
            >
              {/* Image Section */}
              <div className="relative h-64 w-full overflow-hidden">
                <img
                  src={pkg.image}
                  alt={pkg.title}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                
                {/* Overlay with package info */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent">
                  <div className="absolute bottom-0 left-0 right-0 p-4">
                    <div className="flex items-center justify-between text-white">
                      <div className="flex items-center gap-2">
                        <Star className="h-4 w-4 text-yellow-400 fill-current" />
                        <span className="text-sm font-semibold">{pkg.rating}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <span className="text-sm font-semibold">Package</span>
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Duration Badge */}
                <div className="absolute top-4 left-4 rounded-full bg-orange-500 px-3 py-1.5 text-sm font-semibold text-white shadow-lg">
                  {pkg.duration}
                </div>
                
                {/* Price Badge */}
                <div className="absolute top-4 right-4 rounded-full bg-green-500 px-3 py-1.5 text-sm font-semibold text-white shadow-lg">
                  {pkg.price}
                </div>
              </div>

              {/* Content Section */}
              <div className="flex flex-grow flex-col p-5">
                {/* Package Title */}
                <h3 className="mb-3 text-xl font-bold text-gray-800 line-clamp-2 group-hover:text-orange-600 transition-colors duration-300">
                  {pkg.title}
                </h3>
                
                {/* Package Details */}
                <div className="mb-4 space-y-2 text-sm text-gray-600">
                  <div className="flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-orange-500" />
                    <span className="line-clamp-1 text-sm">{pkg.location}</span>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-gray-500">{pkg.duration}</span>
                  </div>
                </div>

                {/* Package Footer */}
                <div className="mt-auto">
                  <button className="w-full bg-orange-500 text-white py-3 rounded-xl font-semibold flex items-center justify-center gap-2 hover:bg-orange-600 transition-colors duration-300 group-hover:shadow-md text-base">
                    View Details <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedDestinations;
