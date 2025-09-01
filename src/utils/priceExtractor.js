/**
 * Comprehensive hotel price extraction utility
 * Handles multiple possible data structures from different APIs
 */

/**
 * Extract hotel base price from various possible data structures
 * @param {Object} hotel - Hotel object from API
 * @returns {number} - Extracted price or 0 if not found
 */
export const extractHotelBasePrice = (hotel) => {
  if (!hotel) return 0;

  console.log('🔍 extractHotelBasePrice called for hotel:', hotel.basicInfo?.propertyName || hotel.name);
  console.log('🏨 Hotel data structure:', {
    hasPrices: !!hotel.prices,
    hasInventory: !!hotel.inventory,
    hasB2C: !!hotel.inventory?.b2c,
    hasBasePrice: !!hotel.basePrice,
    hasPrice: !!hotel.price,
    hasRate: !!hotel.rate,
    hasRates: !!hotel.rates,
    hasPricing: !!hotel.pricing
  });

  // Priority 1: Check prices object with multiple fields
  if (hotel.prices) {
    const prices = hotel.prices;
    console.log('💰 Checking prices object:', prices);
    
    // Try different price fields in order of preference
    if (prices.onSeasonPrice && prices.onSeasonPrice > 0) {
      console.log('✅ Found onSeasonPrice:', prices.onSeasonPrice);
      return Number(prices.onSeasonPrice);
    }
    if (prices.offSeasonPrice && prices.offSeasonPrice > 0) {
      console.log('✅ Found offSeasonPrice:', prices.offSeasonPrice);
      return Number(prices.offSeasonPrice);
    }
    if (prices.basePrice && prices.basePrice > 0) {
      console.log('✅ Found basePrice:', prices.basePrice);
      return Number(prices.basePrice);
    }
    if (prices.price && prices.price > 0) {
      console.log('✅ Found price:', prices.price);
      return Number(prices.price);
    }
    if (prices.rate && prices.rate > 0) {
      console.log('✅ Found rate:', prices.rate);
      return Number(prices.rate);
    }
  }

  // Priority 2: Check direct price fields
  if (hotel.basePrice && hotel.basePrice > 0) {
    console.log('✅ Found direct basePrice:', hotel.basePrice);
    return Number(hotel.basePrice);
  }
  if (hotel.price && hotel.price > 0) {
    console.log('✅ Found direct price:', hotel.price);
    return Number(hotel.price);
  }
  if (hotel.rate && hotel.rate > 0) {
    console.log('✅ Found direct rate:', hotel.rate);
    return Number(hotel.rate);
  }

  // Priority 3: Check inventory.b2c for room rates
  if (hotel.inventory?.b2c) {
    const b2c = hotel.inventory.b2c;
    const roomNames = Object.keys(b2c);
    
    for (const roomName of roomNames) {
      const roomData = b2c[roomName];
      if (roomData?.rates) {
        const mealPlans = Object.keys(roomData.rates);
        for (const mealPlan of mealPlans) {
          const rates = roomData.rates[mealPlan];
          if (rates && Array.isArray(rates)) {
            // Look for the first valid rate
            for (const rateObj of rates) {
              if (rateObj && rateObj.value && rateObj.value > 0) {
                return Number(rateObj.value);
              }
            }
          }
        }
      }
    }
  }

  // Priority 4: Check rates object directly
  if (hotel.rates) {
    if (Array.isArray(hotel.rates)) {
      for (const rate of hotel.rates) {
        if (rate && rate.price && rate.price > 0) {
          return Number(rate.price);
        }
        if (rate && rate.value && rate.value > 0) {
          return Number(rate.value);
        }
      }
    } else if (typeof hotel.rates === 'object') {
      const rateValues = Object.values(hotel.rates);
      for (const rate of rateValues) {
        if (rate && rate.price && rate.price > 0) {
          return Number(rate.price);
        }
        if (rate && rate.value && rate.value > 0) {
          return Number(rate.value);
        }
      }
    }
  }

  // Priority 5: Check pricing object
  if (hotel.pricing) {
    if (hotel.pricing.basePrice && hotel.pricing.basePrice > 0) {
      return Number(hotel.pricing.basePrice);
    }
    if (hotel.pricing.price && hotel.pricing.price > 0) {
      return Number(hotel.pricing.price);
    }
  }

  // Priority 6: Check roomInfo.price (this is where your API stores prices!)
  if (hotel.roomInfo?.price && hotel.roomInfo.price > 0) {
    console.log('✅ Found roomInfo.price:', hotel.roomInfo.price);
    return Number(hotel.roomInfo.price);
  }

  // Priority 7: Check for any numeric fields that might be prices
  const numericFields = ['cost', 'amount', 'fare', 'charge'];
  for (const field of numericFields) {
    if (hotel[field] && Number(hotel[field]) > 0) {
      return Number(hotel[field]);
    }
  }

  console.warn('❌ No price found for hotel:', hotel.basicInfo?.propertyName || hotel.name);
  console.log('🔍 Final hotel data for debugging:', {
    prices: hotel.prices,
    basePrice: hotel.basePrice,
    price: hotel.price,
    rate: hotel.rate,
    rates: hotel.rates,
    pricing: hotel.pricing,
    inventory: hotel.inventory
  });
  return 0;
};

/**
 * Extract room-specific price for a given room, meal plan, and date
 * @param {Object} hotel - Hotel object from API
 * @param {string} roomName - Name of the room
 * @param {string} mealPlan - Meal plan (CP, AP, MAP, etc.)
 * @param {string} date - Date string (YYYY-MM-DD)
 * @param {number} fallbackPrice - Fallback price if no specific rate found
 * @returns {Object} - { price: string, isBase: boolean }
 */
export const extractRoomPrice = (hotel, roomName, mealPlan, date, fallbackPrice = 0) => {
  if (!hotel || !roomName || !mealPlan) {
    return { price: fallbackPrice ? `₹${fallbackPrice}` : '₹0', isBase: true };
  }

  console.log('🔍 extractRoomPrice called for:', {
    hotel: hotel.basicInfo?.propertyName || hotel.name,
    roomName,
    mealPlan,
    date,
    fallbackPrice
  });

  // Method 1: Check inventory.b2c structure (most detailed)
  if (hotel.inventory?.b2c) {
    const b2c = hotel.inventory.b2c;
    console.log('📦 B2C inventory data:', b2c);
    
    // Find room by name (case-insensitive)
    const roomKey = Object.keys(b2c).find(
      key => key.trim().toLowerCase() === roomName.trim().toLowerCase()
    );
    
    if (roomKey) {
      console.log('🏠 Found room key:', roomKey);
      const roomInventory = b2c[roomKey];
      
      if (roomInventory?.rates) {
        // Find meal plan (case-insensitive)
        const mealPlanKey = Object.keys(roomInventory.rates).find(
          key => key.trim().toLowerCase() === mealPlan.trim().toLowerCase()
        );
        
        if (mealPlanKey) {
          console.log('🍽️ Found meal plan key:', mealPlanKey);
          const rates = roomInventory.rates[mealPlanKey];
          
          // Handle different rate structures
          if (Array.isArray(rates)) {
            // Look for date-specific rate
            const dateRate = rates.find(r => r.date && r.date.startsWith(date));
            if (dateRate && dateRate.value != null) {
              console.log('📅 Found date-specific rate:', dateRate.value);
              return { price: `₹${dateRate.value}`, isBase: false };
            }
            
            // Use first available rate
            if (rates.length > 0 && rates[0]?.value != null) {
              console.log('📅 Using first available rate:', rates[0].value);
              return { price: `₹${rates[0].value}`, isBase: false };
            }
          } else if (typeof rates === 'object') {
            // Handle object-based rates
            const rateValues = Object.values(rates);
            for (const rate of rateValues) {
              if (rate && rate.value != null) {
                console.log('📅 Using rate from object:', rate.value);
                return { price: `₹${rate.value}`, isBase: false };
              }
            }
          }
        }
      }
    }
  }

  // Method 2: Check rooms.data structure
  if (hotel.rooms?.data && Array.isArray(hotel.rooms.data)) {
    const room = hotel.rooms.data.find(r => 
      r.roomName && r.roomName.toLowerCase() === roomName.toLowerCase()
    );
    
    if (room?.prices) {
      const roomPrices = room.prices;
      if (roomPrices[mealPlan]) {
        const price = roomPrices[mealPlan];
        if (price && price > 0) {
          console.log('🏠 Found room price from rooms.data:', price);
          return { price: `₹${price}`, isBase: false };
        }
      }
    }
  }

  // Method 3: Check direct pricing on hotel
  const basePrice = extractHotelBasePrice(hotel);
  if (basePrice > 0) {
    console.log('💰 Using hotel base price as fallback:', basePrice);
    return { price: `₹${basePrice}`, isBase: true };
  }

  // Method 4: Use provided fallback price
  if (fallbackPrice > 0) {
    console.log('🔄 Using provided fallback price:', fallbackPrice);
    return { price: `₹${fallbackPrice}`, isBase: true };
  }

  console.warn('⚠️ No price found, returning ₹0');
  return { price: '₹0', isBase: true };
};

/**
 * Get all available meal plans for a hotel room
 * @param {Object} hotel - Hotel object from API
 * @param {string} roomName - Name of the room
 * @returns {Array} - Array of available meal plans
 */
export const getAvailableMealPlans = (hotel, roomName) => {
  if (!hotel || !roomName) return [];

  const mealPlans = new Set();

  // Check inventory.b2c structure
  if (hotel.inventory?.b2c) {
    const b2c = hotel.inventory.b2c;
    const roomKey = Object.keys(b2c).find(
      key => key.trim().toLowerCase() === roomName.trim().toLowerCase()
    );
    
    if (roomKey && b2c[roomKey]?.rates) {
      Object.keys(b2c[roomKey].rates).forEach(plan => mealPlans.add(plan));
    }
  }

  // Check rooms.data structure
  if (hotel.rooms?.data && Array.isArray(hotel.rooms.data)) {
    const room = hotel.rooms.data.find(r => 
      r.roomName && r.roomName.toLowerCase() === roomName.toLowerCase()
    );
    
    if (room?.prices) {
      Object.keys(room.prices).forEach(plan => mealPlans.add(plan));
    }
  }

  // Add common meal plans if none found
  if (mealPlans.size === 0) {
    mealPlans.add('CP', 'AP', 'MAP', 'EP');
  }

  return Array.from(mealPlans);
};

/**
 * Get all available rooms for a hotel
 * @param {Object} hotel - Hotel object from API
 * @returns {Array} - Array of available rooms
 */
export const getAvailableRooms = (hotel) => {
  if (!hotel) return [];

  const rooms = new Set();

  // Check inventory.b2c structure
  if (hotel.inventory?.b2c) {
    Object.keys(hotel.inventory.b2c).forEach(room => rooms.add(room));
  }

  // Check rooms.data structure
  if (hotel.rooms?.data && Array.isArray(hotel.rooms.data)) {
    hotel.rooms.data.forEach(room => {
      if (room.roomName) {
        rooms.add(room.roomName);
      }
    });
  }

  return Array.from(rooms);
};
