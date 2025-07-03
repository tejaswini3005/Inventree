// import React, { useState } from 'react';
// import axios from 'axios';
// import '../Stylesheets/AddStoreForm.css';


// const AddStoreForm = ({ onStoreAdded }) => {
//   const [formData, setFormData] = useState({
//     name: '',
//     address: '',
//     managerName: '',
//     email: '',
//     phone: '',
//     password: '',
//   });


//   const [responseMsg, setResponseMsg] = useState('');

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData((prev) => ({ ...prev, [name]: value }));
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     try {
//       const emailTrimmed = formData.email.trim();
//       const baseUsername = emailTrimmed.split('@')[0];

//       const payload = {
//         storeName: formData.name.trim(),
//         address: formData.address.trim(),
//         managerName: formData.managerName.trim(),
//         email: emailTrimmed,
//         phone: formData.phone.trim(), // optional
//         username: baseUsername,
//         password: formData.password?.trim() || undefined,
//       };

//       const res = await axios.post('http://localhost:5000/admin/add-store', payload);

//       setResponseMsg(`✅ ${res.data.message}\nGenerated Username: ${res.data.username}`);
//       setFormData({
//         name: '',
//         address: '',
//         managerName: '',
//         email: '',
//         phone: '',
//         password: '',
//       });

//       if (onStoreAdded) onStoreAdded();
//     } catch (err) {
//       const msg = err.response?.data?.message || '❌ Failed to add store';
//       setResponseMsg(msg);
//     }
//   };

//   return (
//     <div className="add-store-form-container">
//       <h2>Add New Store</h2>
//       <form onSubmit={handleSubmit} className="add-store-form">
//         <div className="form-group">
//           <label>Store Name *</label>
//           <input type="text" name="name" value={formData.name} onChange={handleChange} required />
//         </div>

//         <div className="form-group">
//           <label>Store Address *</label>
//           <input type="text" name="address" value={formData.address} onChange={handleChange} required />
//         </div>

//         <div className="form-group">
//           <label>Manager Name *</label>
//           <input type="text" name="managerName" value={formData.managerName} onChange={handleChange} required />
//         </div>

//         <div className="form-group">
//           <label>Manager Email *</label>
//           <input type="email" name="email" value={formData.email} onChange={handleChange} required />
//         </div>

//         <div className="form-group">
//           <label>Manager Phone (optional)</label>
//           <input type="tel" name="phone" value={formData.phone} onChange={handleChange} />
//         </div>


//         <button type="submit" className="submit-btn">Add Store</button>
//       </form>

//       {responseMsg && <pre className="response-msg">{responseMsg}</pre>}
//     </div>
//   );
// };

// export default AddStoreForm;
