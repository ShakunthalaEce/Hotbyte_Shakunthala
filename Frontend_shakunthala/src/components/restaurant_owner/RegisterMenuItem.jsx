import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  decodeJwt,
  menuItemService,
  categoryService,
} from "../../services/api";
import foodImages from "../../assets/food/foodImages";

export default function RegisterMenuItem() {
  const navigate = useNavigate();
  const location = useLocation();
  const menuItemToEdit = location.state?.menuItemToEdit;

  const [formData, setFormData] = useState({
    name: "",
    cuisine_type: "",
    description: "",
    image_url: "",
    price: "",
    preparation_time: "",
    is_available: "",
    restaurant_id: "",
    category_id: "",
  });

  const [isUpdate, setIsUpdate] = useState(false);
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState(null);
  const [isSuccess, setIsSuccess] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    if (menuItemToEdit) {
      console.log("Menu Item to Edit: ", menuItemToEdit);
      console.log("Menu Item Res : ", menuItemToEdit.restaurant_id);
      setFormData({
        name: menuItemToEdit.name,
        cuisine_type: menuItemToEdit.cuisine_type,
        description: menuItemToEdit.description,
        image_url: menuItemToEdit.image_url,
        price: menuItemToEdit.price,
        preparation_time: menuItemToEdit.preparation_time,
        is_available: menuItemToEdit.is_available,
        restaurant_id: menuItemToEdit.restaurant_id,
        category_id: menuItemToEdit.category_id,
      });

      setIsUpdate(true);
    }
  }, [menuItemToEdit]);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const token = localStorage.getItem("userToken");
        const res = await categoryService.getAllCategories(token);
        console.log(res.data);
        setCategories(res.data);
      } catch (err) {
        console.error("Failed to fetch categories", err);
      }
    };

    fetchCategories();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    validateField(name, value);
  };

  const validateField = (name, value) => {
    let msg = "";
    switch (name) {
      case "name":
        if (value.trim().length < 3)
          msg = "Menu item name must be at least 3 characters";
        break;
      case "cuisine_type":
        if (!/^(VEG|NON-VEG|BOTH)$/i.test(value))
          msg = "Cuisine type must be VEG, NON-VEG, or BOTH";
        break;
      case "description":
        if (value.length > 255)
          msg = "Description should not exceed 255 characters";
        break;
      case "price":
        if (!isUpdate && (isNaN(value) || Number(value) <= 0))
          msg = "Price must be greater than 0";
        break;
      case "preparation_time":
        if (!/^[0-9]+\s?(minutes|min|hrs|hours)$/i.test(value))
          msg = "Format example: '30 minutes' or '1 hr'";
        break;
      case "is_available":
        if (!/^(YES|NO)$/i.test(value)) msg = "Availability must be YES or NO";
        break;
      case "restaurant_id":
        if (!value) msg = "Restaurant ID is required";
        break;
      case "category_id":
        if (!value) msg = "Please select a category";
        break;
      default:
        break;
    }
    setErrors((prev) => ({ ...prev, [name]: msg }));
  };

  const validateForm = () => {
    const newErrors = {};
    Object.keys(formData).forEach((key) => {
      validateField(key, formData[key]);
      if (errors[key]) newErrors[key] = errors[key];
    });
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage(null);
    setIsSuccess(false);

    if (!validateForm()) {
      setMessage("Please fix the form errors before submitting.");
      return;
    }

    const token = localStorage.getItem("userToken");
    if (!token) {
      setMessage("You must be logged in.");
      return;
    }

    setIsSubmitting(true);

    try {
      const menuData = {
        ...formData,
        cuisine_type: formData.cuisine_type.toUpperCase(),
        is_available: formData.is_available.toUpperCase(),
        price: Number(formData.price),
        restaurant_id: Number(formData.restaurant_id),
        category_id: Number(formData.category_id),
      };

      if (isUpdate) {
        await menuItemService.updateMenuItem(
          menuItemToEdit.menu_item_id,
          menuData,
          token
        );
        setMessage("Menu item updated successfully!");
      } else {
        await menuItemService.createMenuItem(
          Number(formData.restaurant_id),
          menuData,
          token
        );
        setMessage("Menu item added successfully!");
      }

      setIsSuccess(true);
      alert("Menu Item Updated Successfully!");
      navigate("/owner-dashboard");
    } catch (err) {
      console.error(err);
      setMessage(err.response?.data?.message || "Failed to submit menu item.");
      setIsSuccess(false);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="container py-4">
      <div className="row justify-content-center">
        <div className="col-md-6 col-lg-5">
          <div className="p-4 rounded shadow bg-white">
            <h3 className="text-center mb-4" style={{ color: "#C47AFF" }}>
              {isUpdate ? "Update Menu Item" : "Add Menu Item"}
            </h3>

            {message && (
              <div
                className={`alert ${
                  isSuccess ? "alert-success" : "alert-danger"
                } text-center`}
              >
                {message}
              </div>
            )}

            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label">NAME</label>
                <input
                  type="text"
                  className={`form-control ${errors.name ? "is-invalid" : ""}`}
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
                {errors.name && (
                  <div className="invalid-feedback">{errors.name}</div>
                )}
              </div>

              <div className="mb-3">
                <label className="form-label">CUISINE TYPE</label>
                <input
                  type="text"
                  className={`form-control ${
                    errors.cuisine_type ? "is-invalid" : ""
                  }`}
                  name="cuisine_type"
                  value={formData.cuisine_type}
                  onChange={handleChange}
                  required
                />
                {errors.cuisine_type && (
                  <div className="invalid-feedback">{errors.cuisine_type}</div>
                )}
              </div>

              <div className="mb-3">
                <label className="form-label">DESCRIPTION</label>
                <textarea
                  className={`form-control ${
                    errors.description ? "is-invalid" : ""
                  }`}
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                />
                {errors.description && (
                  <div className="invalid-feedback">{errors.description}</div>
                )}
              </div>

              <div className="mb-3">
                <label className="form-label">IMAGE</label>
                <select
                  className={`form-control ${
                    errors.image_url ? "is-invalid" : ""
                  }`}
                  name="image_url"
                  value={formData.image_url}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select an image</option>
                  {foodImages.map((item) => (
                    <option key={item.label} value={item.value}>
                      {item.label}
                    </option>
                  ))}
                </select>
                {errors.image_url && (
                  <div className="invalid-feedback">{errors.image_url}</div>
                )}
              </div>

              <div className="mb-3">
                <label className="form-label">PRICE</label>
                <input
                  type="number"
                  className={`form-control ${errors.price ? "is-invalid" : ""}`}
                  name="price"
                  value={formData.price}
                  onChange={handleChange}
                  required
                />
                {errors.price && (
                  <div className="invalid-feedback">{errors.price}</div>
                )}
              </div>

              <div className="mb-3">
                <label className="form-label">PREPARATION TIME</label>
                <input
                  type="text"
                  className={`form-control ${
                    errors.preparation_time ? "is-invalid" : ""
                  }`}
                  name="preparation_time"
                  value={formData.preparation_time}
                  onChange={handleChange}
                />
                {errors.preparation_time && (
                  <div className="invalid-feedback">
                    {errors.preparation_time}
                  </div>
                )}
              </div>

              <div className="mb-3">
                <label className="form-label">AVAILABLE (YES/NO)</label>
                <input
                  type="text"
                  className={`form-control ${
                    errors.is_available ? "is-invalid" : ""
                  }`}
                  name="is_available"
                  value={formData.is_available}
                  onChange={handleChange}
                  required
                />
                {errors.is_available && (
                  <div className="invalid-feedback">{errors.is_available}</div>
                )}
              </div>

              <div className="mb-3">
                <label className="form-label">RESTAURANT ID</label>
                <input
                  type="number"
                  className={`form-control ${
                    errors.restaurant_id ? "is-invalid" : ""
                  }`}
                  name="restaurant_id"
                  value={formData.restaurant_id}
                  onChange={handleChange}
                  required
                />
                {errors.restaurant_id && (
                  <div className="invalid-feedback">{errors.restaurant_id}</div>
                )}
              </div>

              <div className="mb-3">
                <label className="form-label">CATEGORY</label>
                <select
                  className={`form-select ${
                    errors.category_id ? "is-invalid" : ""
                  }`}
                  name="category_id"
                  value={formData.category_id}
                  onChange={handleChange}
                  required
                >
                  <option value="">-- Select Category --</option>
                  {categories.map((cat) => (
                    <option key={cat.category_id} value={cat.category_id}>
                      {cat.name}
                    </option>
                  ))}
                </select>
                {errors.category_id && (
                  <div className="invalid-feedback">{errors.category_id}</div>
                )}
              </div>

              <button
                type="submit"
                className="btn w-100"
                style={{ backgroundColor: "#C47AFF", color: "#fff" }}
                disabled={isSubmitting}
              >
                {isSubmitting
                  ? "Submitting..."
                  : isUpdate
                  ? "Update Item"
                  : "Add Item"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
