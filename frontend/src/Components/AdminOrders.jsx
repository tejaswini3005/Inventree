

// import React, { useState, useEffect } from "react";
// import axios from "axios";
// import SidePanel from "../Components/SidePanel";
// import Header from "../Components/Header";
// import NewOrderModal from "../Components/NewOrderAdmin";
// import OrderDetailsModal from "../Components/OrderDetails";
// import "../Stylesheets/AdminOrders.css";


// const AdminOrders = () => {
//   const [orders, setOrders] = useState([]);
//   const [selectedOrders, setSelectedOrders] = useState([]);
//   const [filterCategory, setFilterCategory] = useState("");
//   const [showNewOrderModal, setShowNewOrderModal] = useState(false);
//   const [showDetailsModal, setShowDetailsModal] = useState(false);
//   const [activeOrder, setActiveOrder] = useState(null);

//   useEffect(() => {
//     const fetchOrders = async () => {
//       try {
//         const res = await axios.get("http://localhost:5000/api/orders");
//         setOrders(res.data);
//       } catch (err) {
//         console.error("Failed to fetch orders", err);
//       }
//     };
//     fetchOrders();
//   }, []);

//   const toggleSelect = (id) => {
//     setSelectedOrders((prev) =>
//       prev.includes(id) ? prev.filter((orderId) => orderId !== id) : [...prev, id]
//     );
//   };

//   const handleClose = () => setSelectedOrders([]);

//   const openDetails = (order) => {
//     if (!selectedOrders.includes(order._id)) {
//       setActiveOrder(order);
//       setShowDetailsModal(true);
//     }
//   };

//   const handleStatusChange = async (id, newStatus) => {
//     try {
//       const res = await axios.put(`http://localhost:5000/api/orders/${id}`, {
//         status: newStatus
//       });
//       setOrders((prev) =>
//         prev.map((order) => (order._id === id ? res.data : order))
//       );
//     } catch (err) {
//       console.error(`Failed to update status to ${newStatus}`, err);
//     }
//   };

//   const filteredOrders = filterCategory
//     ? orders.filter((order) =>
//         order.products.some((p) => p.modelName?.category === filterCategory)
//       )
//     : orders;

//   const allCategories = Array.from(
//     new Set(
//       orders
//         .flatMap((o) => o.products.map((p) => p.modelName?.category))
//         .filter(Boolean)
//     )
//   );

//   const getBadgeClass = (status) => {
//     switch (status) {
//       case "Accepted":
//         return "badge accepted";
//       case "Rejected":
//         return "badge rejected";
//       case "Partially Shipped":
//         return "badge partially";
//       case "Out for Delivery":
//         return "badge delivery";
//       case "Fulfilled":
//         return "badge fulfilled";
//       default:
//         return "badge pending";
//     }
//   };

//   return (
//     <div className="admin-dashboard">
//       <SidePanel active="Orders" />
//       <div className="main-section">
//         <Header />
//         <div className="dashboard-content admin-orders-content">
//           <div className="restock-header-bar">
//             <div className="restock-header-left">
//               <h2>Orders Overview</h2>
//               <p className="sub-text">
//                 Track and manage all sales orders from store managers.
//               </p>
//             </div>
//             <div className="restock-header-actions">
//               <select
//                 className="filter-dropdown"
//                 onChange={(e) => setFilterCategory(e.target.value)}
//                 value={filterCategory}
//               >
//                 <option value="">All Categories</option>
//                 {allCategories.map((cat) => (
//                   <option key={cat} value={cat}>
//                     {cat}
//                   </option>
//                 ))}
//               </select>
//             </div>
//           </div>

//           <table className="orders-table">
//             <thead>
//               <tr>
//                 <th></th>
//                 <th>Order ID</th>
//                 <th>Products</th>
//                 <th>Status</th>
//                 <th>Total</th>
//                 <th>Created</th>
//                 <th>Actions</th> {/* ✅ Added back */}
//               </tr>
//             </thead>
//             <tbody>
//               {filteredOrders.map((order) => (
//                 <tr
//                   key={order._id}
//                   className={selectedOrders.includes(order._id) ? "selected-row" : ""}
//                   onClick={() => openDetails(order)}
//                 >
//                   <td>
//                     <input
//                       type="checkbox"
//                       checked={selectedOrders.includes(order._id)}
//                       onChange={(e) => {
//                         e.stopPropagation();
//                         toggleSelect(order._id);
//                       }}
//                     />
//                   </td>
//                   <td>{order._id.slice(-6).toUpperCase()}</td>
//                   <td>
//                     {order.products && order.products.length > 0
//                       ? order.products
//                           .map((p) => p.modelName?.modelName || "Unnamed")
//                           .join(", ")
//                       : "No Products"}
//                   </td>
//                   <td>
//                     <span className={getBadgeClass(order.status)}>
//                       {order.status}
//                     </span>
//                   </td>
//                   <td>₹ {order.cost}</td>
//                   <td>{new Date(order.orderPlacedAt).toLocaleDateString()}</td>
//                   <td>
//                     {order.status === "Pending" && (
//                       <>
//                         <button
//                           className="accept-btn"
//                           onClick={(e) => {
//                             e.stopPropagation();
//                             handleStatusChange(order._id, "Accepted");
//                           }}
//                         >
//                           Accept
//                         </button>
//                         <button
//                           className="reject-btn"
//                           onClick={(e) => {
//                             e.stopPropagation();
//                             handleStatusChange(order._id, "Rejected");
//                           }}
//                         >
//                           Reject
//                         </button>
//                       </>
//                     )}
//                   </td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>

//           {selectedOrders.length > 0 && (
//             <div className="orders-footer-bar">
//               <span>{selectedOrders.length} items selected</span>
//               <div className="footer-actions">
//                 <button>Edit</button>
//                 <button className="danger" onClick={handleClose}>
//                   Close
//                 </button>
//               </div>
//             </div>
//           )}
//         </div>
//       </div>

//       {showNewOrderModal && (
//         <NewOrderModal
//           onClose={() => setShowNewOrderModal(false)}
//           onAdd={(order) => {
//             setOrders((prev) => [...prev, order]);
//             setShowNewOrderModal(false);
//           }}
//         />
//       )}

//       {showDetailsModal && (
//         <OrderDetailsModal
//           order={activeOrder}
//           onClose={() => setShowDetailsModal(false)}
//         />
//       )}
//     </div>
//   );
// };

// export default AdminOrders;


import React, { useState, useEffect } from "react";
import axios from "axios";
import SidePanel from "../Components/SidePanel";
import Header from "../Components/Header";
import NewOrderModal from "../Components/NewOrderAdmin";
import OrderDetailsModal from "../Components/OrderDetails";
import "../Stylesheets/AdminOrders.css";

const AdminOrders = () => {
  const [orders, setOrders] = useState([]);
  const [selectedOrders, setSelectedOrders] = useState([]);
  const [filterCategory, setFilterCategory] = useState("");
  const [showNewOrderModal, setShowNewOrderModal] = useState(false);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [activeOrder, setActiveOrder] = useState(null);

  // Fetch orders
  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/orders");
        setOrders(res.data);
      } catch (err) {
        console.error("Failed to fetch orders", err);
      }
    };
    fetchOrders();
  }, []);

  // Toggle selection
  const toggleSelect = (id) => {
    setSelectedOrders((prev) =>
      prev.includes(id) ? prev.filter((orderId) => orderId !== id) : [...prev, id]
    );
  };

  const handleClose = () => setSelectedOrders([]);

  const openDetails = (order) => {
    if (!selectedOrders.includes(order._id)) {
      setActiveOrder(order);
      setShowDetailsModal(true);
    }
  };

  // Update status
  const handleStatusChange = async (id, newStatus) => {
    try {
      const res = await axios.put(`http://localhost:5000/api/orders/${id}`, {
        status: newStatus,
      });
      setOrders((prev) =>
        prev.map((order) => (order._id === id ? res.data : order))
      );
    } catch (err) {
      console.error(`Failed to update status to ${newStatus}`, err);
    }
  };

  // Filtered orders
  const filteredOrders = filterCategory
    ? orders.filter((order) =>
        order.products.some((p) => p.modelName?.category === filterCategory)
      )
    : orders;

  // All categories for dropdown
  const allCategories = Array.from(
    new Set(
      orders
        .flatMap((o) => o.products.map((p) => p.modelName?.category))
        .filter(Boolean)
    )
  );

  // Badge styling based on status
  const getBadgeClass = (status) => {
    switch (status) {
      case "Accepted":
        return "badge accepted";
      case "Rejected":
        return "badge rejected";
      case "Partially Shipped":
        return "badge partially";
      case "Out for Delivery":
        return "badge delivery";
      case "Fulfilled":
        return "badge fulfilled";
      default:
        return "badge pending";
    }
  };

  return (
    <div className="admin-dashboard">
      <SidePanel active="Orders" />
      <div className="main-section">
        <Header />

        <div className="dashboard-content admin-orders-content">
          <div className="restock-header-bar">
            <div className="restock-header-left">
              <h2>Orders Overview</h2>
              <p className="sub-text">Track and manage all sales orders from store managers.</p>
            </div>
            <div className="restock-header-actions">
              <select
                className="filter-dropdown"
                onChange={(e) => setFilterCategory(e.target.value)}
                value={filterCategory}
              >
                <option value="">All Categories</option>
                {allCategories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <table className="orders-table">
            <thead>
              <tr>
                <th></th>
                <th>Order ID</th>
                <th>Model Names</th>
                <th>Status</th>
                <th>Total</th>
                <th>Created</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredOrders.map((order) => (
                <tr
                  key={order._id}
                  className={selectedOrders.includes(order._id) ? "selected-row" : ""}
                  onClick={() => openDetails(order)}
                >
                  <td>
                    <input
                      type="checkbox"
                      checked={selectedOrders.includes(order._id)}
                      onChange={(e) => {
                        e.stopPropagation();
                        toggleSelect(order._id);
                      }}
                    />
                  </td>
                  <td>{order._id.slice(-6).toUpperCase()}</td>
                  <td>
                    {order.products && order.products.length > 0
                      ? order.products.map((p) => p.modelName?.modelName || "Unnamed").join(", ")
                      : "No Products"}
                  </td>
                  <td>
                    <span className={getBadgeClass(order.status)}>{order.status}</span>
                  </td>
                  <td>₹ {order.cost}</td>
                  <td>{new Date(order.orderPlacedAt).toLocaleDateString()}</td>
                  <td>
                    {order.status === "Pending" && (
                      <>
                        <button
                          className="accept-btn"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleStatusChange(order._id, "Accepted");
                          }}
                        >
                          Accept
                        </button>
                        <button
                          className="reject-btn"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleStatusChange(order._id, "Rejected");
                          }}
                        >
                          Reject
                        </button>
                      </>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {selectedOrders.length > 0 && (
            <div className="orders-footer-bar">
              <span>{selectedOrders.length} items selected</span>
              <div className="footer-actions">
                <button>Edit</button>
                <button className="danger" onClick={handleClose}>
                  Close
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {showNewOrderModal && (
        <NewOrderModal
          onClose={() => setShowNewOrderModal(false)}
          onAdd={(order) => {
            setOrders((prev) => [...prev, order]);
            setShowNewOrderModal(false);
          }}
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

export default AdminOrders;
