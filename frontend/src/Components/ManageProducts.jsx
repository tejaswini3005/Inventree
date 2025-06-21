import React, { useState } from 'react';
import '../Stylesheets/ManageProducts.css';

const mockProducts = [
  {
    id: 1,
    name: 'Bluetooth Speaker',
    category: 'Electronics',
    price: 49.99,
    color: 'Black',
    manufactureDate: '2024-04-10',
  },
  {
    id: 2,
    name: 'Wireless Mouse',
    category: 'Electronics',
    price: 25.0,
    color: 'White',
    manufactureDate: '2024-02-15',
  },
  {
    id: 3,
    name: 'Water Bottle',
    category: 'Home',
    price: 15.5,
    color: 'Blue',
    manufactureDate: '2023-12-01',
  },
];

const ManageProducts = () => {
  const [category, setCategory] = useState('');
  const [search, setSearch] = useState('');
  const [quantities, setQuantities] = useState({});

  const handleQuantityChange = (id, value) => {
    setQuantities({ ...quantities, [id]: value });
  };

  const handleSold = (product) => {
    const qty = quantities[product.id] || 0;
    alert(`Sold ${qty} units of ${product.name}`);
    setQuantities({ ...quantities, [product.id]: '' });
  };

  const filteredProducts = mockProducts.filter(
    (p) =>
      (category === '' || p.category === category) &&
      p.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="manage-products-container">
      <div className="products-header">
        <h2>Manage Store Products</h2>
        <div className="filters">
          <select onChange={(e) => setCategory(e.target.value)} value={category}>
            <option value="">All Categories</option>
            <option value="Electronics">Electronics</option>
            <option value="Home">Home</option>
          </select>
          <input
            type="text"
            placeholder="Search product..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      <div className="product-list">
        {filteredProducts.map((product) => (
          <div key={product.id} className="product-card">
            <div className="product-info">
              <h4>{product.name}</h4>
              <p>Price: ${product.price}</p>
              <p>Color: {product.color}</p>
              <p>Manufactured: {product.manufactureDate}</p>
            </div>
            <div className="product-actions">
              <input
                type="number"
                min="1"
                placeholder="Qty"
                value={quantities[product.id] || ''}
                onChange={(e) => handleQuantityChange(product.id, e.target.value)}
              />
              <button onClick={() => handleSold(product)}>Sold</button>
            </div>
          </div>
        ))}

        {filteredProducts.length === 0 && <p className="no-results">No products found.</p>}
      </div>
    </div>
  );
};

export default ManageProducts;
