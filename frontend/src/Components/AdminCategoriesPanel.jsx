import React, { useEffect, useState } from 'react';
import '../Stylesheets/AdminCategoriesPanel.css';
import { useNavigate } from 'react-router-dom';
import { Boxes, PlusCircle } from 'lucide-react';

const CategoriesPanel = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [productsByCategory, setProductsByCategory] = useState([]);
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();
useEffect(() => {
  const fetchCategoriesData = async () => {
    try {
      const response = await fetch('http://localhost:5000/admin/categories', {
        method: 'GET',
        credentials: 'include',
        headers: {
          "Content-Type": "application/json"
        },
      });

      if (response.status === 401) {
        alert("You need to login first");
        navigate("/");
      }

      if (!response.ok) {
        throw new Error('Failed to fetch');
      }

      const data = await response.json();
      setProductsByCategory(data.products);
    } catch (error) {
      console.error('Error fetching categories:', error);
    } finally {
      setLoading(false);
    }
  };

  fetchCategoriesData();
}, [navigate]);


  const allProducts = productsByCategory.flatMap((entry) => entry.products);

  const filteredProducts =
    selectedCategory === 'All'
      ? allProducts
      : productsByCategory.find((entry) => entry.category === selectedCategory)?.products || [];

  const categoryOptions = ['All', ...productsByCategory.map((entry) => entry.category)];

  const addProduct = () => {
    navigate("/admin/add");
  };

  return (
    <div className="dashboard-content admin-categories-content">
      <div className="categories-header-bar">
        <div className="categories-header-left">
          <h2>
            <Boxes size={22} style={{ marginRight: "6px", verticalAlign: 'middle' }} />
            Product Categories
          </h2>
          <p className="sub-text">Manage products and filter by categories</p>
        </div>
        <div className="categories-header-actions">
          <label htmlFor="category-select">Filter by:</label>
          <select
            id="category-select"
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
          >
            {categoryOptions.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
          <button className="add-product-btn" onClick={addProduct}>
            <PlusCircle size={16} style={{ marginRight: "6px" }} />
            Add Product
          </button>
        </div>
      </div>

      {loading ? (
        <p>Loading products...</p>
      ) : (
        <div className="product-grid">
          {filteredProducts.map((product, index) => (
            <div className="product-card" key={product._id || index}>
              <h4>{product.modelName}</h4>
              <p><strong>Category:</strong> {product.category}</p>
              <p><strong>Company:</strong> {product.companyName}</p>
              <p><strong>Model No.:</strong> {product.modelName}</p>
              <p><strong>Price:</strong> ₹{product.costPrice}</p>
              <p><strong>Quantity:</strong> {product.quantity}</p>
              <p><strong>Status:</strong> {product.stockStatus}</p>
              <p><strong>Production Date:</strong> {new Date(product.manufacturingDate).toLocaleDateString()}</p>
              <p><strong>Dimensions:</strong> {product.dimensions}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default CategoriesPanel;
