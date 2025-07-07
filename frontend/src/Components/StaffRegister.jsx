// // src/Components/StaffRegister.jsx
// import React, { useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import '../Stylesheets/StaffRegister.css';
// import logo from '../assets/logo.png';

// const StaffRegister = () => {
//   const navigate = useNavigate();
//   const [form, setForm] = useState({
//     name: '',
//     email: '',
//     phone: '',
//     staffCode: ''
//   });
//   const [errors, setErrors] = useState({});

//   const validate = () => {
//     const newErrors = {};

//     if (!form.name.trim()) {
//       newErrors.name = 'Name is required';
//     }

//     if (!form.email.trim()) {
//       newErrors.email = 'Email is required';
//     } else if (!/\S+@\S+\.\S+/.test(form.email)) {
//       newErrors.email = 'Invalid email';
//     }

//     if (!form.phone.trim()) {
//       newErrors.phone = 'Phone is required';
//     } else if (!/^\d{10}$/.test(form.phone)) {
//       newErrors.phone = 'Phone must be 10 digits';
//     }

//     if (!form.staffCode.trim()) {
//       newErrors.staffCode = 'Staff code is required';
//     }

//     setErrors(newErrors);
//     return Object.keys(newErrors).length === 0;
//   };

//   const handleChange = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//     setErrors({ ...errors, [e.target.name]: '' });
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();

//     if (!validate()) return;

//     if (form.staffCode === 'STAFFXYZ') {
//       alert('Registration Successful!');
//       navigate('/staff/login');
//     } else {
//       alert('Invalid Staff Registration Code.');
//     }
//   };

//   return (
//     <div className="staff-register-container">
//       <div className="register-card fade-in">
//         <div className="logo-wrapper">
//           <img src={logo} alt="App Logo" />
//         </div>
//         <h2>Staff Registration</h2>
//         <form onSubmit={handleSubmit} noValidate>
//           <div className="form-group">
//             <input
//               type="text"
//               name="name"
//               placeholder="Full Name"
//               value={form.name}
//               onChange={handleChange}
//               className={errors.name ? 'error' : ''}
//             />
//             {errors.name && <span className="error-msg">{errors.name}</span>}
//           </div>

//           <div className="form-group">
//             <input
//               type="email"
//               name="email"
//               placeholder="Email"
//               value={form.email}
//               onChange={handleChange}
//               className={errors.email ? 'error' : ''}
//             />
//             {errors.email && <span className="error-msg">{errors.email}</span>}
//           </div>

//           <div className="form-group">
//             <input
//               type="tel"
//               name="phone"
//               placeholder="Phone Number"
//               value={form.phone}
//               onChange={handleChange}
//               className={errors.phone ? 'error' : ''}
//             />
//             {errors.phone && <span className="error-msg">{errors.phone}</span>}
//           </div>

//           <div className="form-group">
//             <input
//               type="text"
//               name="staffCode"
//               placeholder="Staff Registration Code"
//               value={form.staffCode}
//               onChange={handleChange}
//               className={errors.staffCode ? 'error' : ''}
//             />
//             {errors.staffCode && <span className="error-msg">{errors.staffCode}</span>}
//           </div>

//           <button type="submit">Register</button>
//         </form>
//       </div>
//     </div>
//   );
// };

// export default StaffRegister;
