import { useEffect, useState } from "react";
import api from "../../api/axios";

const ProviderBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchBookings = async () => {
    try {
      const res = await api.get("/provider/bookings");
      setBookings(res.data.data);
    } catch (err) {
      console.error("Failed to fetch provider bookings", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  const updateStatus = async (id, action) => {
    if (!window.confirm(`Are you sure you want to ${action} this booking?`)) {
      return;
    }

    try {
      await api.post(`/provider/bookings/${id}/${action}`);
      fetchBookings();
    } catch (err) {
      alert("Action failed");
      console.error(err);
    }
  };

  const getBadge = (status) => {
    const map = {
      pending: "#ffc107",
      accepted: "#28a745",
      rejected: "#dc3545",
      completed: "#007bff",
      cancelled: "#6c757d",
    };

    return {
      background: map[status] || "#999",
      color: "#fff",
      padding: "5px 10px",
      borderRadius: "5px",
      fontSize: "13px",
    };
  };

  if (loading) return <h3>Loading bookings...</h3>;

  return (
    <div>
      <h2>My Bookings</h2>

      {bookings.length === 0 ? (
        <p>No bookings available.</p>
      ) : (
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr>
              <th style={th}>Customer</th>
              <th style={th}>Service</th>
              <th style={th}>Date</th>
              <th style={th}>Time</th>
              <th style={th}>Notes</th>
              <th style={th}>Status</th>
              <th style={th}>Action</th>
            </tr>
          </thead>
          <tbody>
            {bookings.map((b) => (
              <tr key={b.id}>
                <td style={td}>{b.customer?.name}</td>
                <td style={td}>{b.service?.name}</td>
                <td style={td}>{b.booking_date}</td>
                <td style={td}>{b.booking_time || "-"}</td>
                <td style={td}>{b.notes || "-"}</td>
                <td style={td}>
                  <span style={getBadge(b.status)}>
                    {b.status.toUpperCase()}
                  </span>
                </td>
                <td style={td}>
                  {b.status === "pending" && (
                    <>
                      <button
                        onClick={() => updateStatus(b.id, "accept")}
                        style={btn("green")}
                      >
                        Accept
                      </button>
                      <button
                        onClick={() => updateStatus(b.id, "reject")}
                        style={btn("red")}
                      >
                        Reject
                      </button>
                    </>
                  )}

                  {b.status === "accepted" && (
                    <button
                      onClick={() => updateStatus(b.id, "complete")}
                      style={btn("blue")}
                    >
                      Mark Completed
                    </button>
                  )}

                  {!["pending", "accepted"].includes(b.status) && "-"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

const th = {
  border: "1px solid #ddd",
  padding: "10px",
  background: "#f5f5f5",
};

const td = {
  border: "1px solid #ddd",
  padding: "10px",
};

const btn = (color) => ({
  background:
    color === "green"
      ? "#28a745"
      : color === "red"
      ? "#dc3545"
      : "#007bff",
  color: "#fff",
  border: "none",
  padding: "5px 10px",
  marginRight: "5px",
  cursor: "pointer",
  borderRadius: "4px",
});

export default ProviderBookings;
