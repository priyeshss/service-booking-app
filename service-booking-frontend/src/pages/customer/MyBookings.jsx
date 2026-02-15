import { useEffect, useState } from "react";
import api from "../../api/axios";

const MyBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchBookings = async () => {
    try {
      const token = localStorage.getItem("token");

      const response = await api.get("/customer/bookings/status", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setBookings(response.data.data);
    } catch (error) {
      console.error("Error fetching bookings", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  const getStatusStyle = (status) => {
    switch (status) {
      case "pending":
        return { color: "#856404", background: "#fff3cd" };
      case "accepted":
        return { color: "#155724", background: "#d4edda" };
      case "cancelled":
        return { color: "#721c24", background: "#f8d7da" };
      default:
        return {};
    }
  };

  const cancelBooking = async (id) => {
  if (!window.confirm("Are you sure you want to cancel this booking?")) {
    return;
  }

  try {
    await api.post(`/bookings/${id}/cancel`);

    // Update UI instantly
    setBookings((prev) =>
      prev.map((b) =>
        b.booking_id === id
          ? { ...b, status: "cancelled", status_label: "Cancelled", can_cancel: false }
          : b
      )
    );
  } catch (error) {
    alert("Unable to cancel booking");
    console.error(error);
  }
};


  if (loading) {
    return <h3 style={{ padding: "20px" }}>Loading bookings...</h3>;
  }

  return (
    <div style={{ padding: "20px" }}>
      <h2>Customer Dashboard</h2>

      {bookings.length === 0 ? (
        <p>No bookings found.</p>
      ) : (
        <table
          style={{
            width: "100%",
            borderCollapse: "collapse",
            marginTop: "20px",
          }}
        >
          <thead>
            <tr style={{ background: "#f1f1f1" }}>
              <th style={thStyle}>Service</th>
              <th style={thStyle}>Provider</th>
              <th style={thStyle}>Date</th>
              <th style={thStyle}>Time</th>
              <th style={thStyle}>Status</th>
              <th style={thStyle}>Action</th>

            </tr>
          </thead>

          <tbody>
            {bookings.map((booking) => (
              <tr key={booking.booking_id}>
                <td style={tdStyle}>{booking.service}</td>
                <td style={tdStyle}>{booking.provider}</td>
                <td style={tdStyle}>{booking.date}</td>
                <td style={tdStyle}>{booking.time}</td>
                <td style={tdStyle}>
                  <span
                    style={{
                      padding: "5px 10px",
                      borderRadius: "5px",
                      fontSize: "14px",
                      ...getStatusStyle(booking.status),
                    }}
                  >
                    {booking.status_label}
                  </span>
                </td>
                <td style={tdStyle}>
  {booking.can_cancel ? (
    <button
      onClick={() => cancelBooking(booking.booking_id)}
      style={{
        background: "#dc3545",
        color: "#fff",
        border: "none",
        padding: "6px 10px",
        cursor: "pointer",
        borderRadius: "4px",
      }}
    >
      Cancel
    </button>
  ) : (
    "-"
  )}
</td>

              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

const thStyle = {
  padding: "10px",
  border: "1px solid #ddd",
  textAlign: "left",
};

const tdStyle = {
  padding: "10px",
  border: "1px solid #ddd",
};

export default MyBookings;
