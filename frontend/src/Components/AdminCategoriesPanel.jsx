import React, { useState } from 'react';
import '../Stylesheets/AdminCategoriesPanel.css';
import { useNavigate } from 'react-router-dom';

const mockCategories = ['All', 'Electronics', 'Clothing', 'Furniture', 'Appliances'];

const mockProducts = [
  {
    id: 1,
    name: 'Smartphone',
    category: 'Electronics',
    quantity: 120,
    color: 'Black',
    price: '$699',
    company: 'TechCorp',
    model: 'X200',
    productionDate: '2024-01-15',
  },
  {
    id: 2,
    name: 'T-shirt',
    category: 'Clothing',
    quantity: 300,
    color: 'White',
    price: '$25',
    company: 'FashionLine',
    model: 'FL-T100',
    productionDate: '2024-02-10',
  },
  {
    id: 3,
    name: 'Sofa',
    category: 'Furniture',
    quantity: 15,
    color: 'Gray',
    price: '$850',
    company: 'HomeMakers',
    model: 'ComfortXL',
    productionDate: '2023-11-05',
  },
  {
    id: 4,
    name: 'Washing Machine',
    category: 'Appliances',
    quantity: 40,
    color: 'Silver',
    price: '$499',
    company: 'WashPro',
    model: 'WP2024',
    productionDate: '2024-03-20',
  },
  {
    id: 5,
    name: 'Laptop',
    category: 'Electronics',
    quantity: 80,
    color: 'Silver',
    price: '$1099',
    company: 'TechCorp',
    model: 'L500',
    productionDate: '2024-04-08',
  },
];

const CategoriesPanel = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredProducts =
    selectedCategory === 'All'
      ? mockProducts
      : mockProducts.filter((product) => product.category === selectedCategory);

  const navigate = useNavigate();

  const addProduct = () => {
    navigate("/admin/add");
  };

  return (
    <div className="dashboard-content admin-categories-content">
      <div className="categories-header-bar">
        <div className="categories-header-left">
          <h2>Product Categories</h2>
          <p className="sub-text">Manage products and filter by categories</p>
        </div>
        <div className="categories-header-actions">
          <label htmlFor="category-select">Filter by:</label>
          <select
            id="category-select"
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
          >
            {mockCategories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
          <button className="add-product-btn" onClick={addProduct}>
            + Add Product
          </button>
        </div>
      </div>

      <div className="product-grid">
        {filteredProducts.map((product) => (
          <div className="product-card" key={product.id}>
            <h4>{product.name}</h4>
            <p><strong>Category:</strong> {product.category}</p>
            <p><strong>Quantity:</strong> {product.quantity}</p>
            <p><strong>Color:</strong> {product.color}</p>
            <p><strong>Price:</strong> {product.price}</p>
            <p><strong>Company:</strong> {product.company}</p>
            <p><strong>Model No.:</strong> {product.model}</p>
            <p><strong>Production Date:</strong> {product.productionDate}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CategoriesPanel;
