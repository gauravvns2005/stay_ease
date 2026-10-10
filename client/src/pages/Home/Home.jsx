import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AppContext } from "../../context/AppContext";
import HotelCard from "../../components/HotelCard/HotelCard";
import { ReactTyped } from "react-typed";
import "./Home.css";

import {
  FaSwimmingPool,
  FaDumbbell,
  FaUtensils,
  FaParking,
  FaWifi,
  FaSpa,
  FaPlaneDeparture,
  FaDice,
} from "react-icons/fa";

const AMENITIES = [
  { icon: <FaSwimmingPool />, label: "Swimming Pool" },
  { icon: <FaDumbbell />, label: "Fitness Center" },
  { icon: <FaUtensils />, label: "Restaurant" },
  { icon: <FaParking />, label: "Free Parking" },
  { icon: <FaWifi />, label: "Free WiFi" },
  { icon: <FaSpa />, label: "Spa & Wellness" },
  { icon: <FaDice />, label: "Casino Lounge" },
  { icon: <FaPlaneDeparture />, label: "Airport Transfer" },
];

function Home() {
  const { hotels } = useContext(AppContext);
  const [city, setCity] = useState("");
  const navigate = useNavigate();

  const handleSearch = () => {
    if (city.trim()) navigate(`/hotels?city=${city}`);
    else navigate("/hotels");
  };

  return (
    <div className="home">
      {/* HERO */}
      <section className="hero-modern">
        {/* LEFT */}
        <div className="hero-left">
          <h1>
            Find Your Perfect Stay
            <br />
            <span>
              <ReactTyped
              strings={[
                "Luxury hotels across India",
                "Comfort that feels like home",
                "Best prices, guaranteed",
                "Book stays in seconds",
              ]}
              typeSpeed={50}
              backSpeed={30}
              loop
            />
            </span>
          </h1>

          <p>
            Discover premium hotels across India with comfort, trust and luxury.
          </p>

          <form
            className="hero-search-modern"
            role="search"
            onSubmit={(e) => {
              e.preventDefault();
              handleSearch();
            }}
          >
            <div className="field">
              <label htmlFor="home-search-city">City</label>
              <input
                id="home-search-city"
                placeholder="Enter city"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                aria-label="City destination"
              />
            </div>

            <div className="field">
              <label htmlFor="home-checkin-date">Check In</label>
              <input
                id="home-checkin-date"
                type="date"
                aria-label="Check-in date"
              />
            </div>

            <div className="field">
              <label htmlFor="home-checkout-date">Check Out</label>
              <input
                id="home-checkout-date"
                type="date"
                aria-label="Check-out date"
              />
            </div>

            <button type="submit" aria-label="Search hotels">Search</button>
          </form>
        </div>

        {/* RIGHT IMAGE */}
        {/* <div className="hero-right"></div> */}
      </section>

      {/* STATS */}
      <section className="stats-section" aria-label="Company Statistics">
        <div className="stats-grid">
          <div className="stat-card">
            <span className="stat-number">500+</span>
            <p>Hotels Listed</p>
          </div>

          <div className="stat-card">
            <span className="stat-number">10K+</span>
            <p>Happy Guests</p>
          </div>

          <div className="stat-card">
            <span className="stat-number">100+</span>
            <p>Cities Covered</p>
          </div>
        </div>
      </section>

      {/* HOTELS */}
      <section className="featured-section" aria-labelledby="featured-hotels-heading">
        <h2 id="featured-hotels-heading" className="section-title">Featured Hotels</h2>

        {hotels.length === 0 ? (
          <p className="no-data">No Hotels Available</p>
        ) : (
          <div className="hotels-grid">
            {hotels.slice(0, 12).map((hotel) => (
              <HotelCard key={hotel._id} hotel={hotel} />
            ))}
          </div>
        )}
      </section>

      {/* AMENITIES */}
      <section className="amenities-section" aria-labelledby="amenities-heading">
        <h2 id="amenities-heading" className="section-title">Amenities</h2>

        <div className="amenities-grid">
          {AMENITIES.map((a) => (
            <div className="amenity-card" key={a.label}>
              <div className="amenity-icon">{a.icon}</div>
              <p>{a.label}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default Home;
