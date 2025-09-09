import React, { useState, useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { categoryService } from "../../services/api";

export default function RegisterCategory({ category, onClose, onUpdate }) {
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    category_url: "",
  });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (category) {
      setFormData({
        name: category.name || "",
        description: category.description || "",
        category_url: category.category_url || "",
      });
    } else {
      setFormData({ name: "", description: "", category_url: "" });
    }
  }, [category]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });

    let msg = "";
    if (name === "name") {
      if (!value.trim()) msg = "Name is required";
      else if (value.trim().length < 3)
        msg = "Name must be at least 3 characters";
    } else if (name === "description") {
      if (!value.trim()) msg = "Description is required";
      else if (value.trim().length < 10)
        msg = "Description must be at least 10 characters";
    }
    setErrors({ ...errors, [name]: msg });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      errors.name ||
      errors.description ||
      !formData.name.trim() ||
      !formData.description.trim()
    ) {
      alert("Please fix errors before submitting.");
      return;
    }

    try {
      const token = localStorage.getItem("userToken");

      if (category) {
        
        const updatedCategory = { ...category, ...formData };
        await categoryService.updateCategory(
          category.category_id,
          updatedCategory,
          token
        );
        alert("Category updated successfully!");
        if (onUpdate) onUpdate(updatedCategory);
      } else {
        
        await categoryService.createCategory(formData, token);
        alert("Category added successfully!");
      }

      if (onClose) onClose(); 
    } catch (err) {
      console.error("Failed to submit category:", err);
      alert("Failed to submit category. Check console.");
    }
  };

  return (
    <div
      className="d-flex justify-content-center align-items-center vh-100"
      style={{ backgroundColor: "#f8f9fa" }}
    >
      <div
        className="p-4 rounded shadow-lg"
        style={{
          width: "400px",
          backgroundColor: "#fff",
          border: "2px solid #C47AFF",
        }}
      >
        <h3 className="text-center mb-4" style={{ color: "#C47AFF" }}>
          {category ? "Update Category" : "Add New Category"}
        </h3>
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">Name</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className={`form-control ${errors.name ? "is-invalid" : ""}`}
              style={{ borderColor: "#C47AFF" }}
              placeholder="Enter category name"
              required
            />
            {errors.name && (
              <div className="invalid-feedback">{errors.name}</div>
            )}
          </div>

          <div className="mb-3">
            <label className="form-label">Description</label>
            <input
              type="text"
              name="description"
              value={formData.description}
              onChange={handleChange}
              className={`form-control ${
                errors.description ? "is-invalid" : ""
              }`}
              style={{ borderColor: "#C47AFF" }}
              placeholder="Enter description"
              required
            />
            {errors.description && (
              <div className="invalid-feedback">{errors.description}</div>
            )}
          </div>

          <button
            type="submit"
            className="btn w-100"
            style={{ backgroundColor: "#C47AFF", color: "#fff" }}
          >
            {category ? "Update Category" : "Add Category"}
          </button>

          <button
            type="button"
            className="btn w-100 mt-2"
            style={{ backgroundColor: "#6c757d", color: "#fff" }}
            onClick={onClose}
          >
            Cancel
          </button>
        </form>
      </div>
    </div>
  );
}
