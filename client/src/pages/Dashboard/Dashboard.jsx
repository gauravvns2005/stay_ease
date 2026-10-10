import { useEffect, useState, useCallback } from "react";
import { useLocation } from "react-router-dom";
import { FaMapMarkerAlt, FaClipboardList, FaCheckCircle } from "react-icons/fa";
import API from "../../services/api";
import { getOptimizedImageUrl, FALLBACK_HOTEL_IMG } from "../../utils/imageUtils";
import "./Dashboard.css";

function Dashboard() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const location = useLocation();
  const [successMsg, setSuccessMsg] = useState("");

  const fetchBookings = useCallback(async () => {
    try {
      const res = await API.get("/bookings/my");
      setBookings(res.data);
    } catch (err) {
      console.error("Failed to fetch bookings:", err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (location.state?.paymentSuccess) {
      setSuccessMsg("Payment successful! Your booking is confirmed.");
    }
    fetchBookings();
  }, [location.state?.paymentSuccess, fetchBookings]);

  const cancelBooking = async (id) => {
    if (!window.confirm("Cancel this booking?")) return;

    try {
      await API.put(`/bookings/${id}/cancel`);
      fetchBookings();
    } catch (err) {
      console.error("Failed to cancel booking:", err);
    }
  };

  const getStatusBadge = (status, payStatus) => {
    if (status === "cancelled")
      return <span className="badge badge-danger">Cancelled</span>;

    if (payStatus === "paid")
      return <span className="badge badge-success">Confirmed</span>;

    return <span className="badge badge-warning">Pending</span>;
  };

  if (loading)
    return <div className="loading-screen" role="status">Loading your bookings...</div>;

  return (
    <div className="dashboard-page page-wrapper">
      <div className="container">
        <h1 className="section-heading">My Bookings</h1>

        <p className="section-subheading">Manage all your hotel reservations</p>

        {successMsg && (
          <div className="success-box" role="status">
            <FaCheckCircle aria-hidden="true" />
            {successMsg}
          </div>
        )}

        {bookings.length === 0 ? (
          <div className="no-bookings">
            <FaClipboardList className="empty-icon" aria-hidden="true" />
            <h2>No bookings yet</h2>
            <p>Start exploring hotels and make your first booking</p>
          </div>
        ) : (
          <div className="bookings-list">
            {bookings.map((b) => (
              <div key={b._id} className="booking-item">
                <div className="booking-img-wrap">
                  <img
                    src={getOptimizedImageUrl(b.hotel?.images?.[0] || FALLBACK_HOTEL_IMG, 400)}
                    alt={b.hotel?.name || "Hotel"}
                    className="booking-img"
                    loading="lazy"
                    decoding="async"
                    width="200"
                    height="150"
                    onError={(e) => {
                      e.target.src = FALLBACK_HOTEL_IMG;
                    }}
                  />
                </div>

                <div className="booking-content">
                  <div className="booking-top">
                    <div>
                      <h2 className="booking-hotel">{b.hotel?.name}</h2>

                      <p className="booking-location">
                        <FaMapMarkerAlt aria-hidden="true" /> {b.hotel?.city}
                      </p>
                    </div>

                    {getStatusBadge(b.bookingStatus, b.paymentStatus)}
                  </div>

                  <div className="booking-meta">
                    <div className="meta-item">
                      <span className="meta-label">Room</span>
                      <span>{b.room?.roomType}</span>
                    </div>

                    <div className="meta-item">
                      <span className="meta-label">Check-In</span>
                      <span>{new Date(b.checkIn).toLocaleDateString()}</span>
                    </div>

                    <div className="meta-item">
                      <span className="meta-label">Check-Out</span>
                      <span>{new Date(b.checkOut).toLocaleDateString()}</span>
                    </div>

                    <div className="meta-item">
                      <span className="meta-label">Guests</span>
                      <span>{b.guests}</span>
                    </div>
                  </div>

                  <div className="booking-footer">
                    <span className="booking-price">
                      ₹{b.totalPrice?.toLocaleString()}
                    </span>

                    {b.bookingStatus !== "cancelled" && (
                      <button
                        className="cancel-btn"
                        onClick={() => cancelBooking(b._id)}
                        aria-label={`Cancel booking for ${b.hotel?.name}`}
                      >
                        Cancel Booking
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Dashboard;
