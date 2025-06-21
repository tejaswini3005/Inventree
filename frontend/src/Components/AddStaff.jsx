import React, { useState } from 'react';
import '../Stylesheets/AddStaff.css';

const AddStaff = () => {
  const [formData, setFormData] = useState({
    name: '',
    id: '',
    password: '',
    phone: '',
  });

  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.id.trim()) newErrors.id = 'Staff ID is required';
    if (!formData.password || formData.password.length < 6)
      newErrors.password = 'Password must be at least 6 characters';
    if (!/^\+?[0-9]{10,15}$/.test(formData.phone))
      newErrors.phone = 'Valid phone number required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: '' });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      console.log('Form submitted:', formData);
      alert('Staff added successfully!');
      setFormData({ name: '', id: '', password: '', phone: '' });
    }
  };

  return (
    <div className="add-staff-container">
      <h2 className="form-title">Add New Staff</h2>
      <form className="add-staff-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Name:</label>
          <input name="name" value={formData.name} onChange={handleChange} />
          {errors.name && <span className="error-text">{errors.name}</span>}
        </div>

        <div className="form-group">
          <label>Staff ID:</label>
          <input name="id" value={formData.id} onChange={handleChange} />
          {errors.id && <span className="error-text">{errors.id}</span>}
        </div>

        <div className="form-group">
          <label>Password:</label>
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
          />
          {errors.password && (
            <span className="error-text">{errors.password}</span>
          )}
        </div>

        <div className="form-group">
          <label>Phone No.:</label>
          <input name="phone" value={formData.phone} onChange={handleChange} />
          {errors.phone && (
            <span className="error-text">{errors.phone}</span>
          )}
        </div>

        <button type="submit" className="submit-btn">
          Add Staff
        </button>
      </form>
    </div>
  );
};

export default AddStaff;
