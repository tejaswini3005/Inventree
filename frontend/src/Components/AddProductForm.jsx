import React, { useState } from 'react';
import '../Stylesheets/AddProductForm.css';

const mockCategories = ['Electronics', 'Clothing', 'Furniture', 'Appliances'];

const AddProductForm = () => {
  const [useExistingCategory, setUseExistingCategory] = useState(true);
  const [formData, setFormData] = useState({
    category: '',
    newCategory: '',
    name: '',
    quantity: '',
    color: '',
    price: '',
    company: '',
    model: '',
    productionDate: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const finalCategory = useExistingCategory ? formData.category : formData.newCategory;
    console.log({ ...formData, category: finalCategory });
    // Submit logic here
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
          name="name"
          placeholder="Product Name"
          value={formData.name}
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
          type="text"
          name="color"
          placeholder="Color"
          value={formData.color}
          onChange={handleChange}
        />

        <input
          type="text"
          name="price"
          placeholder="Price (e.g. $500)"
          value={formData.price}
          onChange={handleChange}
        />

        <input
          type="text"
          name="company"
          placeholder="Company"
          value={formData.company}
          onChange={handleChange}
        />

        <input
          type="text"
          name="model"
          placeholder="Model No."
          value={formData.model}
          onChange={handleChange}
        />

        <input
          type="date"
          name="productionDate"
          value={formData.productionDate}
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
