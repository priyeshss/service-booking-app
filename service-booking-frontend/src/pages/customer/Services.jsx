import { useEffect, useState } from "react";
import api from "../../api/axios";
import { useNavigate } from "react-router-dom";

const Services = () => {
  const [services, setServices] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    api.get("/services")
      .then(res => setServices(res.data.data || res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div>
      <h2>Available Services</h2>

      {services.length === 0 ? (
        <p>No services available</p>
      ) : (
        <table width="100%" border="1" cellPadding="10">
          <thead>
            <tr>
              <th>Name</th>
              <th>Price</th>
              <th></th>
            </tr>
          </thead>

          <tbody>
            {services.map(service => (
              <tr key={service.id}>
                <td>{service.name}</td>
                <td>₹{service.price}</td>
                <td>
                  <button
                    onClick={() =>
                      navigate(`/customer/book/${service.id}`)
                    }
                  >
                    Book Now
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default Services;
