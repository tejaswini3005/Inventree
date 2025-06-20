import React, { useState } from 'react';
import '../Stylesheets/AddStoreForm.css';

const AddStoreForm = () => {
  const [formData, setFormData] = useState({
    storeId: '',
    address: '',
    password: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Store Submitted:", formData);
    // Submit logic here (API call etc.)
    // Reset form if needed:
    setFormData({ storeId: '', address: '', password: '' });
  };

  return (
    <div className="add-store-form-container">
      <h2>Add New Store</h2>
      <form onSubmit={handleSubmit} className="add-store-form">
        <div className="form-group">
          <label htmlFor="storeId">Store ID</label>
          <input
            type="text"
            id="storeId"
            name="storeId"
            value={formData.storeId}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="address">Store Address</label>
          <input
            type="text"
            id="address"
            name="address"
            value={formData.address}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="password">Store Password</label>
          <input
            type="password"
            id="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            required
          />
        </div>

        <button type="submit" className="submit-btn">Add Store</button>
      </form>
    </div>
  );
};

export default AddStoreForm;
