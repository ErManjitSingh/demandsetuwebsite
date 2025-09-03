import React, { createContext, useContext, useState, useEffect } from 'react';
import { fetchPackages, fetchDemands as fetchDemandsAPI } from '../services/apiPackages';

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
  const [packages, setPackages] = useState([]);
  console.log('packages', packages);
  const [demands, setDemands] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [pagination, setPagination] = useState(null);

  const fetchPackage = async () => {
    try {
      setLoading(true);
      setError(null);
      const result = await fetchPackages();
      console.log('API fetchPackages:', result);
      
      // Handle the actual API response structure
      let packagesData = [];
      if (result && result.adds) {
        // The API returns packages in "adds" field
        packagesData = result.adds;
      } else if (result && result.data) {
        packagesData = result.data;
      } else if (result && result.packages) {
        packagesData = result.packages;
      } else if (Array.isArray(result)) {
        // Direct array response
        packagesData = result;
      }
      
      console.log('Extracted packages data:', packagesData);
      
      // Ensure packages is always an array
      if (Array.isArray(packagesData)) {
        setPackages(packagesData);
        console.log('Successfully set packages:', packagesData.length);
      } else {
        console.warn('Packages data is not an array:', packagesData);
        setPackages([]);
      }
    } catch (err) {
      setError(err.message);
      console.error('Error fetching packages:', err);
      setPackages([]); // Set empty array on error
    } finally {
      setLoading(false);
    }
  };

  // Function to fetch all demands
  const fetchDemands = async () => {
    try {
      setLoading(true);
      setError(null);
      const result = await fetchDemandsAPI();
      // Extract the data array from the response
      if (result.success && result.data) {
        // console.log('allDemands', result.data);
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
