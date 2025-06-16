import { useState, useRef } from 'react';

const Article = () => {
  const [isExpanded, setIsExpanded] = useState(false);
  const readMoreRef = useRef(null);

  const handleShowLess = () => {
    setIsExpanded(false);
    // Add a small delay to ensure the content is collapsed before scrolling
    setTimeout(() => {
      const elementPosition = readMoreRef.current?.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - 200; // 200px offset from top
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }, 100);
  };

  return (
    <div className="max-w-7xl mx-auto my-20 px-4">
      <div className="flex flex-col gap-8">
        <h1 className="text-3xl font-bold text-orange-500 md:text-4xl">
          Best Himachal Tour Packages
        </h1>
        <p className="leading-relaxed">
          <span className="font-semibold text-orange-500">Himachal tour Packages: </span>
          Himachal Pradesh, a state in Northern India, is known for its breathtaking views of the
          Himalayas, rich culture, and adventure sports. It is a popular tourist destination for
          nature lovers, honeymooners, and adventure enthusiasts. The state offers a range of
          activities such as trekking, paragliding, river rafting, and skiing. Himachal also boasts
          of picturesque hill stations such as Shimla, Manali, and Dalhousie, which are surrounded
          by lush green valleys and snow-capped mountains.
        </p>

        <p>
          If you are planning a trip to Himachal Pradesh, Pluto Tours offers a variety of
          <span className="font-semibold text-orange-500"> Himachal trip packages </span>
          to suit your preferences and budget. With years of experience in the travel industry,
          Pluto Tours ensures that your trip is hassle-free and enjoyable. Our well-planned
          itineraries cover all the major attractions and activities of Himachal Pradesh, making
          your trip a memorable one.
        </p>

        <p>
          So, pack your bags and prepare for an unforgettable adventure in the lap of the Himalayas
          with Pluto Tours!
        </p>

        {!isExpanded && (
          <button
            ref={readMoreRef}
            onClick={() => setIsExpanded(true)}
            className="bg-orange-500 text-white px-6 py-2 rounded-md hover:bg-orange-600 transition-colors self-start"
          >
            Read More
          </button>
        )}

        {isExpanded && (
          <>
            <h2 className="text-3xl font-bold text-orange-500 md:text-4xl">
              Best Places To Visit In Your Himachal Pradesh Trip
            </h2>

            <div className="flex flex-col gap-6">
              <div>
                <h3 className="text-xl font-bold text-orange-500 mb-2">1. Shimla</h3>
                <p>
                  Shimla is a popular hill station in Himachal best suited for family visits. This
                  destination's popularity stems from its convenient location, amenities, and
                  natural beauty. Located at 2200 metres, it was British India's summer capital and
                  features horseback riding and golf facilities.
                </p>
              </div>

              <div>
                <h3 className="text-xl font-bold text-orange-500 mb-2">2. Manali</h3>
                <p>
                  Manali is a lovely town in the Beas River valley known for its natural beauty and
                  cultural richness. The Beas River runs through the town, forming a natural border
                  with Old Manali, featuring quaint cafes and the famous Hadimba Temple.
                </p>
              </div>

              <div>
                <h3 className="text-xl font-bold text-orange-500 mb-2">
                  3. Dharamshala and McLeod Ganj
                </h3>
                <p>
                  Dharamshala, the winter capital, offers peaceful hillside resorts and numerous
                  Hindu temples. Nearby Mcleodganj adds Tibetan charm, while Dharamkot serves as a
                  famous trekking destination.
                </p>
              </div>

              <div>
                <h3 className="text-xl font-bold text-orange-500 mb-2">4. Dalhousie</h3>
                <p>
                  Founded in 1850, Dalhousie consists of five hills and offers wooden cottages,
                  waterfalls, and stunning Dhauladhar mountain views. It's perfect for those seeking
                  historical charm and natural beauty.
                </p>
              </div>

              <div>
                <h3 className="text-xl font-bold text-orange-500 mb-2">5. Bir Billing</h3>
                <p>
                  Known as the 'Paragliding Capital of India', Bir Billing offers adventure sports
                  and spiritual retreats. The region hosts paragliding World Cups and features
                  beautiful trekking paths.
                </p>
              </div>

              <div>
                <h3 className="text-xl font-bold text-orange-500 mb-2">6. Kasauli</h3>
                <p>
                  A clean, low-density hill station with colonial architecture, Kasauli features the
                  Kasauli Club, Christ Church, and the famous Lawrence School in Sanawar.
                </p>
              </div>

              <div>
                <h3 className="text-xl font-bold text-orange-500 mb-2">7. Spiti Valley</h3>
                <p>
                  A chilly desert offering amazing views of snow-capped Himalayas, Buddhist
                  monasteries, and welcoming hamlets. Perfect for honeymooners seeking beautiful
                  scenery.
                </p>
              </div>
            </div>

            <h2 className="text-3xl font-bold text-orange-500 md:text-4xl">
              Things to Do in Himachal Pradesh
            </h2>

            <div className="flex flex-col gap-6">
              <div>
                <h3 className="text-xl font-bold text-orange-500 mb-2">Camping</h3>
                <p>
                  Experience camping amidst picturesque landscapes, enjoy bonfires, stargazing, and
                  storytelling sessions near rivers, lakes, or lush green meadows.
                </p>
              </div>
              <div>
                <h3 className="text-xl font-bold text-orange-500 mb-2">Visit Temples</h3>
                <p>
                  Explore ancient temples like Hadimba Temple in Manali, Baijnath Temple in
                  Palampur, and Jakhoo Temple in Shimla.
                </p>
              </div>
              <div>
                <h3 className="text-xl font-bold text-orange-500 mb-2">Local Cuisine</h3>
                <p>Savor traditional dishes like Madra, Chha Gosht, and Siddu at local eateries.</p>
              </div>
              <div>
                <h3 className="text-xl font-bold text-orange-500 mb-2">Hot Springs</h3>
                <p>
                  Unwind in natural hot springs like Manikaran Sahib near Kullu, known for their
                  healing properties.
                </p>
              </div>
            </div>

            <h2 className="text-3xl font-bold text-orange-500 md:text-4xl">
              Best Time to Visit Himachal Pradesh
            </h2>
            <p>
              October through June is the best season to travel, with temperatures varying from 10°C
              to 25°C. Winter months (December-January) see temperatures between -25°C and -13°C in
              higher altitudes. Spring and early summer (March-June) offer perfect weather for
              outdoor activities.
            </p>

            <h2 className="text-3xl font-bold text-orange-500 md:text-4xl">
              Why Choose Pluto Tours Himachal Tour Packages?
            </h2>

            <div className="flex flex-col gap-6">
              <div>
                <h3 className="text-xl font-bold text-orange-500 mb-2">Warm Hospitality</h3>
                <p>
                  Experience genuine hospitality from locals who make you feel at home with their
                  friendly demeanor.
                </p>
              </div>
              <div>
                <h3 className="text-xl font-bold text-orange-500 mb-2">Well-Planned Itineraries</h3>
                <p>
                  Enjoy convenient and comfortable travel with carefully planned itineraries
                  covering all major attractions.
                </p>
              </div>
              <div>
                <h3 className="text-xl font-bold text-orange-500 mb-2">Safety and Security</h3>
                <p>
                  Travel with peace of mind in this safe and secure destination with well-developed
                  tourism infrastructure.
                </p>
              </div>
              <div>
                <h3 className="text-xl font-bold text-orange-500 mb-2">Customized Packages</h3>
                <p>
                  Choose from budget to premium packages, short or long vacations, all tailored to
                  your preferences.
                </p>
              </div>
            </div>

            <h2 className="text-2xl font-bold text-orange-500">Final Thoughts</h2>
            <p>
              Every trip should combine comfort, adventure, and life-changing events. Let the hills
              work their magic on your spirit - book your Himachal Tour Packages now with Pluto
              Tours!
            </p>

            <button
              onClick={handleShowLess}
              className="bg-orange-500 text-white px-6 py-2 rounded-md hover:bg-orange-600 transition-colors self-start"
            >
              Show Less
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default Article;
