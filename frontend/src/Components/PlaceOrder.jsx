// import React, { useState, useEffect } from 'react';
// import axios from 'axios';
// import '../Stylesheets/PlaceOrder.css';

// const PlaceOrder = () => {
//   const [orders, setOrders] = useState([{ category: '', modelName: '', quantity: '' }]);
//   const [productsByCategory, setProductsByCategory] = useState({});

//   const userId = "64f7f7c123456789abcdef12";     // Replace with logged-in user ID
//   const storeId = "64f7f8b123456789abcdef99";     // Replace with user's store ID
//   const address = "COEP Pune, Shivajinagar";      // Replace with actual address

//   useEffect(() => {
//     const fetchProducts = async () => {
//       try {
//         const res = await axios.get('http://localhost:5000/api/products');
//         setProductsByCategory(res.data);
//       } catch (err) {
//         console.error('Error fetching products:', err);
//       }
//     };
//     fetchProducts();
//   }, []);

//   const handleChange = (index, field, value) => {
//     const updated = [...orders];
//     updated[index][field] = value;
//     if (field === 'category') updated[index]['modelName'] = '';
//     setOrders(updated);
//   };

//   const addProductRow = () => {
//     setOrders([...orders, { category: '', modelName: '', quantity: '' }]);
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     try {
//       let totalCost = 0;
//       orders.forEach(order => {
//         const product = productsByCategory[order.category]?.find(p => p._id === order.modelName);
//         totalCost += (product?.costPrice || 0) * parseInt(order.quantity);
//       });

//       const payload = {
//         initiatedBy: userId,
//         storeId,
//         address,
//         cost: totalCost,
//         orders: orders.map(order => ({
//           modelName: order.modelName,
//           quantity: order.quantity,
//           expectedDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // Optional: 7 days later
//           receivedOn: null
//         }))
//       };

//       await axios.post('http://localhost:5000/api/orders', payload);
//       alert('✅ Order placed successfully!');
//       setOrders([{ category: '', modelName: '', quantity: '' }]);
//     } catch (err) {
//       console.error('❌ Error placing order:', err);
//       alert('Failed to place order. Try again.');
//     }
//   };

//   const categories = Object.keys(productsByCategory);

//   return (
//     <div className="place-order-container">
//       <h2 className="form-title">Place Order</h2>
//       <form className="place-order-form" onSubmit={handleSubmit}>
//         {orders.map((order, index) => (
//           <div className="order-row" key={index}>
//             <select
//               value={order.category}
//               onChange={(e) => handleChange(index, 'category', e.target.value)}
//               required
//             >
//               <option value="">Category</option>
//               {categories.map((cat) => (
//                 <option key={cat} value={cat}>{cat}</option>
//               ))}
//             </select>

//             <select
//               value={order.modelName}
//               onChange={(e) => handleChange(index, 'modelName', e.target.value)}
//               required
//               disabled={!order.category}
//             >
//               <option value="">Model Name</option>
//               {order.category &&
//                 productsByCategory[order.category]?.map((product) => (
//                   <option key={product._id} value={product._id}>
//                     {product.modelName}
//                   </option>
//                 ))}
//             </select>

//             <input
//               type="number"
//               placeholder="Qty"
//               min="1"
//               value={order.quantity}
//               onChange={(e) => handleChange(index, 'quantity', e.target.value)}
//               required
//             />
//           </div>
//         ))}

//         <div className="btn-group">
//           <button type="button" className="add-product-btn" onClick={addProductRow}>
//             + Add Another Product
//           </button>
//           <button type="submit" className="submit-btn">Submit Order</button>
//         </div>
//       </form>
//     </div>
//   );
// };

// export default PlaceOrder;


import React, { useState, useEffect } from 'react';
import axios from 'axios';
import '../Stylesheets/PlaceOrder.css';

const PlaceOrder = () => {
  const [orders, setOrders] = useState([{ category: '', modelName: '', quantity: '' }]);
  const [productsByCategory, setProductsByCategory] = useState({});
  const [user, setUser] = useState(null); 
  const [totalCost, setTotalCost] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const productsRes = await axios.get('http://localhost:5000/api/products', {
          withCredentials: true
        });
        setProductsByCategory(productsRes.data.grouped);
        setUser(productsRes.data.user);


        // 🔁 Replace this line:
        // const userRes = await axios.get('http://localhost:5000/api/users/profile');
        // setUser(userRes.data);

        // 🔁 With mocked user data:
        // setUser({
        //   _id: "64f7f7c123456789abcdef12",
        //   storeId: "64f7f8b123456789abcdef99",
        //   address: "COEP Pune, Shivajinagar"
        // });

      } catch (err) {
        console.error("❌ Fetch error:", err);
        alert("Error loading initial data.");
      }
    };

    fetchData();
  }, []);

  // const categories = Object.keys(productsByCategory);
  const categories = productsByCategory ? Object.keys(productsByCategory) : [];


  const handleChange = (index, field, value) => {
    const updated = [...orders];
    updated[index][field] = value;

    // Reset modelName if category changes
    if (field === 'category') updated[index].modelName = '';

    setOrders(updated);
    recalculateTotal(updated);
  };

  const recalculateTotal = (ordersList) => {
    let cost = 0;
    ordersList.forEach(order => {
      const product = productsByCategory[order.category]?.find(p => p._id === order.modelName);
      if (product && order.quantity) {
        cost += product.costPrice * parseInt(order.quantity);
      }
    });
    setTotalCost(cost);
  };

  const addProductRow = () => {
    setOrders([...orders, { category: '', modelName: '', quantity: '' }]);
  };

  const validateOrders = () => {
    return orders.every(order =>
      order.category &&
      order.modelName &&
      order.quantity &&
      parseInt(order.quantity) > 0
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateOrders()) {
      return alert("⚠️ Please fill all fields correctly.");
    }

    if (!user || !user._id || !user.storeId || !user.address) {
      return alert("⚠️ User details are missing.");
    }

    setIsSubmitting(true);

    try {
      const payload = {
        initiatedBy: user._id,
        storeId: user.storeId,
        address: user.address,
        cost: totalCost,
        orders: orders.map(order => ({
          modelName: order.modelName,
          quantity: order.quantity,
          expectedDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
          receivedOn: null,
        }))
      };

      await axios.post('http://localhost:5000/api/orders', payload);
      alert("✅ Order placed successfully!");

      // Reset form
      setOrders([{ category: '', modelName: '', quantity: '' }]);
      setTotalCost(0);
    } catch (err) {
      console.error("Order error:", err);
      alert("❌ Failed to place order.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="place-order-container">
      <h2 className="form-title">Place New Order</h2>

      {!user ? (
        <p>Loading user info...</p>
      ) : (
        <form className="place-order-form" onSubmit={handleSubmit}>
          {orders.map((order, index) => (
            <div className="order-row" key={index}>
              <select
                value={order.category}
                onChange={(e) => handleChange(index, 'category', e.target.value)}
                required
              >
                <option value="">Select Category</option>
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
                <option value="">Select Model</option>
                {order.category &&
                  productsByCategory[order.category]?.map((p) => (
                    <option key={p._id} value={p._id}>
                      {p.modelName} (₹{p.costPrice})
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
            <button
              type="button"
              className="add-product-btn"
              onClick={addProductRow}
              disabled={isSubmitting}
            >
              + Add Product
            </button>

            <button
              type="submit"
              className="submit-btn"
              disabled={isSubmitting || !validateOrders()}
            >
              {isSubmitting ? "Placing..." : "Submit Order"}
            </button>
          </div>

          <div className="order-summary">
            <strong>Total Estimated Cost:</strong> ₹ {totalCost}
          </div>
        </form>
      )}
    </div>
  );
};

export default PlaceOrder;
