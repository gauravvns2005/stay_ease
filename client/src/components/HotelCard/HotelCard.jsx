import { Link } from "react-router-dom";
import { FaMapMarkerAlt, FaStar, FaArrowRight } from "react-icons/fa";
import { getOptimizedImageUrl, FALLBACK_HOTEL_IMG } from "../../utils/imageUtils";
import "./HotelCard.css";

function HotelCard({ hotel }) {
  if (!hotel) return null;

  const rawImg =
    hotel.images && hotel.images.length > 0 ? hotel.images[0] : FALLBACK_HOTEL_IMG;
  const optimizedImg = getOptimizedImageUrl(rawImg, 600);

  return (
    <Link
      to={`/hotel/${hotel._id}`}
      className="hotel-card"
      aria-label={`View details for ${hotel.name} in ${hotel.city}`}
    >
      <div className="hotel-card-img-wrap">
        <img
          src={optimizedImg}
          alt={`${hotel.name} hotel in ${hotel.city}`}
          className="hotel-card-img"
          loading="lazy"
          decoding="async"
          width="400"
          height="200"
          onError={(e) => {
            e.target.src = FALLBACK_HOTEL_IMG;
          }}
        />

        {hotel.rating > 0 && (
          <div className="hotel-card-rating" aria-label={`Rating: ${Number(hotel.rating).toFixed(1)} out of 5 stars`}>
            <FaStar aria-hidden="true" /> {Number(hotel.rating).toFixed(1)}
          </div>
        )}
      </div>

      <div className="hotel-card-body">
        <h3 className="hotel-card-name">{hotel.name}</h3>

        <p className="hotel-card-location">
          <FaMapMarkerAlt aria-hidden="true" /> {hotel.city}, {hotel.state}
        </p>

        {hotel.amenities && hotel.amenities.length > 0 && (
          <div className="hotel-card-amenities" aria-label="Hotel amenities">
            {hotel.amenities.slice(0, 3).map((a, i) => (
              <span key={i} className="amenity-pill">
                {a}
              </span>
            ))}
          </div>
        )}

        <div className="hotel-card-footer">
          <div className="hotel-card-price">
            <span className="price-amount">
              ₹{hotel.pricePerNight?.toLocaleString()}
            </span>

            <span className="price-label">/ night</span>
          </div>

          <span className="hotel-card-btn" aria-hidden="true">
            View Details <FaArrowRight />
          </span>
        </div>
      </div>
    </Link>
  );
}

export default HotelCard;
