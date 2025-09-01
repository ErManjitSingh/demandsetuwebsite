import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { useDemand } from '../contexts/DemandContext';
import Loader from '../components/Loader';
import ProductPageFilterBar from '../components/productpageComponents/ProductPageFilterBar';

const SearchResults = () => {
  const [searchParams] = useSearchParams();
  const { packages, loading } = useDemand();
  const [filteredPackages, setFilteredPackages] = useState([]);
  const [searchInfo, setSearchInfo] = useState({});
  const [sortBy, setSortBy] = useState('relevance');
  const [viewMode, setViewMode] = useState('grid'); // grid or list

  // Get unique states from packages for suggestions
  const getUniqueStates = () => {
    if (!packages || !Array.isArray(packages)) return [];
    
    const states = new Set();
    packages.forEach(pkg => {
      if (pkg?.package?.state) {
        states.add(pkg.package.state);
      }
    });
    
    return Array.from(states).slice(0, 6);
  };

  useEffect(() => {
    const destination = searchParams.get('destination');
    const startDate = searchParams.get('startDate');
    const endDate = searchParams.get('endDate');
    const adults = parseInt(searchParams.get('adults')) || 1;
    const children = parseInt(searchParams.get('children')) || 0;
    const infants = parseInt(searchParams.get('infants')) || 0;

    setSearchInfo({
      destination,
      startDate,
      endDate,
      adults,
      children,
      infants
    });

    if (packages && Array.isArray(packages)) {
      const filtered = packages.filter(pkg => {
        if (!pkg || !pkg.package) return false;

        const packageState = pkg.package.state || '';
        const packageName = pkg.package.packageName || '';
        const packageType = pkg.package.packageType || '';
        
        const searchTerm = destination.toLowerCase().trim();
        const stateLower = packageState.toLowerCase().trim();
        const nameLower = packageName.toLowerCase().trim();
        const typeLower = packageType.toLowerCase().trim();
        
        const stateMatch = stateLower.includes(searchTerm) || searchTerm.includes(stateLower);
        const nameMatch = nameLower.includes(searchTerm) || searchTerm.includes(nameLower);
        const typeMatch = typeLower.includes(searchTerm) || searchTerm.includes(typeLower);
        
        const partialStateMatch = stateLower.split(' ').some(word => 
          word.includes(searchTerm) || searchTerm.includes(word)
        );
        const partialNameMatch = nameLower.split(' ').some(word => 
          word.includes(searchTerm) || searchTerm.includes(word)
        );
        
        return stateMatch || nameMatch || typeMatch || partialStateMatch || partialNameMatch;
      });

      setFilteredPackages(filtered);
    }
  }, [searchParams, packages]);

  const formatDate = (dateString) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  const totalGuests = searchInfo.adults + searchInfo.children + searchInfo.infants;

  if (loading) return <Loader />;

  const uniqueStates = getUniqueStates();

  return (
    <div className="search-results-page">
      {/* Modern Summary Bar - Above Header Section */}
      <div className="pt-20">
        <ProductPageFilterBar 
          packageData={{
            package: {
              pickupLocation: searchInfo.destination || 'Destination'
            },
            finalCosting: {
              breakdown: {
                totalCost: filteredPackages?.[0]?.finalCosting?.baseTotal || 19900,
                transportCost: 0
              }
            }
          }}
          searchParams={{
            date: searchInfo.startDate,
            guests: totalGuests,
            adults: searchInfo.adults,
            children: searchInfo.children,
            transport: ''
          }}
        />
      </div>

      {/* Professional Header with Search Summary */}
      <div className="search-results-header">
        <div className="header-background">
          <div className="header-overlay"></div>
          <div className="container">
            <div className="header-content">
              <div className="search-summary-card">
                <div className="summary-header">
                  <h1>Search Results</h1>
                  <div className="results-count">
                    <span className="count-number">{filteredPackages.length}</span>
                    <span className="count-label">Packages Found</span>
                  </div>
                </div>
                
                <div className="search-criteria-grid">
                  <div className="criteria-item">
                    <div className="criteria-icon">
                      <i className="fas fa-map-marker-alt"></i>
                    </div>
                    <div className="criteria-content">
                      <label>Destination</label>
                      <span>{searchInfo.destination}</span>
                    </div>
                  </div>
                  
                  <div className="criteria-item">
                    <div className="criteria-icon">
                      <i className="fas fa-calendar-alt"></i>
                    </div>
                    <div className="criteria-content">
                      <label>Travel Dates</label>
                      <span>{formatDate(searchInfo.startDate)} - {formatDate(searchInfo.endDate)}</span>
                    </div>
                  </div>
                  
                  <div className="criteria-item">
                    <div className="criteria-icon">
                      <i className="fas fa-users"></i>
                    </div>
                    <div className="criteria-content">
                      <label>Travelers</label>
                      <span>{totalGuests} ({searchInfo.adults} Adults, {searchInfo.children} Children, {searchInfo.infants} Infants)</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Controls Section */}
      <div className="search-controls">
        <div className="container">
          <div className="controls-wrapper">
            <div className="controls-left">
              <div className="view-toggle">
                <button 
                  className={`toggle-btn ${viewMode === 'grid' ? 'active' : ''}`}
                  onClick={() => setViewMode('grid')}
                >
                  <i className="fas fa-th-large"></i>
                  <span>Grid View</span>
                </button>
                <button 
                  className={`toggle-btn ${viewMode === 'list' ? 'active' : ''}`}
                  onClick={() => setViewMode('list')}
                >
                  <i className="fas fa-list"></i>
                  <span>List View</span>
                </button>
              </div>
            </div>
            
            <div className="controls-right">
              <div className="sort-dropdown">
                <label>Sort by:</label>
                <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
                  <option value="relevance">Relevance</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="duration">Duration</option>
                  <option value="rating">Rating</option>
                </select>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Results Section */}
      <div className="search-results-content">
        <div className="container">
          {filteredPackages.length > 0 ? (
            <>
              {/* Results Header */}
              <div className="results-header">
                <div className="results-info">
                  <h2>Found {filteredPackages.length} packages for {searchInfo.destination}</h2>
                  <p>Discover amazing experiences tailored to your preferences</p>
                </div>
              </div>

              {/* Packages Grid/List */}
              <div className={`packages-container ${viewMode}`}>
                {filteredPackages.map((pkg, index) => (
                  <div key={pkg._id || index} className="package-card">
                    <div className="package-image-section">
                      <div className="package-image">
                        {pkg.package?.packageImages?.[0] ? (
                          <img 
                            src={pkg.package.packageImages[0]} 
                            alt={pkg.package.packageName}
                            onError={(e) => {
                              e.target.src = '/img/background-1.jpg';
                            }}
                          />
                        ) : (
                          <img src="/img/background-1.jpg" alt="Default Package" />
                        )}
                        <div className="image-overlay">
                          <div className="package-badges">
                            <span className="badge package-type">{pkg.package?.packageType || 'Package'}</span>
                            {pkg.package?.tags?.includes('featured') && (
                              <span className="badge featured">Featured</span>
                            )}
                          </div>
                          <div className="package-actions-overlay">
                            <button className="action-btn favorite">
                              <i className="far fa-heart"></i>
                            </button>
                            <button className="action-btn share">
                              <i className="fas fa-share-alt"></i>
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="package-content-section">
                      <div className="package-header">
                        <h3 className="package-name">{pkg.package?.packageName || 'Unnamed Package'}</h3>
                        <div className="package-meta">
                          {pkg.package?.duration && (
                            <span className="meta-item duration">
                              <i className="fas fa-clock"></i>
                              {pkg.package.duration}
                            </span>
                          )}
                          {pkg.package?.pickupLocation && (
                            <span className="meta-item location">
                              <i className="fas fa-map-marker-alt"></i>
                              {pkg.package.pickupLocation}
                            </span>
                          )}
                        </div>
                      </div>
                      
                      <div className="package-description">
                        {pkg.package?.packageDescription && (
                          <p>{pkg.package.packageDescription.replace(/<[^>]*>/g, '').substring(0, 120)}...</p>
                        )}
                      </div>
                      
                      <div className="package-features">
                        {pkg.package?.themes?.slice(0, 3).map((theme, idx) => (
                          <span key={idx} className="feature-tag">{theme}</span>
                        ))}
                      </div>
                      
                      <div className="package-footer">
                        <div className="package-actions">
                          <Link 
                            to={`/product/${pkg._id}`} 
                            className="btn-primary"
                          >
                            <span>View Details</span>
                            <i className="fas fa-arrow-right"></i>
                          </Link>
                          <button className="btn-secondary">
                            <i className="fas fa-phone"></i>
                            <span>Get Quote</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <div className="no-results-section">
              <div className="no-results-content">
                <div className="no-results-icon">
                  <i className="fas fa-search"></i>
                </div>
                <h3>No packages found for "{searchInfo.destination}"</h3>
                <p>Try searching for a different destination or check our popular destinations below.</p>
                
                <div className="popular-destinations">
                  <h4>Popular Destinations</h4>
                  <div className="destinations-grid">
                    {uniqueStates.map((dest, index) => (
                      <Link 
                        key={index} 
                        to={`/search-results?destination=${dest}&startDate=${searchInfo.startDate}&endDate=${searchInfo.endDate}&adults=${searchInfo.adults}&children=${searchInfo.children}&infants=${searchInfo.infants}`}
                        className="destination-suggestion"
                      >
                        <i className="fas fa-map-marker-alt"></i>
                        <span>{dest}</span>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SearchResults;
