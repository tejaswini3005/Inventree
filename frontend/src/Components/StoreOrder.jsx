import React, { useEffect, useState } from "react";
import "../Stylesheets/StoreOrder.css";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { PlusCircle, Trash2, Edit3, CheckCircle } from "lucide-react";

const StoreOrder = () => {
  const [orders, setOrders] = useState([]);
  const navigate = useNavigate();

  const placeOrder = () => {
    navigate("/manager/placeorder");
  };

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/orders");
        setOrders(res.data);
      } catch (err) {
        console.error("Error fetching orders:", err);
      }
    };
    fetchOrders();
  }, []);

  const handleEdit = (order) => {
    navigate(`/manager/editorder/${order._id}`, { state: { order } });
  };

  const handleDelete = async (orderId) => {
    const confirmDelete = window.confirm("Are you sure you want to delete this order?");
    if (!confirmDelete) return;

    try {
      await axios.delete(`http://localhost:5000/api/orders/${orderId}`);
      setOrders(prev => prev.filter(o => o._id !== orderId));
      alert("🗑️ Order deleted successfully.");
    } catch (err) {
      console.error("❌ Error deleting order:", err);
      alert("Failed to delete order.");
    }
  };

  const handleDelivered = async (orderId) => {
    try {
      const res = await axios.patch(`http://localhost:5000/api/orders/${orderId}/deliver`);
      setOrders(prev =>
        prev.map(order =>
          order._id === orderId ? res.data.order : order
        )
      );
      alert("✅ Order marked as delivered.");
    } catch (err) {
      console.error("❌ Error marking as delivered:", err);
      alert("Failed to mark as delivered.");
    }
  };

  const renderOrderRows = (order) => {
    if (!Array.isArray(order.products)) return null;

    return order.products.map((prod, idx) => (
      <tr key={`${order._id}-${idx}`} className="fade-in-row">
        <td>{order._id.slice(-6).toUpperCase()}</td>
        <td>{new Date(order.orderPlacedAt).toLocaleString()}</td>
        <td>{prod.modelName?.modelName || '—'}</td>
        <td>{prod.quantity}</td>
        <td className={`status ${order.status.toLowerCase().replace(/\s/g, "")}`}>{order.status}</td>
        {idx === 0 ? (
          <td rowSpan={order.products.length} className="action-buttons">
            <button className="edit-btn" onClick={() => handleEdit(order)}>
              <Edit3 size={14} /> Edit
            </button>
            <button className="delete-btn" onClick={() => handleDelete(order._id)}>
              <Trash2 size={14} /> Delete
            </button>
            {(order.status === "Accepted" || order.status === "Out for Delivery") && (
              <button
                className="deliver-btn"
                onClick={() => handleDelivered(order._id)}
              >
                <CheckCircle size={14} /> Delivered
              </button>
            )}
          </td>
        ) : null}
      </tr>
    ));
  };

  return (
    <div className="store-order-container">
      <div className="orders-header">
        <h2>📦 Store Orders</h2>
        <button className="place-order-btn" onClick={placeOrder}>
          <PlusCircle size={16} /> Place Order
        </button>
      </div>

      {orders.length === 0 ? (
        <p className="no-orders">📭 No orders placed yet.</p>
      ) : (
        <div className="orders-table">
          <table>
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Placed On</th>
                <th>Model Name</th>
                <th>Quantity</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {orders.map(renderOrderRows)}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default StoreOrder;
