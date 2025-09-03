const API_HOST = 'https://pluto-hotel-server-15c83810c41c.herokuapp.com';

// Utility to capitalize the first letter
const capitalizeFirst = str => str && str[0].toUpperCase() + str.slice(1).toLowerCase();

// fetch all packages
// Fetch all data automatically with pagination
export  const fetchPackages = async () => {
  try {
    
    let currentPage = 1;
    let allData = [];
    let hasMorePages = true;
    
    while (hasMorePages) {
      const response = await fetch(`${API_HOST}/api/add/get?page=${currentPage}&limit=100`);
      
      if (!response.ok) {
        throw new Error("Failed to fetch add data");
      }
      
      const data = await response.json();
      
      allData = [...allData, ...data.adds];
      
      // Check if there are more pages
      hasMorePages = data.pagination.hasNextPage;
      currentPage++;
      
      // Update pagination state with the last page info
    }
    
    return allData;
  } catch (error) {
    console.error("Error fetching all add data:", error);
    throw error;
  }
};

export const fetchPackageById = async packageId => {
  const response = await fetch(`${API_HOST}/api/add/get/${packageId}`);
  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }
  return response.json();
};

export const fetchDemands = async () => {
  const response = await fetch(`${API_HOST}/api/demand/all`);
  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }
  return response.json();
};

// Fetch hotels by city (capitalize city name for API)
export const fetchHotelByCity = async city => {
  try {
    const cityParam = capitalizeFirst(city.trim());
    const url = `${API_HOST}/api/packagemaker/get-packagemaker-hotels-by-city/${encodeURIComponent(cityParam)}`;
    
    console.log('🔍 fetchHotelByCity called for city:', city);
    console.log('🌐 API URL:', url);
    
    const response = await fetch(url);
    console.log('📡 Response status:', response.status);
    console.log('📡 Response headers:', response.headers);
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const data = await response.json();
    console.log('🏨 Raw API Response for city', city, ':', data);
    
    // Log detailed hotel information
    if (data && data.data && Array.isArray(data.data)) {
      console.log(`🏨 Found ${data.data.length} hotels for city: ${city}`);
      
      data.data.forEach((hotel, index) => {
        console.log(`🏨 Hotel ${index + 1}:`, {
          id: hotel._id || hotel.id,
          name: hotel.basicInfo?.propertyName || hotel.name,
          hasPrices: !!hotel.prices,
          hasInventory: !!hotel.inventory,
          hasB2C: !!hotel.inventory?.b2c,
          priceFields: hotel.prices ? Object.keys(hotel.prices) : 'No prices object',
          inventoryFields: hotel.inventory ? Object.keys(hotel.inventory) : 'No inventory object',
          b2cFields: hotel.inventory?.b2c ? Object.keys(hotel.inventory.b2c) : 'No B2C data'
        });
        
        // Log detailed price information
        if (hotel.prices) {
          console.log(`💰 Hotel ${index + 1} prices:`, hotel.prices);
        }
        
        // Log detailed inventory information
        if (hotel.inventory?.b2c) {
          console.log(`📦 Hotel ${index + 1} B2C inventory:`, hotel.inventory.b2c);
        }
      });
    } else {
      console.warn('⚠️ No hotel data found in API response for city:', city);
      console.log('📊 Response structure:', data);
    }
    
    return data;
  } catch (error) {
    console.error('❌ Error in fetchHotelByCity for city', city, ':', error);
    throw error;
  }
};
