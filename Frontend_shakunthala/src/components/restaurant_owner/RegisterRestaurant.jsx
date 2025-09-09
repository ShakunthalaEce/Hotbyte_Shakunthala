import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  decodeJwt,
  restaurantService,
  categoryService,
} from "../../services/api";
import "bootstrap/dist/css/bootstrap.min.css";

export default function RegisterRestaurant() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    restaurant_name: "",
    phone_number: "",
    city: "",
    state: "",
    pincode: "",
    userId: "",
    categoryIds: [],
    status: "PENDING",
  });

  const [errors, setErrors] = useState({});
  const [isAuthorized, setIsAuthorized] = useState(false);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState(null);
  const [isSuccess, setIsSuccess] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [categories, setCategories] = useState([]);
  

  useEffect(() => {
    const checkAuthorization = () => {
      const token = localStorage.getItem("userToken");
      if (!token) {
        setIsAuthorized(false);
        setLoading(false);
        return;
      }

      const decoded = decodeJwt(token);
      const userRoles = decoded?.role || [];

      if (
        userRoles.includes("ADMIN") ||
        userRoles.includes("RESTAURANT_OWNER")
      ) {
        setIsAuthorized(true);
      } else {
        setIsAuthorized(false);
      }

      setLoading(false);
    };

    checkAuthorization();
  }, []);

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

  useEffect(() => {
  const token = localStorage.getItem("userToken");
  if (token) {
    const decoded = decodeJwt(token);
    const userIdFromToken = decoded?.userId || decoded?.id || decoded?.sub;

    setFormData((prev) => ({
      ...prev,
      userId: userIdFromToken, 
    }));
  }
}, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    validateField(name, value);
  };

  const validateField = (name, value) => {
    let msg = "";

    switch (name) {
      case "restaurant_name":
        if (value.trim().length < 3)
          msg = "Enter a valid restaurant name (min 3 characters)";
        break;
      case "phone_number":
        if (!/^[0-9]{10}$/.test(value))
          msg = "Enter a valid 10-digit phone number";
        break;
      case "city":
        if (value.trim().length < 2) msg = "City name is required";
        break;
      case "state":
        if (value.trim().length < 2) msg = "State name is required";
        break;
      case "pincode":
        if (!/^[0-9]{6}$/.test(value)) msg = "Enter a valid 6-digit pincode";
        break;
      case "userId":
        if (!value) msg = "User ID is required";
        break;
      case "categoryIds":
      if (!Array.isArray(value) || value.length === 0) {
        msg = "Select at least one category";
      }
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
      if (errors[key]) {
        newErrors[key] = errors[key];
      }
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
      setMessage("You must be logged in to register a restaurant.");
      return;
    }

    setIsSubmitting(true);
    try {
      const restaurantData = {
        ...formData,
        userId: Number(formData.userId),
        categoryIds: formData.categoryIds.map((id) => Number(id)),
        status: "PENDING",
      };

      await restaurantService.createRestaurant(restaurantData, token);

      setMessage("Restaurant registered successfully!");
      
      setIsSuccess(true);

      setFormData({
        restaurant_name: "",
        phone_number: "",
        city: "",
        state: "",
        pincode: "",
        userId: "",
        categoryIds: "",
        status: "PENDING",
      });
    } catch (error) {
      console.error("Registration failed:", error);
      const errorMessage =
        error.message || "Registration failed. Please check your data.";
      setMessage(errorMessage);
      setIsSuccess(false);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center vh-100 bg-light">
        <h4 className="text-muted">Loading...</h4>
      </div>
    );
  }

  if (!isAuthorized) {
    return (
      <div className="d-flex flex-column justify-content-center align-items-center vh-100 bg-light">
        <h3 className="text-danger mb-2">Access Denied</h3>
        <p className="text-muted">
          You do not have the required permissions to access this page.
        </p>
      </div>
    );
  }

  return (
    <div
      className="container-fluid py-4"
      style={{ backgroundColor: "#f8f9fa", minHeight: "100vh" }}
    >
      <div className="row justify-content-center">
        <div className="col-md-6 col-lg-5">
          <div
            className="p-4 rounded shadow-lg"
            style={{
              backgroundColor: "#ffffff",
              border: "2px solid #C47AFF",
              maxHeight: "90vh",
              overflowY: "auto",
            }}
          >
            <h3 className="text-center mb-4" style={{ color: "#C47AFF" }}>
              Register Restaurant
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
                <label className="form-label">Restaurant Name</label>
                <input
                  type="text"
                  className={`form-control ${
                    errors.restaurant_name ? "is-invalid" : ""
                  }`}
                  style={{ borderColor: "#C47AFF" }}
                  name="restaurant_name"
                  value={formData.restaurant_name}
                  onChange={handleChange}
                  required
                />
                {errors.restaurant_name && (
                  <div className="invalid-feedback">
                    {errors.restaurant_name}
                  </div>
                )}
              </div>

              <div className="mb-3">
                <label className="form-label">Phone Number</label>
                <input
                  type="tel"
                  className={`form-control ${
                    errors.phone_number ? "is-invalid" : ""
                  }`}
                  style={{ borderColor: "#C47AFF" }}
                  name="phone_number"
                  value={formData.phone_number}
                  onChange={handleChange}
                  required
                />
                {errors.phone_number && (
                  <div className="invalid-feedback">{errors.phone_number}</div>
                )}
              </div>

              <div className="mb-3">
                <label className="form-label">City</label>
                <input
                  type="text"
                  className={`form-control ${errors.city ? "is-invalid" : ""}`}
                  style={{ borderColor: "#C47AFF" }}
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                  required
                />
                {errors.city && (
                  <div className="invalid-feedback">{errors.city}</div>
                )}
              </div>

              <div className="mb-3">
                <label className="form-label">State</label>
                <input
                  type="text"
                  className={`form-control ${errors.state ? "is-invalid" : ""}`}
                  style={{ borderColor: "#C47AFF" }}
                  name="state"
                  value={formData.state}
                  onChange={handleChange}
                  required
                />
                {errors.state && (
                  <div className="invalid-feedback">{errors.state}</div>
                )}
              </div>

              <div className="mb-3">
                <label className="form-label">Pincode</label>
                <input
                  type="text"
                  className={`form-control ${
                    errors.pincode ? "is-invalid" : ""
                  }`}
                  style={{ borderColor: "#C47AFF" }}
                  name="pincode"
                  value={formData.pincode}
                  onChange={handleChange}
                  required
                />
                {errors.pincode && (
                  <div className="invalid-feedback">{errors.pincode}</div>
                )}
              </div>

             
              <div className="mb-3">
  <label className="form-label">Categories</label>
  <div className="d-flex flex-column" style={{ maxHeight: "200px", overflowY: "auto" }}>
    {categories.map((cat) => (
      <div className="form-check" key={cat.category_id}>
        <input
          className="form-check-input"
          type="checkbox"
          value={cat.category_id}
          id={`cat-${cat.category_id}`}
          checked={formData.categoryIds.includes(cat.category_id)}
          onChange={(e) => {
            const id = cat.category_id;
            setFormData((prev) => {
              const currentIds = prev.categoryIds;
              if (e.target.checked) {
               
                return { ...prev, categoryIds: [...currentIds, id] };
              } else {
                
                return {
                  ...prev,
                  categoryIds: currentIds.filter((cid) => cid !== id),
                };
              }
            });
          }}
        />
        <label className="form-check-label" htmlFor={`cat-${cat.category_id}`}>
          {cat.name}
        </label>
      </div>
    ))}
  </div>
  {errors.categoryIds && <div className="text-danger">{errors.categoryIds}</div>}
</div>
              <input type="hidden" name="status" value={formData.status} />

              <button
                type="submit"
                className="btn w-100"
                style={{ backgroundColor: "#C47AFF", color: "#fff" }}
                disabled={isSubmitting}
              >
                {isSubmitting ? "Registering..." : "Register"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
