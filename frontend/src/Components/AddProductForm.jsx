import React, { useEffect, useState } from 'react';
import '../Stylesheets/AddProductForm.css';
import { useNavigate } from 'react-router-dom';

const AddProductForm = () => {
  const [mockCategories, setCategories] = useState([]);
  const [useExistingCategory, setUseExistingCategory] = useState(true);
  const [formData, setFormData] = useState({
    category: '',
    newCategory: '',
    companyName: '',
    modelName: '',
    quantity: '',
    costPrice: '',
    manufacturingDate: '',
    dimensions: '',
  });

  const navigate = useNavigate();

  const fetchCategories = async () => {
    try {
      const response = await fetch("http://localhost:5000/admin/getcategories", {
        credentials: 'include',
        method: 'GET',
        headers: {
          "Content-Type": "application/json",
        },
      });

      const data = await response.json();

      if (response.status === 401) {
        alert("You need to login first.");
        navigate("/");
      }

      if (response.status === 201) {
        setCategories(data.categories);
      }
    } catch (e) {
      alert("Internal server error");
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const finalCategory = useExistingCategory ? formData.category : formData.newCategory;

    const payload = {
      companyName: formData.companyName,
      modelName: formData.modelName,
      category: finalCategory,
      costPrice: Number(formData.costPrice),
      quantity: Number(formData.quantity),
      manufacturingDate: formData.manufacturingDate || null,
      dimensions: formData.dimensions || '',
    };

    try {
      const response = await fetch("http://localhost:5000/admin/products/add-or-update", {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (response.ok) {
        alert(data.message);
        setFormData({
          category: '',
          newCategory: '',
          companyName: '',
          modelName: '',
          quantity: '',
          costPrice: '',
          manufacturingDate: '',
          dimensions: '',
        });
      } else {
        alert(data.message || "Error occurred");
      }
    } catch (err) {
      console.error(err);
      alert("Server error");
    }
  };

  return (
    <div className="add-product-form-container">
      <h2>Add New Product</h2>
      <form onSubmit={handleSubmit} className="add-product-form">
        <div className="category-choice">
          <label>
            <input
              type="radio"
              name="categoryMode"
              checked={useExistingCategory}
              onChange={() => setUseExistingCategory(true)}
            />
            Select Existing Category
          </label>
          <label>
            <input
              type="radio"
              name="categoryMode"
              checked={!useExistingCategory}
              onChange={() => setUseExistingCategory(false)}
            />
            Add New Category
          </label>
        </div>

        {useExistingCategory ? (
          <select name="category" value={formData.category} onChange={handleChange} required>
            <option value="">Select a category</option>
            {mockCategories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        ) : (
          <input
            type="text"
            name="newCategory"
            placeholder="New Category"
            value={formData.newCategory}
            onChange={handleChange}
            required
          />
        )}

        <input
          type="text"
          name="companyName"
          placeholder="Company Name"
          value={formData.companyName}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="modelName"
          placeholder="Model Number"
          value={formData.modelName}
          onChange={handleChange}
          required
        />

        <input
          type="number"
          name="quantity"
          placeholder="Quantity"
          value={formData.quantity}
          onChange={handleChange}
          required
        />

        <input
          type="number"
          name="costPrice"
          placeholder="Cost Price"
          value={formData.costPrice}
          onChange={handleChange}
          required
        />

        <input
          type="date"
          name="manufacturingDate"
          value={formData.manufacturingDate}
          onChange={handleChange}
        />

        <input
          type="text"
          name="dimensions"
          placeholder="Dimensions (optional)"
          value={formData.dimensions}
          onChange={handleChange}
        />

        <button type="submit" className="submit-btn">
          Add Product
        </button>
      </form>
    </div>
  );
};

export default AddProductForm;
