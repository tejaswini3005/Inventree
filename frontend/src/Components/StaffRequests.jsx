// import React, { useState, useEffect } from "react";
// import axios from "axios";
// import StaffSidePanel from "../Components/StaffSidePanel";
// import Header from "../Components/Header";
// import "../Stylesheets/ReturnRequests.css";
// import { Boxes, Loader2 } from "lucide-react";

// const StaffRequests = () => {
//   const [formData, setFormData] = useState({
//     category: '',
//     modelId: '',
//     quantity: '',
//     reason: '',
//     date: ''
//   });

//   const [staffInventory, setStaffInventory] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [myReturns, setMyReturns] = useState([]);

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData(prev => ({
//       ...prev,
//       [name]: value,
//       ...(name === 'category' ? { modelId: '' } : {})
//     }));
//   };

//   useEffect(() => {
//     const fetchStaffInventory = async () => {
//       try {
//         const res = await axios.get("http://localhost:5000/staff/products", {
//           withCredentials: true
//         });
//         setStaffInventory(res.data);
//         setLoading(false);
//       } catch (err) {
//         console.error("❌ Failed to fetch staff inventory", err);
//         alert("Error fetching your inventory");
//       }
//     };

//     const fetchMyReturns = async () => {
//       try {
//         const res = await axios.get("http://localhost:5000/api/returns/my-returns/staff", {
//           withCredentials: true
//         });
//         setMyReturns(res.data);
//       } catch (err) {
//         console.error("❌ Error fetching your returns:", err);
//       }
//     };

//     fetchStaffInventory();
//     fetchMyReturns();
//   }, []);

//   const groupedByCategory = staffInventory.reduce((acc, item) => {
//     const cat = item.modelDetails?.category;
//     if (!cat) return acc;
//     acc[cat] = acc[cat] || [];
//     acc[cat].push(item);
//     return acc;
//   }, {});

//   const categories = Object.keys(groupedByCategory);

//   const handleSubmit = async () => {
//     const { category, modelId, reason, quantity, date } = formData;
//     if (!category || !modelId || !reason || !quantity || !date) {
//       return alert("⚠️ Please fill all fields.");
//     }

//     const selected = groupedByCategory[category]?.find(p => p.modelDetails._id === modelId);
//     if (!selected) return alert("Product not found.");

//     try {
//       await axios.post("http://localhost:5000/api/returns/create/staff", {
//         item: selected.modelDetails.modelName,
//         reason,
//         quantity,
//         date,
//         category,
//       }, { withCredentials: true });

//       alert("✅ Return request submitted");
//       setFormData({ category: '', modelId: '', quantity: '', reason: '', date: '' });

//       const res = await axios.get("http://localhost:5000/api/returns/my-returns/staff", {
//         withCredentials: true
//       });
//       setMyReturns(res.data);
//     } catch (err) {
//       console.error("❌ Submit error:", err);
//       alert("Failed to submit return");
//     }
//   };

//   return (
//     <div className="admin-dashboard">
//       <StaffSidePanel active="Requests" />
//       <div className="main-section">
//         <Header staff={true} />
//         <div className="return-requests-container fade-in">
//           <h2><Boxes size={24} /> Return Item Request</h2>

//           {loading ? (
//             <div className="loading">
//               <Loader2 className="spin" /> Loading your products...
//             </div>
//           ) : (
//             <>
//               <div className="return-request-form">
//                 <select name="category" value={formData.category} onChange={handleChange}>
//                   <option value="">Select Category</option>
//                   {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
//                 </select>

//                 <select name="modelId" value={formData.modelId} onChange={handleChange}>
//                   <option value="">Select Product</option>
//                   {groupedByCategory[formData.category]?.map(p => (
//                     <option key={p.modelDetails._id} value={p.modelDetails._id}>
//                       {p.modelDetails.modelName} (Qty: {p.quantity})
//                     </option>
//                   ))}
//                 </select>

//                 <input
//                   type="number"
//                   name="quantity"
//                   placeholder="Quantity"
//                   value={formData.quantity}
//                   onChange={handleChange}
//                   min="1"
//                 />
//                 <input
//                   type="text"
//                   name="reason"
//                   placeholder="Reason"
//                   value={formData.reason}
//                   onChange={handleChange}
//                 />
//                 <input
//                   type="date"
//                   name="date"
//                   value={formData.date}
//                   onChange={handleChange}
//                 />
//                 <button onClick={handleSubmit}>Submit</button>
//               </div>
//               {myReturns.length > 0 && (
//                 <div className="my-returns-section">
//                   <h3>Your Return Requests</h3>
//                   <table className="returns-table">
//                     <thead>
//                       <tr>
//                         <th>ID</th>
//                         <th>Item</th>
//                         <th>Reason</th>
//                         <th>Qty</th>
//                         <th>Status</th>
//                         <th>Date</th>
//                       </tr>
//                     </thead>
//                     <tbody>
//                       {myReturns.map((r) => (
//                         <tr key={r._id}>
//                           <td>#{r._id.slice(-6).toUpperCase()}</td>
//                           <td>{r.item}</td>
//                           <td>{r.reason}</td>
//                           <td>{r.quantity}</td>
//                           <td>
//                             <span className={`badge ${r.status.toLowerCase()}`}>
//                               {r.status}
//                             </span>
//                           </td>
//                           <td>{new Date(r.date).toLocaleDateString("en-IN")}</td>
//                         </tr>
//                       ))}
//                     </tbody>
//                   </table>
//                 </div>
//               )}
//             </>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default StaffRequests;

import React, { useState, useEffect } from "react";
import axios from "axios";
import StaffSidePanel from "../Components/StaffSidePanel";
import Header from "../Components/Header";
import "../Stylesheets/ReturnRequests.css";
import { Boxes, Loader2 } from "lucide-react";

const StaffRequests = () => {
  const [formData, setFormData] = useState({
    category: '',
    modelId: '',
    quantity: '',
    reason: '',
    date: ''
  });

  const [staffInventory, setStaffInventory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [myReturns, setMyReturns] = useState([]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
      ...(name === 'category' ? { modelId: '' } : {})
    }));
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        const inv = await axios.get("http://localhost:5000/staff/products", {
          withCredentials: true,
        });
        setStaffInventory(inv.data);
        setLoading(false);

        const returns = await axios.get("http://localhost:5000/api/returns/my-returns/staff", {
          withCredentials: true,
        });
        setMyReturns(returns.data);
      } catch (err) {
        console.error("Error fetching data:", err);
        alert("Error loading data");
      }
    };

    fetchData();
  }, []);

  const groupedByCategory = staffInventory.reduce((acc, item) => {
    const cat = item.modelDetails?.category;
    if (!cat) return acc;
    acc[cat] = acc[cat] || [];
    acc[cat].push(item);
    return acc;
  }, {});

  const categories = Object.keys(groupedByCategory);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { category, modelId, reason, quantity, date } = formData;
    if (!category || !modelId || !reason || !quantity || !date) {
      return alert("Please fill all fields.");
    }

    const selected = groupedByCategory[category]?.find(p => p.modelDetails._id === modelId);
    if (!selected) return alert("Product not found.");

    try {
      await axios.post("http://localhost:5000/api/returns/create/staff", {
        item: selected.modelDetails.modelName,
        reason,
        quantity,
        date,
        category,
      }, { withCredentials: true });

      alert("Return request submitted");
      setFormData({ category: '', modelId: '', quantity: '', reason: '', date: '' });

      const updatedReturns = await axios.get("http://localhost:5000/api/returns/my-returns/staff", {
        withCredentials: true
      });
      setMyReturns(updatedReturns.data);
    } catch (err) {
      console.error("Submit error:", err);
      alert("Failed to submit return");
    }
  };

  return (
    <div className="admin-dashboard">
      <StaffSidePanel active="Requests" />
      <div className="main-section">
        <Header staff={true} />
        <div className="return-wrapper">
          <div className="return-request-form fade-in">
            <h2 className="return-form-title">
              <Boxes size={22} style={{ marginRight: '8px' }} />
              Return Item Request
            </h2>
            {loading ? (
              <div className="loading">
                <Loader2 className="spin" /> Loading your products...
              </div>
            ) : (
              <form className="styled-return-form" onSubmit={handleSubmit}>
                <label>Category</label>
                <select name="category" value={formData.category} onChange={handleChange}>
                  <option value="">Select Category</option>
                  {categories.map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>

                <label>Product</label>
                <select name="modelId" value={formData.modelId} onChange={handleChange}>
                  <option value="">Select Product</option>
                  {groupedByCategory[formData.category]?.map(p => (
                    <option key={p.modelDetails._id} value={p.modelDetails._id}>
                      {p.modelDetails.modelName} (Qty: {p.quantity})
                    </option>
                  ))}
                </select>

                <label>Quantity</label>
                <input
                  type="number"
                  name="quantity"
                  value={formData.quantity}
                  onChange={handleChange}
                  min="1"
                  placeholder="Quantity"
                />

                <label>Reason</label>
                <input
                  type="text"
                  name="reason"
                  value={formData.reason}
                  onChange={handleChange}
                  placeholder="Enter reason"
                />

                <label>Date</label>
                <input
                  type="date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                />

                <button type="submit" className="return-submit-btn">Submit Return Request</button>
              </form>
            )}
          </div>

          {myReturns.length > 0 && (
            <div className="my-returns-section">
              <h3>Your Return Requests</h3>
              <table className="returns-table">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Item</th>
                    <th>Reason</th>
                    <th>Qty</th>
                    <th>Status</th>
                    <th>Date</th>
                  </tr>
                </thead>
                <tbody>
                  {myReturns.map((r) => (
                    <tr key={r._id}>
                      <td>#{r._id.slice(-6).toUpperCase()}</td>
                      <td>{r.item}</td>
                      <td>{r.reason}</td>
                      <td>{r.quantity}</td>
                      <td>
                        <span className={`badge ${r.status.toLowerCase()}`}>
                          {r.status}
                        </span>
                      </td>
                      <td>{new Date(r.date).toLocaleDateString("en-IN")}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default StaffRequests;

