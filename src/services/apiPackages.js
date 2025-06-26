const API_HOST = 'https://pluto-hotel-server-15c83810c41c.herokuapp.com';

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
