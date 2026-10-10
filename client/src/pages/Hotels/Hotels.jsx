import { useState, useEffect, useCallback } from "react";
import { useSearchParams } from "react-router-dom";
import { FaSearch, FaHotel, FaStar, FaSlidersH, FaTimes, FaArrowLeft, FaArrowRight } from "react-icons/fa";
import API from "../../services/api";
import HotelCard from "../../components/HotelCard/HotelCard";
import "./Hotels.css";

function Hotels() {
  const [searchParams] = useSearchParams();
  const [hotels, setHotels] = useState([]);
  const [loading, setLoading] = useState(true);

  const [city, setCity] = useState(searchParams.get("city") || "");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [minRating, setMinRating] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalHotels, setTotalHotels] = useState(0);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [sortBy, setSortBy] = useState("price");

  const fetchHotels = useCallback(async () => {
    setLoading(true);

    try {
      const params = new URLSearchParams();

      if (city) params.set("city", city);
      if (minPrice) params.set("minPrice", minPrice);
      if (maxPrice) params.set("maxPrice", maxPrice);
      if (minRating) params.set("rating", minRating);
      
      params.set("page", page);
      params.set("limit", 9);
      params.set("sort", sortBy);

      const res = await API.get(`/hotels/search?${params}`);

      setHotels(res.data.hotels || []);
      setTotalPages(res.data.totalPages || 1);
      setTotalHotels(res.data.totalHotels || 0);
    } catch {
      setHotels([]);
      setTotalHotels(0);
    } finally {
      setLoading(false);
    }
  }, [city, minPrice, maxPrice, minRating, page, sortBy]);

  useEffect(() => {
    fetchHotels();
  }, [fetchHotels]);

  const handleFilter = () => {
    setPage(1);
    fetchHotels();
    setMobileFiltersOpen(false);
  };

  const clearFilters = () => {
    setCity("");
    setMinPrice("");
    setMaxPrice("");
    setMinRating("");
    setSortBy("price");
    setPage(1);
  };

  const getActiveFiltersCount = () => {
    let count = 0;
    if (city) count++;
    if (minPrice) count++;
    if (maxPrice) count++;
    if (minRating) count++;
    return count;
  };

  return (
    <div className="hotels-page">
      {/* Hero Section */}
      <div className="hero-section-small">
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <h1 className="hero-title">Find Your Perfect Stay</h1>
          <p className="hero-subtitle">Discover amazing hotels at the best prices</p>
        </div>
      </div>

      <div className="container">
        {/* Header Section */}
        <div className="hotels-header">
          <div className="header-left">
            <h2 className="section-heading">All Hotels</h2>
            <p className="section-subheading">{totalHotels} properties found</p>
          </div>
          
          <div className="header-right">
            <button 
              className="mobile-filter-toggle"
              onClick={() => setMobileFiltersOpen(true)}
              aria-label="Open search filters"
            >
              <FaSlidersH aria-hidden="true" />
              Filters {getActiveFiltersCount() > 0 && `(${getActiveFiltersCount()})`}
            </button>
          </div>
        </div>

        <div className="hotels-layout">
          {/* Desktop Filter Sidebar */}
          <aside className={`filter-sidebar ${mobileFiltersOpen ? 'mobile-open' : ''}`} aria-label="Filters">
            <div className="filter-header-mobile">
              <h3>Filters</h3>
              <button onClick={() => setMobileFiltersOpen(false)} aria-label="Close filters">
                <FaTimes />
              </button>
            </div>

            <div className="filter-card">
              <div className="filter-section">
                <h3 className="filter-title">
                  <FaSearch aria-hidden="true" />
                  Search Location
                </h3>

                <div className="form-group">
                  <label htmlFor="hotels-city-input" className="sr-only">City name</label>
                  <input
                    id="hotels-city-input"
                    className="form-control"
                    placeholder="Enter city name..."
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    aria-label="Filter hotels by city"
                  />
                </div>
              </div>

              <div className="filter-section">
                <h3 className="filter-title">Price Range</h3>
                
                <div className="price-range">
                  <div className="form-group">
                    <label htmlFor="hotels-min-price">Min Price (₹)</label>
                    <input
                      id="hotels-min-price"
                      className="form-control"
                      type="number"
                      placeholder="Min"
                      value={minPrice}
                      onChange={(e) => setMinPrice(e.target.value)}
                      aria-label="Minimum price in rupees"
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="hotels-max-price">Max Price (₹)</label>
                    <input
                      id="hotels-max-price"
                      className="form-control"
                      type="number"
                      placeholder="Max"
                      value={maxPrice}
                      onChange={(e) => setMaxPrice(e.target.value)}
                      aria-label="Maximum price in rupees"
                    />
                  </div>
                </div>
              </div>

              <div className="filter-section">
                <h3 className="filter-title">Rating</h3>

                <div className="rating-filters">
                  {[1, 2, 3, 4].map((rating) => (
                    <button
                      key={rating}
                      className={`rating-filter-btn ${minRating === String(rating) ? 'active' : ''}`}
                      onClick={() => setMinRating(minRating === String(rating) ? "" : String(rating))}
                      aria-label={`Filter by ${rating} stars and above`}
                      aria-pressed={minRating === String(rating)}
                    >
                      <FaStar aria-hidden="true" />
                      {rating}+ Stars
                    </button>
                  ))}
                </div>
              </div>

              <div className="filter-actions">
                <button className="apply-btn" onClick={handleFilter} aria-label="Apply hotel search filters">
                  Apply Filters
                </button>

                <button className="clear-btn" onClick={clearFilters} aria-label="Reset all search filters">
                  Clear All
                </button>
              </div>
            </div>
          </aside>

          {/* Mobile Overlay */}
          {mobileFiltersOpen && (
            <div className="mobile-overlay" onClick={() => setMobileFiltersOpen(false)}></div>
          )}

          {/* Hotels Grid Area */}
          <div className="hotels-grid-area">
            {loading ? (
              <div className="loading-state">
                <div className="loading-spinner"></div>
                <p>Finding the best hotels for you...</p>
              </div>
            ) : hotels.length === 0 ? (
              <div className="no-results">
                <FaHotel className="empty-icon" />
                <h3>No hotels found</h3>
                <p>We couldn't find any properties matching your criteria</p>
              </div>
            ) : (
              <>
                <div className="hotels-results-grid">
                  {hotels.map((hotel) => (
                    <HotelCard key={hotel._id} hotel={hotel} />
                  ))}
                </div>

                {totalPages > 1 && (
                  <div className="pagination" role="navigation" aria-label="Pagination">
                    <button
                      className="page-btn"
                      disabled={page === 1}
                      onClick={() => setPage((p) => p - 1)}
                      aria-label="Go to previous page"
                    >
                      <FaArrowLeft aria-hidden="true" />
                      Previous
                    </button>

                    <div className="page-numbers">
                      {[...Array(totalPages)].map((_, i) => {
                        const pageNum = i + 1;
                        if (
                          pageNum === 1 ||
                          pageNum === totalPages ||
                          (pageNum >= page - 1 && pageNum <= page + 1)
                        ) {
                          return (
                            <button
                              key={pageNum}
                              className={`page-number ${pageNum === page ? 'active' : ''}`}
                              onClick={() => setPage(pageNum)}
                              aria-label={`Go to page ${pageNum}`}
                              aria-current={pageNum === page ? "page" : undefined}
                            >
                              {pageNum}
                            </button>
                          );
                        } else if (
                          pageNum === page - 2 ||
                          pageNum === page + 2
                        ) {
                          return <span key={pageNum} className="page-dots">...</span>;
                        }
                        return null;
                      })}
                    </div>

                    <button
                      className="page-btn"
                      disabled={page === totalPages}
                      onClick={() => setPage((p) => p + 1)}
                      aria-label="Go to next page"
                    >
                      Next
                      <FaArrowRight aria-hidden="true" />
                    </button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Hotels;