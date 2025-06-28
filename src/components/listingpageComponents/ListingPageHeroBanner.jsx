import { Mail } from 'lucide-react';
import { useState, useEffect } from 'react';

const staticImages = [
  'https://plus.unsplash.com/premium_photo-1697729438401-fcb4ff66d9a8?w=1920&auto=format&fit=crop&q=80&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8dHJhdmVsJTIwaW5kaWF8ZW58MHx8MHx8fDA%3D',
  'https://images.pexels.com/photos/2314983/pexels-photo-2314983.jpeg?auto=compress&cs=tinysrgb&w=1920',
  'https://images.pexels.com/photos/32547450/pexels-photo-32547450/free-photo-of-intricate-stone-pillars-of-ancient-temple-architecture.jpeg?auto=compress&cs=tinysrgb&w=1920',
  'https://images.pexels.com/photos/2174656/pexels-photo-2174656.jpeg?auto=compress&cs=tinysrgb&w=1920',
  'https://images.pexels.com/photos/5458388/pexels-photo-5458388.jpeg?auto=compress&cs=tinysrgb&w=1920',
  'https://images.pexels.com/photos/2005300/pexels-photo-2005300.jpeg?auto=compress&cs=tinysrgb&w=1920',
  'https://images.pexels.com/photos/3467921/pexels-photo-3467921.jpeg?auto=compress&cs=tinysrgb&w=1920',
];

const ListingPageHeroBanner = ({ title, images }) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const imagesToShow = Array.isArray(images) && images.length > 0 ? images : staticImages;

  // Preload all images
  useEffect(() => {
    imagesToShow.forEach(src => {
      const img = new Image();
      img.src = src;
    });
  }, [imagesToShow]);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex(prevIndex => (prevIndex + 1) % imagesToShow.length);
    }, 6000);

    return () => clearInterval(interval);
  }, [imagesToShow.length]);

  return (
    <section className="relative h-[45rem]">
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-all duration-1000 ease-in-out"
        style={{
          backgroundImage: `url('${imagesToShow[currentImageIndex]}')`,
        }}
      />
      <div className="absolute inset-0 bg-black/30" />
      <div className="relative z-10 flex items-center justify-center h-full px-4">
        <div className="max-w-7xl w-full mx-auto mt-20">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            {/* Left Side - Heading */}
            <div className="w-full md:w-1/2 text-left">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4 drop-shadow-lg">
                {title}
              </h2>
              <p className="text-lg md:text-xl font-semibold text-white drop-shadow-md">
                Discover amazing places at exclusive deals
              </p>
            </div>

            {/* Right Side - Form */}
            <div className="w-full md:w-1/3">
              <form className="bg-white/95 backdrop-blur-sm rounded-2xl shadow-xl p-6 md:p-8">
                <div className="grid grid-cols-1 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                      Full Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-1 focus:ring-orange-300 focus:border-orange-300 focus:outline-none transition-colors"
                      placeholder="Enter your name"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                      Email Address
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-1 focus:ring-orange-300 focus:border-orange-300 focus:outline-none transition-colors"
                      placeholder="Enter your email"
                    />
                  </div>
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-1 focus:ring-orange-300 focus:border-orange-300 focus:outline-none transition-colors"
                      placeholder="Enter your phone number"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="guests"
                      className="block text-sm font-medium text-gray-700 mb-1"
                    >
                      Number of Guests
                    </label>
                    <input
                      type="number"
                      id="guests"
                      name="guests"
                      min="1"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-1 focus:ring-orange-300 focus:border-orange-300 focus:outline-none transition-colors"
                      placeholder="Enter number of guests"
                    />
                  </div>
                </div>
                <div className="mt-6">
                  <button
                    type="submit"
                    className="w-full bg-orange-500 text-white py-3 px-6 rounded-lg font-semibold hover:bg-orange-600 transition-colors duration-300 flex items-center justify-center gap-2"
                  >
                    <Mail className="w-5 h-5" />
                    Send Inquiry
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ListingPageHeroBanner;
