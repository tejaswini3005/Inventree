import React from 'react';
import { useLocation } from 'react-router-dom';
import StaffSidePanel from './StaffSidePanel';
import Header from './Header';
import '../Stylesheets/ProductView.css';
import {
  PackageCheck,
  Boxes,
  BadgeDollarSign,
  Ruler,
  Info,
  Warehouse,
  ClipboardCheck,
  AlertTriangle,
  PackageX
} from 'lucide-react';

const ProductView = () => {
  const location = useLocation();
  const product = location.state?.product;

  if (!product) {
    return (
      <div className="admin-dashboard">
        <StaffSidePanel active="Product View" />
        <div className="main-section">
          <Header staff={true} />
          <div className="product-view-container fade-in">
            <h2>Product Details</h2>
            <p className="no-product-msg">❗ No product selected. Please go back and select a product.</p>
          </div>
        </div>
      </div>
    );
  }

  const model = product.modelDetails || {};

  const statusIcon =
    product.status === 'Available' ? <PackageCheck size={16} color="#27ae60" /> :
    product.status === 'Low Stock' ? <AlertTriangle size={16} color="#f39c12" /> :
    <PackageX size={16} color="#e74c3c" />;

  return (
    <div className="admin-dashboard">
      <StaffSidePanel active="Product View" />
      <div className="main-section">
        <Header staff={true} />
        <div className="product-view-container fade-in">
          <h2>Product Details</h2>
          <div className={`product-card ${product.status.replace(/\s+/g, '').toLowerCase()}`}>
            <ul>
              <li><ClipboardCheck size={16} /> <strong>Product ID:</strong> {product._id}</li>
              <li><Boxes size={16} /> <strong>Name:</strong> {model.modelName || 'N/A'}</li>
              <li><Info size={16} /> <strong>Category:</strong> {model.category || 'N/A'}</li>
              <li><PackageCheck size={16} /> <strong>Quantity:</strong> {product.quantity}</li>
              <li><BadgeDollarSign size={16} /> <strong>Sold:</strong> {product.quantitySold}</li>
              <li>{statusIcon} <strong>Status:</strong> {product.status}</li>
              <li><Info size={16} /> <strong>Description:</strong> {model.description || 'N/A'}</li>
              <li><Ruler size={16} /> <strong>Dimensions:</strong> {model.dimensions || 'N/A'}</li>
              <li><BadgeDollarSign size={16} /> <strong>Cost Price:</strong> ₹{model.costPrice}</li>
              <li><ClipboardCheck size={16} /> <strong>Warranty:</strong> {model.warranty || 'N/A'}</li>
              <li><Warehouse size={16} /> <strong>Store ID:</strong> {product.storeId}</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductView;
