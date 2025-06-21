// src/Components/OrderDetailsModal.jsx
import React from "react";
import "../Stylesheets/OrderDetails.css";

const OrderDetails = ({ order, onClose }) => {
  if (!order) return null;

  return (
    <div className="modal-backdrop">
      <div className="modal-content">
        <h2>Order Details</h2>
        <p><strong>ID:</strong> {order.id}</p>
        <p><strong>Company:</strong> {order.company}</p>
        <p><strong>Status:</strong> {order.status}</p>
        <p><strong>Total:</strong> {order.total}</p>
        <p><strong>Created:</strong> {order.created}</p>
        <p><strong>Last Updated:</strong> {order.updated}</p>
        <p><strong>Category:</strong> {order.category || 'N/A'}</p>

        <div className="modal-buttons">
          <button onClick={onClose} className="close">Close</button>
        </div>
      </div>
    </div> 
  );
};
  
export default OrderDetails;
