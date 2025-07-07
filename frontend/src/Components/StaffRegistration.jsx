import React, { useState, useEffect } from "react";
import axios from "axios";
import "../Stylesheets/CompleteDetails.css";

const StaffRegistrationForm = () => {
  const [stores, setStores] = useState([]);
  const [formData, setFormData] = useState({
    store: "",
    username: "",
    password: "",
    PhoneNo: "",
    name: "",
    email: "",
  });

  useEffect(() => {
    const fetchStores = async () => {
      try {
        const res = await axios.get("http://localhost:5000/staff/stores");
        setStores(res.data);
      } catch (err) {
        console.error("Error fetching stores:", err);
        alert("Could not load store list.");
      }
    };

    fetchStores();
  }, []);

  const handleChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.post("http://localhost:5000/staff/register", formData);
      alert("Registration request sent. Awaiting manager approval.");
      setFormData({
        store: "",
        username: "",
        password: "",
        PhoneNo: "",
        name: "",
        email: "",
      });
    } catch (err) {
      console.error("Error during registration:", err);
      alert(err.response?.data?.message || "Registration failed");
    }
  };

  return (
    <div className="details-container">
      <div className="details-card fade-in">
        <h2>Staff Registration</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Store</label>
            <select
              name="store"
              value={formData.store}
              onChange={handleChange}
              required
            >
              <option value="">Select Store</option>
              {stores.map(store => (
                <option key={store._id} value={store._id}>
                  {store.name}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label>Username</label>
            <input
              name="username"
              type="text"
              value={formData.username}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input
              name="password"
              type="password"
              value={formData.password}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Phone Number</label>
            <input
              name="PhoneNo"
              type="text"
              value={formData.PhoneNo}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Full Name</label>
            <input
              name="name"
              type="text"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Email</label>
            <input
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <button type="submit">Register</button>
        </form>
      </div>
    </div>
  );
};

export default StaffRegistrationForm;
