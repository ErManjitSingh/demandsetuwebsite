import React from 'react';
import { ChevronLeft, ChevronRight, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';

const TripSection = ({
  title,
  backgroundImage,
  trips,
  scroll,
  cardKey = 'id',
  customTitleClass = '',
}) => {
  return (
    <div className="relative">
      <section
        className="relative h-[300px] pt-12 pb-4 bg-cover bg-center"
        style={{ backgroundImage: `url('${backgroundImage}')` }}
      >
        <div className="absolute inset-0 z-10"></div>
        <div className="relative z-20 max-w-7xl mx-auto px-4 text-center pt-8">
          <h2
            className={
              customTitleClass
                ? customTitleClass
                : 'text-4xl font-bold text-white m-0 drop-shadow-md font-cursive'
            }
          >
            {title}
          </h2>
        </div>
      </section>
      <div className="relative -mt-[150px] z-30 max-w-7xl mx-auto px-4 pb-12">
        <div className="absolute inset-y-0 left-0 right-0 flex items-center justify-between px-2 md:px-4 mr-2 ml-2">
          <button
            onClick={() => scroll.scrollCards('left')}
            className="bg-white/90 hover:bg-white text-gray-800 p-2 md:p-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 active:scale-95 z-40"
            aria-label="Scroll left"
          >
            <ChevronLeft className="w-6 h-6 md:w-8 md:h-8" />
          </button>
          <button
            onClick={() => scroll.scrollCards('right')}
            className="bg-white/90 hover:bg-white text-gray-800 p-2 md:p-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 active:scale-95 z-40 "
            aria-label="Scroll right"
          >
            <ChevronRight className="w-6 h-6 md:w-8 md:h-8" />
          </button>
        </div>
        <div
          ref={scroll.containerRef}
          className={`flex overflow-x-auto gap-6 py-4 scroll-smooth snap-x snap-mandatory scrollbar-hide  ${
            scroll.isDragging ? 'cursor-grabbing' : 'cursor-grab'
          } select-none`}
          style={{
            WebkitOverflowScrolling: 'touch',
            scrollBehavior: 'smooth',
            userSelect: 'none',
            WebkitUserSelect: 'none',
            MozUserSelect: 'none',
            msUserSelect: 'none',
          }}
          onMouseDown={scroll.handleMouseDown}
          onMouseMove={scroll.handleMouseMove}
          onMouseUp={scroll.handleMouseUp}
          onMouseLeave={scroll.handleMouseLeave}
        >
          {trips?.map(trip => (
            <Link
              key={trip[cardKey]}
              to={`/product/${trip.id}`}
              className="cursor-pointer flex-none w-52 sm:w-56 md:w-60 lg:w-64 flex flex-col bg-white rounded-2xl shadow-lg transition-transform duration-300 hover:-translate-y-1 hover:shadow-2xl select-none snap-start"
            >
              <div className="relative w-full h-72 rounded-2xl overflow-hidden">
                <img src={trip.image} alt={trip.title} className="w-full h-full object-cover" />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-3">
                  <h3 className="text-lg md:text-xl font-semibold text-white text-center drop-shadow-md">
                    {trip.title}
                  </h3>
                </div>
              </div>
              <div className="flex flex-col flex-grow p-4 ">
                {/* because i dont want to show that title in the image so later i will remove this */}
                {/* <h3 className="text-lg md:text-xl font-semibold text-orange-500  drop-shadow-md">
                {trip.title}
              </h3> */}
                <p className="text-orange-500 font-semibold text-sm">{trip.duration}</p>
                <p className="text-gray-600 text-sm flex-grow mt-1">{trip.subtitle}</p>
                <div className="mt-4 flex items-center space-x-2">
                  <Phone className="w-6 h-6" />
                  <button className="flex-1 flex items-center justify-center gap-2 bg-orange-500 text-white px-2 py-2 rounded-full text-sm font-semibold transition-colors duration-300 hover:bg-orange-600">
                    <span>{trip.buttonText || 'Request Callback'}</span>
                  </button>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TripSection;
