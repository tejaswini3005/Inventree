import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import '../Stylesheets/StaffItems.css';
import StaffSidePanel from './StaffSidePanel';
import Header from './Header';
import axios from 'axios';
import { Eye, Filter, ShoppingCart } from 'lucide-react';

const StaffItems = () => {
  const navigate = useNavigate();
  const [items, setItems] = useState([]);
  const [categoryFilter, setCategoryFilter] = useState('');
  const [quantities, setQuantities] = useState({});

  useEffect(() => {
    const fetchItems = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/staff/products`, {
          withCredentials: true
        });
        setItems(res.data);
      } catch (err) {
        console.error('Error fetching items:', err);
        alert('Failed to fetch products');
      }
    };

    fetchItems();
  }, []);

  const handleSell = async (product) => {
    const modelId = product.modelDetails._id;
    const quantity = parseInt(quantities[modelId]) || 0;

    if (quantity <= 0) {
      return alert("Please enter a valid quantity");
    }

    try {
      await axios.post('http://localhost:5000/staff/product/sell', {
        storeId: product.storeId,
        modelId,
        quantity
      }, {
        withCredentials: true
      });

      alert("✅ Product marked as sold");
      window.location.reload();
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "Error marking as sold");
    }
  };

  const filteredItems = categoryFilter
    ? items.filter(item => item.modelDetails?.category === categoryFilter)
    : items;

  const categories = [...new Set(items.map(item => item.modelDetails?.category).filter(Boolean))];

  return (
    <div className="admin-dashboard">
      <StaffSidePanel active="Inventory" />
      <div className="main-section">
        <Header staff={true}/>
        <div className="staff-items-container fade-in">
          <h2><ShoppingCart size={22} /> Items Available</h2>

          <div className="filter-section">
            <label><Filter size={16} /> Filter by Category:</label>
            <select value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)}>
              <option value="">All</option>
              {categories.map((cat) => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>

          <div className="item-list">
            {filteredItems.length > 0 ? (
              filteredItems.map(product => {
                const model = product.modelDetails || {};
                const modelId = model._id;

                return (
                  <div
                    key={product._id}
                    className={`item-card ${product.status.replace(/\s+/g, '').toLowerCase()}`}
                  >
                    <p><strong>Name:</strong> {model.modelName || 'N/A'}</p>
                    <p><strong>Category:</strong> {model.category || 'N/A'}</p>
                    <p><strong>Cost Price:</strong> ₹{model.costPrice}</p>
                    <p><strong>Dimensions:</strong> {model.dimensions || 'N/A'}</p>
                    <p><strong>Quantity:</strong> {product.quantity}</p>
                    <p><strong>Sold:</strong> {product.quantitySold}</p>
                    <p><strong>Status:</strong> {product.status}</p>

                    <div className="sell-controls">
                      <input
                        type="number"
                        min="1"
                        placeholder="Qty sold"
                        value={quantities[modelId] || ''}
                        onChange={(e) => setQuantities({
                          ...quantities,
                          [modelId]: e.target.value
                        })}
                      />
                      <button onClick={() => handleSell(product)}>Mark as Sold</button>
                    </div>

                    <button
                      className="view-btn"
                      onClick={() => navigate('/staff/product-view', { state: { product } })}
                    >
                      <Eye size={16} style={{ marginRight: '6px' }} />
                      View Details
                    </button>
                  </div>
                );
              })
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
