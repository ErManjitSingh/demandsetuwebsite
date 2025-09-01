import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { useDispatch } from "react-redux";
import { motion } from "framer-motion";
import Footer from "../../components/Footer";
import {
  fetchPackageById,
  fetchHotelByCity,
} from "../../services/apiPackages";
import {
  clearSelectedCab,
  setSelectedCab,
} from "../../store/cabSlice";
import {
  setSelectedHotel,
  setSelectedRoom,
  setSelectedMealPlan,
  clearAllSelectedHotels,
} from "../../store/hotelSlice";

import RelatedPackages from "../../components/RelatedPackages";
import ProductPageFilterBar from "../../components/productpageComponents/ProductPageFilterBar";
import FAQAccordion from "../../components/FAQAccordion";
import WhyDemandSetuSection from "../../components/WhyDemandSetuSection";
import ProductDescription from "../../components/productpageComponents/ProductDescription";
import ProductBookNow from "../../components/productpageComponents/ProductBookNow";
import PackageImageGallery from "../../components/productpageComponents/PackageImageGallery";
import ProductTabs from "../../components/productpageComponents/ProductTabs";
import ProductTabContent from "../../components/productpageComponents/ProductTabContent";
import Loader from "../../components/Loader";

const ProductPage = () => {
  const { packageId } = useParams();
  const [activeTab, setActiveTab] = useState("Itinerary");
  const tabLabels = ["Itinerary", "Activities", "Flights", "Stays", "Transfer"];
  const [packageData, setPackageData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const dispatch = useDispatch();

  // Dynamic package images - use actual package images if available, fallback to generic images
  const getPackageImages = () => {
    if (!packageData) return [];
    
    // First priority: Use actual package images from API
    const packageImages = packageData.package?.packageImages || [];
    if (packageImages && packageImages.length > 0) {
      console.log('Using package images from API:', packageImages);
      return packageImages;
    }
    
    // Second priority: Use hotel images if available
    const hotelImages = [];
    if (packageData.hotels) {
      Object.values(packageData.hotels).forEach(hotel => {
        if (hotel?.hotelInfo?.images && Array.isArray(hotel.hotelInfo.images)) {
          hotelImages.push(...hotel.hotelInfo.images);
        }
      });
      if (hotelImages.length > 0) {
        console.log('Using hotel images as fallback:', hotelImages);
        return hotelImages;
      }
    }
    
    // Third priority: Use destination-based images from public folder
    const packageState = packageData.package?.state?.toLowerCase();
    if (packageState) {
      if (packageState.includes('himachal')) {
        return [
          '/himachal1.jpg',
          '/himachal2.jpg',
          '/himachal3.jpg',
          '/himachal4.jpg',
          '/himachal5.jpg',
          '/himachal6.jpg',
          '/himachal7.jpg',
          '/himachal8.jpg',
        ];
      } else if (packageState.includes('sikkim')) {
        return [
          '/mountain.webp',
          '/fog.webp',
          '/himachal1.jpg',
          '/himachal2.jpg',
        ];
      } else if (packageState.includes('kerala')) {
        return [
          '/beach.webp',
          '/img6bali.webp',
          '/img12sea.webp',
          '/img9sunrise.webp',
        ];
      } else if (packageState.includes('rajasthan')) {
        return [
          '/img1-church.webp',
          '/img2-village.webp',
          '/img3-italy.webp',
          '/img4-lake.webp',
        ];
      } else if (packageState.includes('goa')) {
        return [
          '/beach.webp',
          '/img6bali.webp',
          '/img12sea.webp',
          '/img9sunrise.webp',
        ];
      } else if (packageState.includes('ladakh')) {
        return [
          '/mountain.webp',
          '/img8fuji.webp',
          '/img11snow.webp',
          '/himachal1.jpg',
        ];
      }
    }
    
    // Final fallback: Use available travel images from public folder
    console.log('Using generic travel images as fallback');
    return [
      '/mountain.webp',
      '/beach.webp',
      '/fog.webp',
      '/himachal1.jpg',
      '/img6bali.webp',
      '/img8fuji.webp',
      '/img9sunrise.webp',
      '/img12sea.webp',
    ];
  };

  useEffect(() => {
    const getPackage = async () => {
      setLoading(true);
      try {
        const data = await fetchPackageById(packageId);
        setPackageData(data);
      } catch (err) {
        setError("Failed to fetch package");
      }
      setLoading(false);
    };
    getPackage();
  }, [packageId]);

  useEffect(() => {
    dispatch(clearAllSelectedHotels());
    dispatch(clearSelectedCab());
  }, [packageId, dispatch]);

  useEffect(() => {
    if (!packageData) return;

    const itineraryDays = packageData.package?.itineraryDays || [];
    const hotelsData = packageData.hotels || {};

    itineraryDays.forEach(async (day, idx) => {
      const cityName = day.selectedItinerary?.cityName;
      if (!cityName) return;
      const cityNameForApi =
        cityName.charAt(0).toUpperCase() + cityName.slice(1).toLowerCase();

      const stay = hotelsData[idx + 1] || hotelsData[idx];
      const packageHotelId =
        stay?.hotelInfo?.id ||
        stay?.hotelInfo?._id ||
        stay?.hotelInfo?.basicInfo?._id;
      if (!packageHotelId) return;

      try {
        const apiData = await fetchHotelByCity(cityNameForApi);
        const hotels = apiData.data || [];
        const matchedHotel = hotels.find((h) => h._id === packageHotelId);

        if (matchedHotel) {
          dispatch(setSelectedHotel({ city: cityName, hotel: matchedHotel }));

          let firstRoom = null;
          let mealPlan = "";

          if (
            Array.isArray(matchedHotel.rooms?.data) &&
            matchedHotel.rooms.data.length > 0
          ) {
            firstRoom = matchedHotel.rooms.data[0];
            const b2c = matchedHotel.inventory?.b2c || {};
            let roomKey = Object.keys(b2c).find(
              (key) =>
                key.trim().toLowerCase() ===
                firstRoom.roomName.trim().toLowerCase()
            );
            let roomRates = roomKey ? b2c[roomKey]?.rates : undefined;
            let availableMealPlans = roomRates
              ? Object.keys(roomRates)
              : [];
            const cpPlan = availableMealPlans.find(
              (plan) => plan.toLowerCase() === "cp"
            );
            mealPlan = cpPlan || availableMealPlans[0] || "";
          }

          if (firstRoom) {
            dispatch(
              setSelectedRoom({
                city: cityName,
                hotelId: matchedHotel._id,
                room: firstRoom,
              })
            );
            dispatch(
              setSelectedMealPlan({
                city: cityName,
                hotelId: matchedHotel._id,
                mealPlan,
              })
            );
          }
        }
      } catch {}
    });

    const cabs = packageData.cabs || {};
    const selectedCabs = cabs?.travelPrices?.selectedCabs || {};
    const allCabs = Object.entries(selectedCabs).flatMap(
      ([cabType, cabs]) => cabs.map((cab) => ({ ...cab, cabType }))
    );

    if (allCabs.length > 0) {
      const date =
        packageData.selectedDate ||
        new Date().toISOString().split("T")[0];
      const firstCab = allCabs[0];
      dispatch(setSelectedCab({ cab: firstCab, date }));
    }
  }, [packageData, dispatch]);

  if (loading) return <Loader />;

  if (error)
    return (
      <div className="flex min-h-screen items-center justify-center text-lg">
        {error}
      </div>
    );

  if (!packageData)
    return (
      <div className="flex min-h-screen items-center justify-center text-lg">
        Package not found
      </div>
    );

  const faqs = [];
  const inclusions = packageData.package?.packageInclusions;
  const exclusions = packageData.package?.packageExclusions;
  const customExclusions = packageData.package?.customExclusions || [];
  const apiFaqs = packageData.package?.faqs || [];

  if (inclusions) {
    faqs.push({
      question:
        '<span class="text-orange-500 text-2xl font-bold">INCLUSIONS</span>',
      answer: `<ul class="list-disc pl-5 text-gray-800 mt-2">${inclusions
        .split("\n")
        .filter(Boolean)
        .map((item) => `<li class="mb-2">${item.trim()}</li>`)
        .join("")}</ul>`,
    });
  }
  if (exclusions) {
    faqs.push({
      question:
        '<span class="text-orange-500 text-2xl font-bold">EXCLUSIONS</span>',
      answer: `<ul class="list-disc pl-5 text-gray-800 mt-2">${exclusions
        .split("\n")
        .filter(Boolean)
        .map((item) => `<li class="mb-2">${item.trim()}</li>`)
        .join("")}</ul>`,
    });
  }
  if (Array.isArray(customExclusions)) {
    customExclusions.forEach((ex) => {
      faqs.push({
        question: `<span class="text-orange-500 text-2xl font-bold">${ex.name}</span>`,
        answer: `<div class="text-gray-800">${ex.description.replace(
          /\n/g,
          "<br/>"
        )}</div>`,
      });
    });
  }
  if (Array.isArray(apiFaqs)) {
    faqs.push(...apiFaqs);
  }

  return (
    <div className="min-h-screen bg-white">
      <div className="pt-0">
        <ProductPageFilterBar packageData={packageData} variant="product" />
      </div>

      <div className="mx-auto my-12 flex w-full max-w-7xl flex-col gap-8 px-4 lg:px-8 lg:flex-row">
        {/* LEFT COLUMN */}
        <div className="w-full lg:w-2/3">
          {/* Package Title Section - Compact & Professional */}
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="bg-white rounded-xl shadow-md border border-gray-100 p-4"
          >
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
              {/* Left: Package Title & Tags */}
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <h1 className="text-xl font-semibold text-gray-900 leading-tight">
                    {packageData.package?.packageName || "Package"}
                  </h1>
                  <span className="px-2 py-0.5 bg-orange-50 text-orange-600 text-xs font-medium rounded-md border border-orange-200">
                    Customisable
                  </span>
                </div>
                
                {/* Duration & Itinerary - Compact */}
                <div className="flex items-center gap-2">
                  <span className="px-2 py-1 bg-orange-500 text-white text-xs font-semibold rounded-md">
                    {packageData.package?.duration || "6D/5N"}
                  </span>
                  <span className="text-gray-600 text-xs">
                    {packageData.package?.itinerary || "2N Gangtok | 1N Tsomgo | 1N Nathu La | 1N Teesta"}
                  </span>
                </div>
              </div>

              {/* Right: Package Image with Overlay */}
              <div className="relative w-full lg:w-64 h-36 rounded-lg overflow-hidden">
                <img
                  src={getPackageImages()[0] || "/himachal1.jpg"}
                  alt="Package"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                <div className="absolute bottom-3 left-3 text-white">
                  <div className="text-lg font-bold text-orange-400">
                    {packageData.package?.state?.toUpperCase() || "SIKKIM"}
                  </div>
                  <div className="text-xs font-medium">
                    #1 MOST WANTED TOUR PACKAGE
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Package Description */}
          <ProductDescription
            containerClassName="max-w-full"
            packageData={packageData}
          />

          {/* Tabs */}
          <ProductTabs
            tabs={tabLabels}
            activeTab={activeTab}
            onSetTabClick={setActiveTab}
          />

          {/* Package Image Gallery */}
          <PackageImageGallery
            containerClassName="max-w-full"
            images={getPackageImages()}
          />
          
          {/* Tab Content */}
          <ProductTabContent tab={activeTab} packageData={packageData} />
        </div>

        {/* RIGHT COLUMN - Book Now */}
        <div className="h-fit w-full lg:sticky lg:top-8 lg:w-1/3">
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <ProductBookNow
              containerClassName="max-w-full"
              packageData={packageData}
            />
          </motion.div>
        </div>
      </div>

      {/* FAQ */}
      <div className="mx-auto my-8 w-full max-w-full rounded-2xl bg-gray-50 px-4 py-6 shadow-md">
        <FAQAccordion faqs={faqs} />
      </div>

      <RelatedPackages />
      <WhyDemandSetuSection />
      <Footer />
    </div>
  );
};

export default ProductPage;
