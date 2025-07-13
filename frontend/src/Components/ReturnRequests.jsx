// import React, { useEffect, useState } from 'react';
// import ManagerSidePanel from '../Components/ManagerSidePanel';
// import Header from '../Components/Header';
// import axios from 'axios';
// import '../Stylesheets/ReturnRequests.css';

// const ReturnRequests = () => {
//   const [formData, setFormData] = useState({
//     category: '',
//     modelId: '',
//     quantity: '',
//     reason: '',
//     date: ''
//   });

//   const [productsByCategory, setProductsByCategory] = useState({});
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const fetchProducts = async () => {
//       try {
//         const res = await axios.get("http://localhost:5000/api/products");
//         setProductsByCategory(res.data);
//         setLoading(false);
//       } catch (err) {
//         console.error("❌ Failed to fetch products", err);
//         alert("Error fetching products");
//       }
//     };

//     fetchProducts();
//   }, []);

//   const categories = Object.keys(productsByCategory);

//   const handleChange = (e) => {
//     const { name, value } = e.target;

//     setFormData(prev => ({
//       ...prev,
//       [name]: value,
//       ...(name === 'category' ? { modelId: '' } : {})  
//     }));
//   };

//   const handleSubmit = async () => {
//     const { category, modelId, reason, quantity, date } = formData;
//     if (!category || !modelId || !reason || !quantity || !date) {
//       return alert("⚠️ Fill all fields.");
//     }

//     const selectedProduct = productsByCategory[category]?.find(p => p._id === modelId);
//     if (!selectedProduct) {
//       return alert("Selected product not found.");
//     }

//     try {
//       await axios.post("http://localhost:5000/api/returns/create", {
//   item: selectedProduct.modelName, 
//   reason,
//   quantity,
//   date,
//   category,
// }, { withCredentials: true });


//       alert("✅ Return submitted");
//       setFormData({
//         category: '',
//         modelId: '',
//         quantity: '',
//         reason: '',
//         date: ''
//       });
//     } catch (err) {
//       console.error("❌ Return submit error:", err);
//       alert("Failed to submit return");
//     }
//   };

//   return (
//     <div className="admin-dashboard">
//       <ManagerSidePanel active="Returns" />
//       <div className="main-section">
//         <Header />
//         <div className="return-requests-container fade-in">
//           <h2>📦 Request Item Return</h2>

//           {loading ? (
//             <p>Loading product data...</p>
//           ) : (
//             <div className="return-request-form">
//               <select name="category" value={formData.category} onChange={handleChange}>
//                 <option value="">Select Category</option>
//                 {categories.map((cat) => (
//                   <option key={cat} value={cat}>{cat}</option>
//                 ))}
//               </select>

//               <select
//                 name="modelId"
//                 value={formData.modelId}
//                 onChange={handleChange}
//                 disabled={!formData.category}
//               >
//                 <option value="">Select Product</option>
//                 {productsByCategory[formData.category]?.map((product) => (
//                   <option key={product._id} value={product._id}>
//                     {product.modelName} (₹{product.costPrice})
//                   </option>
//                 ))}
//               </select>

//               <input
//                 type="number"
//                 name="quantity"
//                 placeholder="Quantity"
//                 value={formData.quantity}
//                 onChange={handleChange}
//                 min="1"
//               />
//               <input
//                 type="text"
//                 name="reason"
//                 placeholder="Reason for Return"
//                 value={formData.reason}
//                 onChange={handleChange}
//               />
//               <input
//                 type="date"
//                 name="date"
//                 value={formData.date}
//                 onChange={handleChange}
//               />
//               <button onClick={handleSubmit}>➕ Submit</button>
//             </div>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ReturnRequests;


import React, { useEffect, useState } from 'react';
import ManagerSidePanel from '../Components/ManagerSidePanel';
import Header from '../Components/Header';
import axios from 'axios';
import '../Stylesheets/ReturnRequests.css';
import { PackagePlus, Boxes, Loader2 } from 'lucide-react';

const ReturnRequests = () => {
  const [formData, setFormData] = useState({
    category: '',
    modelId: '',
    quantity: '',
    reason: '',
    date: ''
  });

  const [productsByCategory, setProductsByCategory] = useState({});
  const [loading, setLoading] = useState(true);

  // useEffect(() => {
  //   const fetchProducts = async () => {
  //     try {
  //       const res = await axios.get("http://localhost:5000/api/products");
  //       setProductsByCategory(res.data);
  //       setLoading(false);
  //     } catch (err) {
  //       console.error("❌ Failed to fetch products", err);
  //       alert("Error fetching products");
  //     }
  //   };

  //   fetchProducts();
  // }, []);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/products/returns-request", { withCredentials: true });
        setProductsByCategory(res.data);
        setLoading(false);
      } catch (err) {
        console.error("❌ Failed to fetch products", err);
        alert("Error fetching products");
      }
    };

    fetchProducts();
  }, []);


  const categories = Object.keys(productsByCategory);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData(prev => ({
      ...prev,
      [name]: value,
      ...(name === 'category' ? { modelId: '' } : {})
    }));
  };

  const handleSubmit = async () => {
    const { category, modelId, reason, quantity, date } = formData;
    if (!category || !modelId || !reason || !quantity || !date) {
      return alert("⚠️ Fill all fields.");
    }

    const selectedProduct = productsByCategory[category]?.find(p => p._id === modelId);
    if (!selectedProduct) {
      return alert("Selected product not found.");
    }

    try {
      await axios.post("http://localhost:5000/api/returns/create", {
        item: selectedProduct.modelName,
        reason,
        quantity,
        date,
        category,
      }, { withCredentials: true });

      alert("✅ Return submitted");
      setFormData({
        category: '',
        modelId: '',
        quantity: '',
        reason: '',
        date: ''
      });
    } catch (err) {
      console.error("❌ Return submit error:", err);
      alert("Failed to submit return");
    }
  };

  return (
    <div className="admin-dashboard">
      <ManagerSidePanel active="Returns" />
      <div className="main-section">
        <Header />
        <div className="return-requests-container fade-in">
          <h2><Boxes size={24} /> Request Item Return</h2>

          {loading ? (
            <div className="loading">
              <Loader2 size={22} className="spin" /> Loading product data...
            </div>
          ) : (
            <div className="return-request-form">
              <select name="category" value={formData.category} onChange={handleChange}>
                <option value="">Select Category</option>
                {categories.map((cat) => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>

              <select
                name="modelId"
                value={formData.modelId}
                onChange={handleChange}
                disabled={!formData.category}
              >
                <option value="">Select Product</option>
                {productsByCategory[formData.category]?.map((product) => (
                  <option key={product._id} value={product._id}>
                    {product.modelName} (₹{product.costPrice})
                  </option>
                ))}
              </select>

              <input
                type="number"
                name="quantity"
                placeholder="Quantity"
                value={formData.quantity}
                onChange={handleChange}
                min="1"
              />
              <input
                type="text"
                name="reason"
                placeholder="Reason for Return"
                value={formData.reason}
                onChange={handleChange}
              />
              <input
                type="date"
                name="date"
                value={formData.date}
                onChange={handleChange}
              />
              <button onClick={handleSubmit}>
                <PackagePlus size={18} style={{ marginRight: "6px" }} />
                Submit
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ReturnRequests;
