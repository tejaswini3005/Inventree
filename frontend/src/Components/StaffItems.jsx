import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../Stylesheets/StaffItems.css';
import StaffSidePanel from './StaffSidePanel';
import Header from './Header';

const StaffItems = () => {
  const navigate = useNavigate();
  const [categoryFilter, setCategoryFilter] = useState('');

  const items = [
    {
      id: 'I001',
      name: 'Logitech Mouse',
      category: 'Electronics',
      quantity: 34,
      status: 'Available',
      description: 'Wireless ergonomic mouse',
      supplier: 'Logitech India Pvt. Ltd.',
      warranty: '1 Year',
      location: 'Shelf A1'
    },
    {
      id: 'I002',
      name: 'HP Keyboard',
      category: 'Electronics',
      quantity: 12,
      status: 'Low Stock',
      description: 'Wired full-size keyboard',
      supplier: 'HP Distributors',
      warranty: '6 Months',
      location: 'Shelf A2'
    },
    {
      id: 'I003',
      name: 'A4 Sheets (500)',
      category: 'Stationery',
      quantity: 50,
      status: 'Available',
      description: 'Ream of A4 size printing paper',
      supplier: 'PaperMart',
      warranty: 'N/A',
      location: 'Rack B1'
    },
    {
      id: 'I004',
      name: 'USB Cable',
      category: 'Accessories',
      quantity: 0,
      status: 'Out of Stock',
      description: 'Type-C to USB 3.0 cable',
      supplier: 'Cable House',
      warranty: '3 Months',
      location: 'Rack C2'
    },
    {
      id: 'I005',
      name: 'Dell Monitor',
      category: 'Electronics',
      quantity: 5,
      status: 'Low Stock',
      description: '24-inch Full HD LED monitor',
      supplier: 'Dell India Ltd.',
      warranty: '3 Years',
      location: 'Shelf A3'
    },
    {
      id: 'I006',
      name: 'Stapler',
      category: 'Stationery',
      quantity: 0,
      status: 'Out of Stock',
      description: 'Heavy-duty office stapler',
      supplier: 'OfficeSupply Co.',
      warranty: '1 Year',
      location: 'Rack B2'
    }
  ];

  const filteredItems = categoryFilter
    ? items.filter((item) => item.category === categoryFilter)
    : items;

  const categories = [...new Set(items.map(item => item.category))];

  const handleView = (product) => {
    navigate('/staff/product-view', { state: { product } });
  };

  return (
    <div className="admin-dashboard">
      <StaffSidePanel active="Inventory" />
      <div className="main-section">
        <Header />
        <div className="staff-items-container fade-in">
          <h2>Items Available</h2>
          <div className="filter-section">
            <label>Filter by Category:</label>
            <select value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)}>
              <option value="">All</option>
              {categories.map((cat) => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>
          <div className="item-list">
            {filteredItems.length > 0 ? (
              filteredItems.map(item => (
                <div key={item.id} className={`item-card ${item.status.replace(/\s+/g, '').toLowerCase()}`}>
                  <p><strong>ID:</strong> {item.id}</p>
                  <p><strong>Name:</strong> {item.name}</p>
                  <p><strong>Category:</strong> {item.category}</p>
                  <p><strong>Quantity:</strong> {item.quantity}</p>
                  <p><strong>Status:</strong> {item.status}</p>
                  <button className="view-btn" onClick={() => handleView(item)}>View Details</button>
                </div>
              ))
            ) : (
              <div className="no-results">No items found for selected category.</div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default StaffItems;
