
// import React, { useState } from "react";
// import "../Stylesheets/NewOrderAdmin.css";

// const NewOrderAdmin = ({ onClose, onAdd }) => {
//   const [formData, setFormData] = useState({
//     id: `#SO-000${Math.floor(Math.random() * 9000 + 1000)}`,
//     company: "",
//     status: "Confirmed",
//     total: "",
//     created: new Date().toLocaleDateString("en-US", {
//       month: "short",
//       day: "2-digit",
//       year: "numeric",
//     }),
//     updated: "Today",
//     category: "Electronics",
//   });

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData({ ...formData, [name]: value });
//   };

//   const handleSubmit = () => {
//     if (!formData.company || !formData.total) return;
//     onAdd(formData);
//   };

//   return (
//     <div className="modal-backdrop">
//       <div className="modal-content">
//         <div className="modal-header-full">
//           <div className="modal-header-texts">
//             <h2 className="modal-header-title">New Sales Order</h2>
//             <p className="modal-header-sub">Fill the details to create an order</p>
//           </div>
//         </div>

//         <input
//           name="company"
//           placeholder="Company Name"
//           onChange={handleChange}
//         />
//         <input
//           name="total"
//           placeholder="Total (e.g. 1,000.00 $)"
//           onChange={handleChange}
//         />
//         <select name="status" value={formData.status} onChange={handleChange}>
//           <option value="Confirmed">Confirmed</option>
//           <option value="Fulfilled">Fulfilled</option>
//           <option value="Partially Shipped">Partially Shipped</option>
//         </select>
//         <select
//           name="category"
//           value={formData.category}
//           onChange={handleChange}
//         >
//           <option value="Electronics">Electronics</option>
//           <option value="Clothing">Clothing</option>
//           <option value="Appliances">Appliances</option>
//           <option value="Furniture">Furniture</option>
//         </select>

//         <div className="modal-buttons">
//           <button onClick={handleSubmit} className="save">
//             Save
//           </button>
//           <button onClick={onClose} className="cancel">
//             Cancel
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default NewOrderAdmin;// src/pages/AdminOrdersWithModal.jsx
import React, { useState } from "react";
import SidePanel from "../Components/SidePanel";
import Header from "../Components/Header";
import NewOrderModal from "../Components/NewOrderAdmin";
import OrderDetailsModal from "../Components/OrderDetails";
import "../Stylesheets/NewOrderAdmin.css";

const NewOrderAdmin = () => {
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
          {/* Sales Report-style Header */}
          <div className="orders-header-bar">
            <div className="orders-header-left">
              <h2>Orders Overview</h2>
              <p className="sub-text">Track and manage all sales orders from customers.</p>
            </div>
            <div className="orders-header-actions">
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
              <button
                className="new-order-btn"
                onClick={() => setShowNewOrderModal(true)}
              >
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
      {showNewOrderModal && (
        <NewOrderModal
          onClose={() => setShowNewOrderModal(false)}
          onAdd={handleAddOrder}
        />
      )}
      {showDetailsModal && (
        <OrderDetailsModal
          order={activeOrder}
          onClose={() => setShowDetailsModal(false)}
        />
      )}
    </div>
  );
};

export default NewOrderAdmin;
