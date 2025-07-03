// import React, { useState, useEffect } from 'react';
// import axios from 'axios';
// import '../Stylesheets/StoresPanel.css';
// import { useNavigate } from 'react-router-dom';

// const StoresPanel = () => {
//   const [stores, setStores] = useState([]);
//   const [selectedStoreId, setSelectedStoreId] = useState('all');
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState('');
//   const navigate = useNavigate();

//   useEffect(() => {
//     fetchStores();
//   }, []);

//   const fetchStores = async () => {
//     try {
//       const res = await axios.get('http://localhost:5000/admin/stores');
//       setStores(res.data);
//       setLoading(false);
//     } catch (err) {
//       console.error('❌ Error fetching stores:', err);
//       setError('Failed to load stores');
//       setLoading(false);
//     }
//   };

//   const handleStoreChange = (e) => {
//     setSelectedStoreId(e.target.value);
//   };

//   const handleEdit = (store) => {
//     const updatedName = prompt('New Store Name:', store.name);
//     const updatedAddress = prompt('New Address:', store.address);
//     const updatedManager = prompt('New Manager Name:', store.manager?.name || '');
//     const updatedEmail = prompt('New Email:', store.manager?.email || '');
//     const updatedPhone = prompt('New Phone:', store.manager?.PhoneNo || '');

//     axios
//       .put(`http://localhost:5000/admin/edit-store/${store._id}`, {
//         storeName: updatedName,
//         address: updatedAddress,
//         managerName: updatedManager,
//         email: updatedEmail,
//         phone: updatedPhone,
//       })
//       .then((res) => {
//         alert(res.data.message);
//         fetchStores();
//       })
//       .catch((err) => {
//         alert('Error updating store');
//         console.error(err);
//       });
//   };

//   const handleDelete = (id) => {
//     if (window.confirm('Are you sure you want to delete this store?')) {
//       axios
//         .delete(`http://localhost:5000/admin/delete-store/${id}`)
//         .then((res) => {
//           alert(res.data.message);
//           fetchStores();
//         })
//         .catch((err) => {
//           alert('Error deleting store');
//           console.error(err);
//         });
//     }
//   };

//   const selectedStore = stores.find((store) => store._id === selectedStoreId);

//   return (
//     <div className="categories-panel">
//       <div className="categories-header">
//         <h2>Store Management</h2>
//       </div>

//       <div className="dropdown-container">
//         <label htmlFor="store-select">Select Store:</label>
//         <select id="store-select" value={selectedStoreId} onChange={handleStoreChange}>
//           <option value="all">All Stores</option>
//           {stores.map((store) => (
//             <option key={store._id} value={store._id}>{store.name}</option>
//           ))}
//         </select>
//       </div>

//       {loading ? (
//         <p>Loading stores...</p>
//       ) : error ? (
//         <p className="error-msg">{error}</p>
//       ) : selectedStoreId === 'all' ? (
//         <div className="product-grid">
//           {stores.map((store) => (
//             <div className="product-card" key={store._id}>
//               <h4>{store.name}</h4>
//               <p><strong>Address:</strong> {store.address}</p>
//               <p><strong>Manager:</strong> {store.manager?.name || 'Not Assigned'}</p>
//               <p><strong>Email:</strong> {store.manager?.email || '—'}</p>
//               <p><strong>Username:</strong> {store.manager?.username || '—'}</p>
//               <div className="store-actions">
//                 <button onClick={() => handleEdit(store)}>Edit</button>
//                 <button onClick={() => handleDelete(store._id)}>Delete</button>
//               </div>
//             </div>
//           ))}
//         </div>
//       ) : (
//         <div className="product-grid">
//           <div className="product-card">
//             <h4>{selectedStore?.name}</h4>
//             <p><strong>Address:</strong> {selectedStore?.address}</p>
//             <p><strong>Manager:</strong> {selectedStore?.manager?.name || 'Not Assigned'}</p>
//             <p><strong>Email:</strong> {selectedStore?.manager?.email || '—'}</p>
//             <p><strong>Username:</strong> {selectedStore?.manager?.username || '—'}</p>
//             <div className="store-actions">
//               <button onClick={() => handleEdit(selectedStore)}>Edit</button>
//               <button onClick={() => handleDelete(selectedStore._id)}>Delete</button>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default StoresPanel;


import React, { useState, useEffect } from 'react';
import axios from 'axios';
import '../Stylesheets/StoresPanel.css';
import { useNavigate } from 'react-router-dom';

const StoresPanel = () => {
  const [stores, setStores] = useState([]);
  const [pendingRequests, setPendingRequests] = useState([]);
  const [selectedStoreId, setSelectedStoreId] = useState('all');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    fetchStores();
    fetchPendingRequests();
  }, []);

  const fetchStores = async () => {
    try {
      const res = await axios.get('http://localhost:5000/admin/stores');
      setStores(res.data);
      setLoading(false);
    } catch (err) {
      console.error('❌ Error fetching stores:', err);
      setError('Failed to load stores');
      setLoading(false);
    }
  };

  const fetchPendingRequests = async () => {
    try {
      const res = await axios.get('http://localhost:5000/admin/pending-store-requests');
      setPendingRequests(res.data);
    } catch (err) {
      console.error('❌ Error fetching pending requests:', err);
    }
  };

  const handleStoreChange = (e) => {
    setSelectedStoreId(e.target.value);
  };

  const handleEdit = (store) => {
    const updatedName = prompt('New Store Name:', store.name);
    const updatedAddress = prompt('New Address:', store.address);
    const updatedManager = prompt('New Manager Name:', store.manager?.name || '');
    const updatedEmail = prompt('New Email:', store.manager?.email || '');
    const updatedPhone = prompt('New Phone:', store.manager?.PhoneNo || '');

    axios
      .put(`http://localhost:5000/admin/edit-store/${store._id}`, {
        storeName: updatedName,
        address: updatedAddress,
        managerName: updatedManager,
        email: updatedEmail,
        phone: updatedPhone,
      })
      .then((res) => {
        alert(res.data.message);
        fetchStores();
      })
      .catch((err) => {
        alert('Error updating store');
        console.error(err);
      });
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this store?')) {
      axios
        .delete(`http://localhost:5000/admin/delete-store/${id}`)
        .then((res) => {
          alert(res.data.message);
          fetchStores();
        })
        .catch((err) => {
          alert('Error deleting store');
          console.error(err);
        });
    }
  };

  const handleApproveRequest = (id) => {
    axios
      .post(`http://localhost:5000/admin/approve-store-request/${id}`)
      .then((res) => {
        alert(res.data.message);
        fetchStores();
        fetchPendingRequests();
      })
      .catch((err) => {
        alert('Error approving request');
        console.error(err);
      });
  };

  const handleDeleteRequest = (id) => {
    if (window.confirm('Are you sure you want to delete this pending request?')) {
      axios
        .delete(`http://localhost:5000/admin/delete-store-request/${id}`)
        .then((res) => {
          alert(res.data.message);
          fetchPendingRequests();
        })
        .catch((err) => {
          alert('Error deleting request');
          console.error(err);
        });
    }
  };

  const selectedStore = stores.find((store) => store._id === selectedStoreId);

  return (
    <div className="categories-panel">
      <div className="categories-header">
        <h2>Store Management</h2>
      </div>

      <div className="dropdown-container">
        <label htmlFor="store-select">Select Store:</label>
        <select id="store-select" value={selectedStoreId} onChange={handleStoreChange}>
          <option value="all">All Stores</option>
          {stores.map((store) => (
            <option key={store._id} value={store._id}>{store.name}</option>
          ))}
          <option value="pending">Pending Requests</option>
        </select>
      </div>

      {loading ? (
        <p>Loading stores...</p>
      ) : error ? (
        <p className="error-msg">{error}</p>
      ) : selectedStoreId === 'pending' ? (
        <div className="product-grid">
          {pendingRequests.length === 0 ? (
            <p>No pending store requests.</p>
          ) : (
            pendingRequests.map((request) => (
              <div className="product-card" key={request._id}>
                <h4>{request.storeName}</h4>
                <p><strong>Address:</strong> {request.storeAddress}</p>
                <p><strong>Manager:</strong> {request.managerName}</p>
                <p><strong>Email:</strong> {request.email}</p>
                <p><strong>Phone:</strong> {request.phone}</p>
                <div className="store-actions">
                  <button onClick={() => handleApproveRequest(request._id)}>Approve</button>
                  <button onClick={() => handleDeleteRequest(request._id)}>Delete</button>
                </div>
              </div>
            ))
          )}
        </div>
      ) : selectedStoreId === 'all' ? (
        <div className="product-grid">
          {stores.map((store) => (
            <div className="product-card" key={store._id}>
              <h4>{store.name}</h4>
              <p><strong>Address:</strong> {store.address}</p>
              <p><strong>Manager:</strong> {store.manager?.name || 'Not Assigned'}</p>
              <p><strong>Email:</strong> {store.manager?.email || '—'}</p>
              <p><strong>Username:</strong> {store.manager?.username || '—'}</p>
              <div className="store-actions">
                <button onClick={() => handleEdit(store)}>Edit</button>
                <button onClick={() => handleDelete(store._id)}>Delete</button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="product-grid">
          <div className="product-card">
            <h4>{selectedStore?.name}</h4>
            <p><strong>Address:</strong> {selectedStore?.address}</p>
            <p><strong>Manager:</strong> {selectedStore?.manager?.name || 'Not Assigned'}</p>
            <p><strong>Email:</strong> {selectedStore?.manager?.email || '—'}</p>
            <p><strong>Username:</strong> {selectedStore?.manager?.username || '—'}</p>
            <div className="store-actions">
              <button onClick={() => handleEdit(selectedStore)}>Edit</button>
              <button onClick={() => handleDelete(selectedStore._id)}>Delete</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default StoresPanel;