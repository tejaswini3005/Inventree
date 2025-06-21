  import React, { useState } from 'react';
  import '../Stylesheets/StoresPanel.css';
  import { useNavigate } from 'react-router-dom';

  const mockStores = [
    {
      id: 1,
      name: 'Downtown Store',
      address: '123 Main St, City Center',
      sales: '$12,000',
      stocks: [
        { name: 'Smartphone', quantity: 40 },
        { name: 'Laptop', quantity: 25 },
      ],
    },
    {
      id: 2,
      name: 'Suburban Store',
      address: '456 Elm St, Suburbia',
      sales: '$8,500',
      stocks: [
        { name: 'T-shirt', quantity: 150 },
        { name: 'Sofa', quantity: 10 },
      ],
    },
    {
      id: 3,
      name: 'Mall Kiosk',
      address: '789 Mall Ave, Uptown',
      sales: '$5,200',
      stocks: [
        { name: 'Washing Machine', quantity: 5 },
        { name: 'Headphones', quantity: 60 },
      ],
    },
  ];

  const StoresPanel = () => {
    const [selectedStoreId, setSelectedStoreId] = useState('all');

    const handleStoreChange = (e) => {
      setSelectedStoreId(e.target.value);
    };

    const selectedStore = mockStores.find((store) => store.id === Number(selectedStoreId));

    const navigate = useNavigate();

    const addstore = () => {
      navigate("/admin/addstore");
    }

    return (
      <div className="categories-panel">
        <div className="categories-header">
          <h2>Store Management</h2>
          <button className="add-btn" onClick={addstore}>Add Store</button>
        </div>

        <div className="dropdown-container">
          <label htmlFor="store-select">Select Store:</label>
          <select id="store-select" value={selectedStoreId} onChange={handleStoreChange}>
            <option value="all">All Stores</option>
            {mockStores.map((store) => (
              <option key={store.id} value={store.id}>
                {store.name}
              </option>
            ))}
          </select>
        </div>

        {selectedStoreId === 'all' ? (
          <div className="product-grid">
            {mockStores.map((store) => (
              <div className="product-card" key={store.id}>
                <h4>{store.name}</h4>
                <p><strong>Address:</strong> {store.address}</p>
                <p><strong>Sales:</strong> {store.sales}</p>
                <p><strong>Total Products:</strong> {store.stocks.reduce((sum, item) => sum + item.quantity, 0)}</p>
              </div>
            ))}
          </div>
        ) : (
          <div className="product-grid">
            <div className="product-card">
              <h4>{selectedStore.name}</h4>
              <p><strong>Address:</strong> {selectedStore.address}</p>
              <p><strong>Sales:</strong> {selectedStore.sales}</p>
              <p><strong>Stock Details:</strong></p>
              <ul style={{ paddingLeft: '20px' }}>
                {selectedStore.stocks.map((stock, index) => (
                  <li key={index}>
                    {stock.name}: {stock.quantity}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </div>
    );
  };

  export default StoresPanel;
