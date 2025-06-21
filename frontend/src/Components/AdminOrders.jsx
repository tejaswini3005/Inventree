// src/pages/AdminOrdersWithModal.jsx
import React, { useState } from "react";
import SidePanel from "../Components/SidePanel";
import Header from "../Components/Header";
import NewOrderModal from "../Components/NewOrderAdmin";
import OrderDetailsModal from "../Components/OrderDetails";
import "../Stylesheets/AdminOrders.css";

const AdminOrders = () => {
  const [orders, setOrders] = useState([
    {
      id: "#SO-00001",
      company: "Gaspar Antunes",
      status: "Fulfilled",
      total: "2,674.56 $",
      created: "May 10, 2019",
      updated: "Today",
      category: "Electronics",
    },
    {
      id: "#SO-00002",
      company: "Trienke van Aartsen",
      status: "Confirmed",
      total: "1,478.48 $",
      created: "May 12, 2019",
      updated: "Yesterday",
      category: "Clothing",
    },
    {
      id: "#SO-00003",
      company: "Trashee Hubbard",
      status: "Partially Shipped",
      total: "245.12 $",
      created: "May 14, 2019",
      updated: "Jun 12, 2019",
      category: "Appliances",
    },
  ]);

  const [selectedOrders, setSelectedOrders] = useState([]);
  const [filterCategory, setFilterCategory] = useState("");
  const [showNewOrderModal, setShowNewOrderModal] = useState(false);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [activeOrder, setActiveOrder] = useState(null);

  const toggleSelect = (id) => {
    setSelectedOrders((prev) =>
      prev.includes(id)
        ? prev.filter((orderId) => orderId !== id)
        : [...prev, id]
    );
  };

  const handleAddOrder = (newOrder) => {
    setOrders([...orders, newOrder]);
    setShowNewOrderModal(false);
  };

  const openDetails = (order) => {
    if (!selectedOrders.includes(order.id)) {
      setActiveOrder(order);
      setShowDetailsModal(true);
    }
  };

  const filteredOrders = filterCategory
    ? orders.filter((o) => o.category === filterCategory)
    : orders;

  return (
    <div className="admin-dashboard">
      <SidePanel active="Orders" />
      <div className="main-section">
        <Header />
        <div className="dashboard-content admin-orders-content">
         <div className="restock-header-bar">
  <div className="restock-header-left">
    <h2>Orders Overview</h2>
    <p className="sub-text">Track and manage all sales orders from customers.</p>
  </div>
  <div className="restock-header-actions">
    <select
      className="filter-dropdown"
      onChange={(e) => setFilterCategory(e.target.value)}
      value={filterCategory}
    >
      <option value="">All Categories</option>
      <option value="Electronics">Electronics</option>
      <option value="Clothing">Clothing</option>
      <option value="Appliances">Appliances</option>
      <option value="Furniture">Furniture</option>
    </select>
    <button className="add-restock-btn" onClick={() => setShowNewOrderModal(true)}>
      + New Sales Order
    </button>
  </div>
</div>


          <table className="orders-table">
            <thead>
              <tr>
                <th></th>
                <th>Order #</th>
                <th>Company name</th>
                <th>Status</th>
                <th>Total</th>
                <th>Created</th>
                <th>Last updated</th>
              </tr>
            </thead>
            <tbody>
              {filteredOrders.map((order) => (
                <tr
                  key={order.id}
                  className={selectedOrders.includes(order.id) ? "selected-row" : ""}
                  onClick={() => openDetails(order)}
                >
                  <td>
                    <input
                      type="checkbox"
                      checked={selectedOrders.includes(order.id)}
                      onChange={(e) => {
                        e.stopPropagation();
                        toggleSelect(order.id);
                      }}
                    />
                  </td>
                  <td>{order.id}</td>
                  <td>{order.company}</td>
                  <td>
                    <span
                      className={`badge ${order.status
                        .toLowerCase()
                        .replace(/\s+/g, '-')}`}
                    >
                      {order.status}
                    </span>
                  </td>
                  <td>{order.total}</td>
                  <td>{order.created}</td>
                  <td>{order.updated}</td>
                </tr>
              ))}
            </tbody>
          </table>

          {selectedOrders.length > 0 && (
            <div className="orders-footer-bar">
              <span>{selectedOrders.length} items selected</span>
              <div className="footer-actions">
                <button>Edit</button>
                <button className="danger">Delete</button>
              </div>
            </div>
          )}
        </div>
      </div>
      {showNewOrderModal && <NewOrderModal onClose={() => setShowNewOrderModal(false)} onAdd={handleAddOrder} />}
      {showDetailsModal && <OrderDetailsModal order={activeOrder} onClose={() => setShowDetailsModal(false)} />}
    </div>
  );
};

export default AdminOrders;