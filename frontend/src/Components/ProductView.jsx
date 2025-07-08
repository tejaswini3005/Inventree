// ProductView.js
import React from 'react';
import { useLocation } from 'react-router-dom';
import StaffSidePanel from './StaffSidePanel';
import Header from './Header';
import '../Stylesheets/ProductView.css';

const ProductView = () => {
  const location = useLocation();
  const product = location.state?.product;

  if (!product) {
    return (
      <div className="admin-dashboard">
        <StaffSidePanel active="Product View" />
        <div className="main-section">
          <Header staff={true}/>
          <div className="product-view-container fade-in">
            <h2>Product Details</h2>
            <p>No product selected. Please go back and select a product.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="admin-dashboard">
      <StaffSidePanel active="Product View" />
      <div className="main-section">
        <Header staff={true}/>
        <div className="product-view-container fade-in">
          <h2>Product Details</h2>
          <div className={`product-card ${product.status.replace(/\s+/g, '').toLowerCase()}`}>
            <p><strong>ID:</strong> {product.id}</p>
            <p><strong>Name:</strong> {product.name}</p>
            <p><strong>Category:</strong> {product.category}</p>
            <p><strong>Quantity:</strong> {product.quantity}</p>
            <p><strong>Status:</strong> {product.status}</p>
            <p><strong>Description:</strong> {product.description}</p>
            <p><strong>Supplier:</strong> {product.supplier}</p>
            <p><strong>Warranty:</strong> {product.warranty}</p>
            <p><strong>Location:</strong> {product.location}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductView;