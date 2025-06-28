const API_HOST = 'https://pluto-hotel-server-15c83810c41c.herokuapp.com';

// Utility to capitalize the first letter
const capitalizeFirst = str => str && str[0].toUpperCase() + str.slice(1).toLowerCase();

// fetch all packages
export const fetchPackages = async () => {
  const response = await fetch(`${API_HOST}/api/add/get`);
  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }
  return response.json();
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
  const cityParam = capitalizeFirst(city.trim());
  const response = await fetch(
    `${API_HOST}/api/packagemaker/get-packagemaker-hotels-by-city/${encodeURIComponent(cityParam)}`
  );
  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }
  return response.json();
};
