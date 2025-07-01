import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { fetchPackageById } from '../../services/apiPackages';
import { clearSelectedCab } from '@/store/cabSlice';

import RelatedPackages from '../../components/RelatedPackages';
import ProductPageHeroBanner from '../../components/productpageComponents/ProductPageHeroBanner';
import FAQAccordion from '../../components/FAQAccordion';
import WhyDemandSetuSection from '../../components/WhyDemandSetuSection';
import ProductDescription from '../../components/productpageComponents/ProductDescription';
import ProductBookNow from '../../components/productpageComponents/ProductBookNow';
import ProductCarousel from '../../components/productpageComponents/ProductCarousel';
import ProductTabs from '../../components/productpageComponents/ProductTabs';
import ProductTabContent from '../../components/productpageComponents/ProductTabContent';
import Loader from '../../components/Loader';
import { clearAllSelectedHotels } from '@/store/hotelSlice';

const ProductPage = () => {
  const { packageId } = useParams();
  const [activeTab, setActiveTab] = useState('Itinerary');
  const tabLabels = ['Itinerary', 'Activities', 'Flights', 'Stays', 'Transfer'];

  const [packageData, setPackageData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const dispatch = useDispatch();

  useEffect(() => {
    const getPackage = async () => {
      setLoading(true);
      try {
        const data = await fetchPackageById(packageId);
        setPackageData(data);
      } catch (err) {
        setError('Failed to fetch package');
      }
      setLoading(false);
    };
    getPackage();
  }, [packageId]);

  useEffect(() => {
    dispatch(clearAllSelectedHotels());
    dispatch(clearSelectedCab());
  }, [packageId, dispatch]);

  if (loading) return <Loader />;

  if (error)
    return (
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          minHeight: '100vh',
        }}
      >
        <div style={{ fontSize: '1.25rem' }}>{error}</div>
      </div>
    );

  if (!packageData)
    return (
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          minHeight: '100vh',
        }}
      >
        <div style={{ fontSize: '1.25rem' }}>Package not found</div>
      </div>
    );

  // Prepare FAQ items from API data
  const faqs = [];
  const inclusions = packageData.package?.packageInclusions;
  const exclusions = packageData.package?.packageExclusions;
  const customExclusions = packageData.package?.customExclusions || [];
  const apiFaqs = packageData.package?.faqs || [];

  if (inclusions) {
    faqs.push({
      question: '<span class="text-orange-500 text-2xl font-bold">INCLUSIONS</span>',
      answer: `<ul class="list-disc pl-5 text-gray-800 mt-2">${inclusions
        .split('\n')
        .filter(Boolean)
        .map(item => `<li class=\"mb-2\">${item.trim()}</li>`)
        .join('')}</ul>`,
    });
  }
  if (exclusions) {
    faqs.push({
      question: '<span class="text-orange-500 text-2xl font-bold">EXCLUSIONS</span>',
      answer: `<ul class="list-disc pl-5 text-gray-800 mt-2">${exclusions
        .split('\n')
        .filter(Boolean)
        .map(item => `<li class=\"mb-2\">${item.trim()}</li>`)
        .join('')}</ul>`,
    });
  }
  if (Array.isArray(customExclusions)) {
    customExclusions.forEach(ex => {
      faqs.push({
        question: `<span class=\"text-orange-500 text-2xl font-bold\">${ex.name}</span>`,
        answer: `<div class=\"text-gray-800\">${ex.description.replace(/\n/g, '<br/>')}</div>`,
      });
    });
  }
  // Add any other faqs from API
  if (Array.isArray(apiFaqs)) {
    faqs.push(...apiFaqs);
  }

  return (
    <div className="min-h-screen bg-white">
      <ProductPageHeroBanner packageData={packageData} />

      <div className="max-w-7xl mx-auto w-full my-8 px-4 flex  flex-col lg:flex-row gap-8">
        {/* Left Side: Product Title, Description, Carousel */}
        <div className="w-full lg:w-2/3">
          <div className="w-full bg-orange-500 h-24 rounded  px-4">
            <h1 className="text-3xl font-normal text-white text-center pt-3 px-4">
              {packageData.package?.packageName || 'Package'}
            </h1>
          </div>

          {/* Product Description  */}
          <ProductDescription containerClassName="max-w-full" packageData={packageData} />

          {/* Product Tabs Below this */}
          <ProductTabs tabs={tabLabels} activeTab={activeTab} onSetTabClick={setActiveTab} />

          {/* Product Carousel  */}
          <ProductCarousel containerClassName="max-w-full" packageData={packageData} />

          {/* Tab Content Below this */}
          <ProductTabContent tab={activeTab} packageData={packageData} />
        </div>

        {/* Right Side: Product Book Now */}
        <div className="w-full lg:w-1/3 lg:sticky lg:top-8 h-fit">
          <ProductBookNow containerClassName="max-w-full" packageData={packageData} />
        </div>
      </div>

      <div className="max-w-7xl mx-auto w-full my-8 px-4 bg-gray-50 rounded-lg">
        <FAQAccordion faqs={faqs} />
      </div>

      <RelatedPackages />

      <WhyDemandSetuSection />
    </div>
  );
};

export default ProductPage;
