import React, { useState } from 'react';
import '../Stylesheets/PlaceOrder.css';

const categories = [
  'Electronics',
  'Furniture',
  'Clothing',
  'Books',
  'Groceries',
  'Toys',
];

const PlaceOrder = () => {
  const [orders, setOrders] = useState([
    { category: '', productName: '', color: '', quantity: '' }
  ]);

  const handleChange = (index, field, value) => {
    const updated = [...orders];
    updated[index][field] = value;
    setOrders(updated);
  };

  const addProductRow = () => {
    setOrders([...orders, { category: '', productName: '', color: '', quantity: '' }]);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Order placed:', orders);
    // API call here
  };

  return (
    <div className="place-order-container">
      <h2 className="form-title">Place Order</h2>
      <form className="place-order-form" onSubmit={handleSubmit}>
        {orders.map((order, index) => (
          <div key={index} className="product-block">
            <div className="product-row">
              <div className="form-group">
                <label>Category</label>
                <select
                  value={order.category}
                  onChange={(e) => handleChange(index, 'category', e.target.value)}
                  required
                >
                  <option value="">Select category</option>
                  {categories.map((cat, idx) => (
                    <option key={idx} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <label>Product Name</label>
                <input
                  type="text"
                  value={order.productName}
                  onChange={(e) => handleChange(index, 'productName', e.target.value)}
                  required
                />
              </div>
              <div className="form-group">
                <label>Color</label>
                <input
                  type="text"
                  value={order.color}
                  onChange={(e) => handleChange(index, 'color', e.target.value)}
                />
              </div>
              <div className="form-group">
                <label>Quantity</label>
                <input
                  type="number"
                  min="1"
                  value={order.quantity}
                  onChange={(e) => handleChange(index, 'quantity', e.target.value)}
                  required
                />
              </div>
            </div>
            <hr className="divider" />
          </div>
        ))}

        <button type="button" className="add-product-btn" onClick={addProductRow}>
          + Add Another Product
        </button>

        <button type="submit" className="submit-btn">Submit Order</button>
      </form>
    </div>
  );
};

export default PlaceOrder;
