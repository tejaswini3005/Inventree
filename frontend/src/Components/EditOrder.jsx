import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';
import '../Stylesheets/PlaceOrder.css';

const EditOrder = () => {
  const { state } = useLocation(); // contains the selected order object
  const { orderId } = useParams(); // from the URL
  const navigate = useNavigate();

  const [orderData, setOrderData] = useState(state?.order || null);
  const [productsByCategory, setProductsByCategory] = useState({});
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/products');
        setProductsByCategory(res.data);
      } catch (err) {
        console.error('Error fetching products:', err);
      }
    };
    fetchProducts();
  }, []);

  useEffect(() => {
    if (orderData) {
      const transformed = orderData.products.map((prod) => {
        const found = Object.entries(productsByCategory).flatMap(([cat, products]) =>
          products.find(p => p._id === prod.modelName._id || p._id === prod.modelName)
            ? [{ category: cat, modelName: prod.modelName._id || prod.modelName, quantity: prod.quantity }]
            : []
        );
        return found[0] || { category: '', modelName: '', quantity: prod.quantity };
      });
      setOrders(transformed);
    }
  }, [orderData, productsByCategory]);

  const handleChange = (index, field, value) => {
    const updated = [...orders];
    updated[index][field] = value;
    if (field === 'category') updated[index]['modelName'] = '';
    setOrders(updated);
  };

  const addProductRow = () => {
    setOrders([...orders, { category: '', modelName: '', quantity: '' }]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      let totalCost = 0;
      const transformedProducts = orders.map(order => {
        const product = productsByCategory[order.category]?.find(p => p._id === order.modelName);
        totalCost += (product?.costPrice || 0) * parseInt(order.quantity);
        return {
          modelName: order.modelName,
          quantity: order.quantity,
          expectedDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
          receivedOn: null,
        };
      });

      await axios.put(`http://localhost:5000/api/orders/${orderId}`, {
        products: transformedProducts,
        cost: totalCost,
      });

      alert('✅ Order updated successfully!');
      navigate('/manager/orders');
    } catch (err) {
      console.error('❌ Error updating order:', err);
      alert('Failed to update order. Try again.');
    }
  };

  const categories = Object.keys(productsByCategory);

  return (
    <div className="place-order-container">
      <h2 className="form-title">Edit Order</h2>
      <form className="place-order-form" onSubmit={handleSubmit}>
        {orders.map((order, index) => (
          <div className="order-row" key={index}>
            <select
              value={order.category}
              onChange={(e) => handleChange(index, 'category', e.target.value)}
              required
            >
              <option value="">Category</option>
              {categories.map((cat) => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>

            <select
              value={order.modelName}
              onChange={(e) => handleChange(index, 'modelName', e.target.value)}
              required
              disabled={!order.category}
            >
              <option value="">Model Name</option>
              {order.category &&
                productsByCategory[order.category]?.map((product) => (
                  <option key={product._id} value={product._id}>
                    {product.modelName}
                  </option>
                ))}
            </select>

            <input
              type="number"
              placeholder="Qty"
              min="1"
              value={order.quantity}
              onChange={(e) => handleChange(index, 'quantity', e.target.value)}
              required
            />
          </div>
        ))}

        <div className="btn-group">
          <button type="button" className="add-product-btn" onClick={addProductRow}>
            + Add Product
          </button>
          <button type="submit" className="submit-btn">Update Order</button>
        </div>
      </form>
    </div>
  );
};

export default EditOrder;
