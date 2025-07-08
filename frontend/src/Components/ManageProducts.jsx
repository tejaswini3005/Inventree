import React, { useState, useEffect } from 'react';
import axios from 'axios';
import '../Stylesheets/ManageProducts.css';
import { useNavigate } from 'react-router-dom';
import { ShoppingCart, Tag, Search, BadgeCheck } from 'lucide-react';

const ManageProducts = () => {
  const [products, setProducts] = useState([]);
  const [category, setCategory] = useState('');
  const [search, setSearch] = useState('');
  const [quantities, setQuantities] = useState({});
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await axios.get('http://localhost:5000/storemanager/products', {
          withCredentials: true,
        });
        setProducts(res.data.products);
      } catch (err) {
        console.error('Error fetching products:', err);
        if (err.response?.status === 401) {
          alert('Session expired. Please login again.');
          navigate('/');
        }
      }
    };

    fetchProducts();
  }, [navigate]);

  const handleQuantityChange = (id, value) => {
    setQuantities({ ...quantities, [id]: value });
  };

  const handleSold = async (product) => {
    const qty = parseInt(quantities[product._id], 10);
    if (!qty || qty <= 0) {
      alert('Please enter a valid quantity.');
      return;
    }

    try {
      const res = await axios.post(
        `http://localhost:5000/storemanager/sold-products/${product._id}`,
        { quantitySold: qty },
        { withCredentials: true }
      );
      alert(res.data.message);
      setQuantities({ ...quantities, [product._id]: '' });

      const updated = await axios.get('http://localhost:5000/storemanager/products', {
        withCredentials: true,
      });
      setProducts(updated.data.products);
    } catch (err) {
      console.error('Error updating sold quantity:', err);
      alert(err.response?.data?.message || 'Error updating sold quantity.');
    }
  };

  const filteredProducts = products.filter(
    (p) =>
      (category === '' || p.category === category) &&
      p.modelName.toLowerCase().includes(search.toLowerCase())
  );

  const uniqueCategories = [...new Set(products.map((p) => p.category))];

  return (
    <div className="manage-products-container">
      <div className="products-header">
        <h2><ShoppingCart size={22} /> Manage Store Products</h2>
        <div className="filters">
          <div className="filter-group">
            <Tag size={16} />
            <select onChange={(e) => setCategory(e.target.value)} value={category}>
              <option value="">All Categories</option>
              {uniqueCategories.map((cat) => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>
          <div className="filter-group">
            <Search size={16} />
            <input
              type="text"
              placeholder="Search product..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>
      </div>

      <div className="product-list">
        {filteredProducts.length > 0 ? (
          filteredProducts.map((product) => (
            <div key={product._id} className="product-card fade-slide">
              <div className="product-info">
                <h4>{product.modelName}</h4>
                <p><strong>Company:</strong> {product.companyName}</p>
                <p><strong>Price:</strong> ₹{product.costPrice}</p>
                <p><strong>Color:</strong> {product.color}</p>
                <p><strong>Manufactured:</strong> {new Date(product.manufacturingDate).toLocaleDateString()}</p>
                <p><strong>Available Quantity:</strong> {product.quantity}</p>
                <p><strong>Status:</strong> {product.status}</p>
              </div>
              <div className="product-actions">
                <input
                  type="number"
                  min="1"
                  placeholder="Qty"
                  value={quantities[product._id] || ''}
                  onChange={(e) => handleQuantityChange(product._id, e.target.value)}
                />
                <button onClick={() => handleSold(product)}>
                  <BadgeCheck size={16} style={{ marginRight: '6px' }} />
                  Mark Sold
                </button>
              </div>
            </div>
          ))
        ) : (
          <p className="no-results">No products found.</p>
        )}
      </div>
    </div>
  );
};

export default ManageProducts;
