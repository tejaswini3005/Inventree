import React, { useState, useEffect } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";
import "../Stylesheets/CompleteDetails.css";

const CompleteDetails = () => {
  const { storeId } = useParams();
  const [products, setProducts] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("");
  const [filteredModels, setFilteredModels] = useState([]);

  const [productEntry, setProductEntry] = useState({
    modelId: "",
    quantity: 0,
    threshold: 1,
  });

  const navigate = useNavigate();

  const [productList, setProductList] = useState([]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await axios.get("http://localhost:5000/storemanager/categories");
        setProducts(res.data.products);
      } catch (err) {
        console.error("Error fetching products:", err);
      }
    };
    fetchProducts();
  }, []);

  useEffect(() => {
    const filtered = products.filter(p => p.category === selectedCategory);
    setFilteredModels(filtered);
  }, [selectedCategory, products]);

  const handleAddProduct = () => {
    if (!productEntry.modelId || productEntry.quantity <= 0) return;

    const model = products.find(p => p._id === productEntry.modelId);

    setProductList(prev => [
      ...prev,
      {
        modelId: productEntry.modelId,
        quantity: Number(productEntry.quantity),
        threshold: Number(productEntry.threshold),
        category: selectedCategory,
        modelName: model?.modelName,
      }
    ]);

    setProductEntry({ modelId: "", quantity: 0, threshold: 1 });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!productList.length) {
      alert("Please add at least one product.");
      return;
    }

    try {
      await axios.post(`http://localhost:5000/storemanager/${storeId}/add-products`, {
        products: productList,
      });
      
      alert("Products added to store!");
      navigate("/manager")
      setProductList([]);
    } catch (err) {
      console.error("Error adding products:", err);
      alert("Failed to add products");
    }
  };

  return (
    <div className="details-container">
      <div className="details-card fade-in">
        <h2>Add Products</h2>
        <p className="subtitle">Add multiple products to this store</p>

        <form onSubmit={handleSubmit} noValidate>
          <div className="form-group">
            <label>Category</label>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              required
            >
              <option value="">Select Category</option>
              {[...new Set(products.map(p => p.category))].map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label>Model</label>
            <select
              value={productEntry.modelId}
              onChange={(e) => setProductEntry({ ...productEntry, modelId: e.target.value })}
              required
            >
              <option value="">Select Model</option>
              {filteredModels.map(model => (
                <option key={model._id} value={model._id}>
                  {model.modelName}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label>Quantity</label>
            <input
              type="number"
              value={productEntry.quantity}
              onChange={(e) => setProductEntry({ ...productEntry, quantity: e.target.value })}
              required
              min={1}
            />
          </div>

          <div className="form-group">
            <label>Minimum Threshold (Low Stock Limit)</label>
            <input
              type="number"
              value={productEntry.threshold}
              onChange={(e) => setProductEntry({ ...productEntry, threshold: e.target.value })}
              required
              min={0}
            />
          </div>

          <button type="button" onClick={handleAddProduct}>
            Add to List
          </button>

          {productList.length > 0 && (
            <>
              <div className="product-preview">
                <h4>Products to be added:</h4>
                <ul>
                  {productList.map((item, idx) => (
                    <li key={idx}>
                      {item.modelName} — Qty: {item.quantity}, Threshold: {item.threshold}
                    </li>
                  ))}
                </ul>
              </div>

              <button type="submit">Submit All Products</button>
            </>
          )}
        </form>
      </div>
    </div>
  );
};

export default CompleteDetails;
