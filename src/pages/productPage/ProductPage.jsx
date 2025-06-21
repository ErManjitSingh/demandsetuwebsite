import { Binoculars, CarTaxiFront, Hotel, Utensils } from 'lucide-react';

import RelatedPackages from '../../components/RelatedPackages';
import ProductPageHeroBanner from '../../components/productpageComponents/ProductPageHeroBanner';
import FAQAccordion from '../../components/FAQAccordion';
import WhyDemandSetuSection from '../../components/WhyDemandSetuSection';
import ProductDescription from '../../components/productpageComponents/ProductDescription';
import ProductBookNow from '../../components/productpageComponents/ProductBookNow';
import ProductCarousel from '../../components/productpageComponents/ProductCarousel';

const knowBeforeYouGoFaqs = [
  {
    question: '<span class="text-orange-500 text-3xl font-bold">What\'s inside the package?</span>',
    answer: `
    <span class="text-orange-500 text-xl font-semibold ">Inclusions</span>
      <ul class="list-disc pl-5 text-gray-800 mt-2">
        <li class="mb-2">Flights included from Delhi to Dubai</li>
        <li class="mb-2">Flights included from Dubai to Delhi</li>
        <li class="mb-2">4 nights stay in Dubai with breakfast</li>
        <li class="mb-2">Dubai Half Day City Tour on a Shared basis</li>
        <li class="mb-2">Dhow Cruise Dubai Marina – Marina Dinner Cruise (With Shared Transfers) on a Shared basis and ticket</li>
        <li class="mb-2">Burj Khalifa 124th & 125th Floor Tickets, Dubai on a Shared basis and ticket</li>
        <li class="mb-2">Dubai Desert Safari with BBQ Dinner – All-In-One-Package on a Shared basis</li>
        <li class="mb-2">Transfer from Standard Hotel to Dubai International Airport</li>
        <li class="mb-2">Transfer from Dubai International Airport to Standard Hotel</li>
        <li class="mb-2">Flights inclusions</li>
        <li class="mb-2">Visa assistance</li>
        <li class="mb-2">Daily Breakfast</li>
      </ul> 
      
      <span class="text-orange-500 text-xl font-semibold">Exclusions</span>
      <ul class="list-disc pl-5 text-gray-800 mt-2">
        <li class="mb-2">Expenses of a personal nature.</li>
        <li class="mb-2">Meals not mentioned in the itinerary or inclusions</li>
        <li class="mb-2">Dinner</li>
        <li class="mb-2">Lunch</li>
        <li class="mb-2">Visa Charges</li>
      </ul>

      `,
  },

  {
    question: '<span class="text-orange-500 text-3xl font-bold">Know Before You Go</span>',
    answer: `
      <ul class="list-disc pl-5 text-gray-800">
        <li class="mb-2">Check the weather for appropriate clothing.</li>
        <li class="mb-2">Respect local customs and traditions, especially in religious sites.</li>
        <li class="mb-2">Ensure you have all required travel documents, including passport and visa.</li>
        <li class="mb-2">Be aware of cultural sensitivities, especially during Ramadan.</li>
        <li class="mb-2">Familiarize yourself with local transportation and attractions for a smooth experience.</li>
        <li class="mb-2">Any breakage or damage of any items at the property will be charged at actuals.</li>
        <li class="mb-2">Arabic is the official language, but English is widely spoken and understood.</li>
        <li class="mb-2">The official currency is the UAE Dirham (AED). Credit cards are widely accepted, but it's good to carry some cash for small purchases.</li>
        <li class="mb-2">Dubai experiences extreme heat, especially from May to September. Dress in light, breathable clothing and stay hydrated.</li>
        <li class="mb-2">Dress modestly, especially in public places and religious sites. Public displays of affection are also discouraged.</li>
        <li class="mb-2">Public intoxication is illegal, and drinking in public places is prohibited.</li>
      </ul>
    `,
  },
];

const ProductPage = () => {
  return (
    <div className="min-h-screen bg-white">
      <ProductPageHeroBanner />

      <div className="max-w-7xl mx-auto w-full my-8 px-4 flex  flex-col lg:flex-row gap-8">
        {/* Left Side: Product Title, Description, Carousel */}
        <div className="w-full lg:w-2/3">
          <div className="w-full bg-orange-500 h-24 rounded  px-4">
            <h1 className="text-3xl font-normal text-white text-center pt-3 px-4">
              Escape to Dubai | Flights Inclusive Deal
            </h1>
          </div>

          {/* Product Description  */}
          <ProductDescription containerClassName="max-w-full" />

          {/* Product Carousel  */}
          <ProductCarousel containerClassName="max-w-full" />

          
        </div>

        {/* Right Side: Product Book Now */}
        <div className="w-full lg:w-1/3 lg:sticky lg:top-8 h-fit">
          <ProductBookNow containerClassName="max-w-full" />
        </div>
      </div>

      <div className="max-w-7xl mx-auto w-full my-8 px-4">
        <FAQAccordion faqs={knowBeforeYouGoFaqs} />
      </div>

      <RelatedPackages />

      <WhyDemandSetuSection />
    </div>
  );
};

export default ProductPage;
