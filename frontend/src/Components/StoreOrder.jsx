import React from "react";
import "../Stylesheets/StoreOrder.css";
import { useNavigate } from "react-router-dom";

const dummyOrders = [
  {
    id: "ORD001",
    date: "2025-06-19",
    product: "Wireless Mouse",
    quantity: 10,
    status: "Delivered",
  },
  {
    id: "ORD002",
    date: "2025-06-18",
    product: "Keyboard",
    quantity: 5,
    status: "Pending",
  },
  {
    id: "ORD003",
    date: "2025-06-17",
    product: "Laptop Stand",
    quantity: 8,
    status: "Shipped",
  },
];

const StoreOrder = () => {

  const navigate = useNavigate();

  const placeOrder = () => {
    navigate("/manager/placeorder");
  }

  return (
    <div className="store-order-container">
      <div className="orders-header">
        <h2>Store Orders</h2>
        <button className="place-order-btn" onClick={placeOrder}>Place Order</button>
      </div>

      <div className="orders-table">
        <table>
          <thead>
            <tr>
              <th>Order ID</th>
              <th>Date</th>
              <th>Product</th>
              <th>Quantity</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {dummyOrders.map((order) => (
              <tr key={order.id}>
                <td>{order.id}</td>
                <td>{order.date}</td>
                <td>{order.product}</td>
                <td>{order.quantity}</td>
                <td className={`status ${order.status.toLowerCase()}`}>{order.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default StoreOrder;
