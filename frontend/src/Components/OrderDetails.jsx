// src/Components/OrderDetailsModal.jsx
import React from "react";
import "../Stylesheets/OrderDetails.css";

const OrderDetailsModal = ({ order, onClose }) => {
  if (!order) return null;

  const productNames = order.products?.map(
    (p) => p.modelName?.modelName || "Unnamed"
  ).join(", ");

  const categories = order.products?.map(
    (p) => p.modelName?.category || "N/A"
  ).join(", ");

  return (
    <div className="modal-backdrop">
      <div className="modal-content">
        <h2>Order Details</h2>
        <p><strong>ID:</strong> {order._id.slice(-6).toUpperCase()}</p>
        <p><strong>Products:</strong> {productNames || "N/A"}</p>
        <p><strong>Status:</strong> {order.status}</p>
        <p><strong>Total:</strong> ₹{order.cost}</p>  
        <p><strong>Created:</strong> {new Date(order.orderPlacedAt).toLocaleDateString()}</p>
        <p><strong>Last Updated:</strong> {new Date(order.updatedAt).toLocaleDateString()}</p>
        <p><strong>Deliver to: </strong> {(order.address)}</p>
        <p><strong>Category:</strong> {categories}</p>

        <div className="modal-buttons">
          <button onClick={onClose} className="close">Close</button>
        </div>
      </div>
    </div>
  );
};

export default OrderDetailsModal;
