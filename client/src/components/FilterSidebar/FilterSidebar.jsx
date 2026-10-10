import { useState } from "react";
import { FaFilter } from "react-icons/fa";
import "./FilterSidebar.css";

function FilterSidebar({ apply }) {
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [rating, setRating] = useState("");

  const submit = () => {
    apply({ minPrice, maxPrice, rating });
  };

  return (
    <div className="filters" role="region" aria-label="Filter Options">
      <h3 className="filter-title">
        <FaFilter aria-hidden="true" /> Filters
      </h3>

      <div className="filter-group">
        <label htmlFor="sidebar-min-price">Min Price (₹)</label>
        <input
          id="sidebar-min-price"
          type="number"
          placeholder="0"
          value={minPrice}
          onChange={(e) => setMinPrice(e.target.value)}
          aria-label="Minimum price in rupees"
        />
      </div>

      <div className="filter-group">
        <label htmlFor="sidebar-max-price">Max Price (₹)</label>
        <input
          id="sidebar-max-price"
          type="number"
          placeholder="5000"
          value={maxPrice}
          onChange={(e) => setMaxPrice(e.target.value)}
          aria-label="Maximum price in rupees"
        />
      </div>

      <div className="filter-group">
        <label htmlFor="sidebar-rating">Rating (Stars)</label>
        <input
          id="sidebar-rating"
          type="number"
          placeholder="4"
          value={rating}
          onChange={(e) => setRating(e.target.value)}
          aria-label="Minimum star rating"
        />
      </div>

      <button className="filter-btn" onClick={submit} aria-label="Apply filter settings">
        Apply Filters
      </button>
    </div>
  );
}

export default FilterSidebar;