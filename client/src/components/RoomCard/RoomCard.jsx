import { Link } from "react-router-dom";
import { FaUserFriends, FaBed } from "react-icons/fa";
import { getOptimizedImageUrl, FALLBACK_ROOM_IMG } from "../../utils/imageUtils";
import "./RoomCard.css";

function RoomCard({ room }) {
  if (!room) return null;

  const rawImg =
    room.images && room.images.length > 0 ? room.images[0] : FALLBACK_ROOM_IMG;
  const optimizedImg = getOptimizedImageUrl(rawImg, 500);

  return (
    <div className="room-card">
      <div className="room-image-wrap">
        <img
          src={optimizedImg}
          alt={`Photo of ${room.roomType}`}
          className="room-img"
          loading="lazy"
          decoding="async"
          width="400"
          height="220"
          onError={(e) => {
            e.target.src = FALLBACK_ROOM_IMG;
          }}
        />
      </div>

      <div className="room-info">
        <h3 className="room-title">
          <FaBed aria-hidden="true" /> {room.roomType}
        </h3>

        <p className="room-guests">
          <FaUserFriends aria-hidden="true" /> Max Guests: {room.maxGuests}
        </p>

        <p className="room-price">
          ₹{room.price}
          <span>/ night</span>
        </p>

        <Link
          to={`/booking/${room._id}`}
          className="room-btn"
          aria-label={`Book ${room.roomType} for ₹${room.price} per night`}
        >
          Book Room
        </Link>
      </div>
    </div>
  );
}

export default RoomCard;
