import React, { createContext, useContext, useState, useEffect } from 'react';

const config = {
  API_HOST: 'https://pluto-hotel-server-15c83810c41c.herokuapp.com',
};

// Create the context
const DemandContext = createContext();

// Custom hook to use the context
export const useDemand = () => {
  const context = useContext(DemandContext);
  if (!context) {
    throw new Error('useDemand must be used within a DemandProvider');
  }
  return context;
};

// Provider component
export const DemandProvider = ({ children }) => {
  const [demands, setDemands] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [pagination, setPagination] = useState(null);
  const [packages, setPackages] = useState([]);

  const fetchPackage = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await fetch(`${config.API_HOST}/api/add/get`);

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const result = await response.json();
      // console.log('packages', result);
      setPackages(result);
    } catch (err) {
      setError(err.message);
      console.error('Error fetching packages:', err);
    } finally {
      setLoading(false);
    }
  };

  // package name usestate /api/add/get

  // Function to fetch all demands
  const fetchDemands = async () => {
    try {
      setLoading(true);
      setError(null);

      const response = await fetch(`${config.API_HOST}/api/demand/all`);

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const result = await response.json();
      // console.log('resultfromdemandContext', result);
      // Extract the data array from the response
      if (result.success && result.data) {
        setDemands(result.data);
        setPagination(result.pagination);
      } else {
        setDemands([]);
        setPagination(null);
      }
    } catch (err) {
      setError(err.message);
      console.error('Error fetching demands:', err);
      setDemands([]); // Set empty array on error
    } finally {
      setLoading(false);
    }
  };

  // Function to refresh data
  const refreshDemands = () => {
    fetchDemands();
  };

  // Fetch data on component mount
  useEffect(() => {
    fetchDemands();
    fetchPackage();
  }, []);


  const value = {
    demands,
    loading,
    error,
    pagination,
    packages,
    refreshDemands,
    fetchDemands,
  };

  return <DemandContext.Provider value={value}>{children}</DemandContext.Provider>;
};
