import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { userInfoService } from "../../services/api";

export default function RegisterUser() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    phoneNumber: "",
    role: "USER",
  });

  const navigate = useNavigate();
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState({ text: "", type: "" });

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
          msg = "Enter a valid name (min 3 characters)";
        break;
      case "email":
        if (!/\S+@\S+\.\S+/.test(value)) msg = "Enter a valid email";
        break;
      case "password":
        if (value.length < 6) msg = "Password must be at least 6 characters";
        break;
      case "phoneNumber":
        if (!/^[0-9]{10}$/.test(value))
          msg = "Enter a valid 10-digit phone number";
        break;
      default:
        break;
    }
    setErrors((prev) => ({ ...prev, [name]: msg }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formHasErrors = Object.values(errors).some((err) => err !== "");
    if (formHasErrors) {
      setMessage({
        text: "Please fix form errors before submitting.",
        type: "danger",
      });
      return;
    }

    setIsSubmitting(true);
    setMessage({ text: "Registering...", type: "info" });

    try {
      const registrationResponse = await userInfoService.registerUser(formData);
      console.log("Registration successful:", registrationResponse);
      setMessage({
        text: "Registration successful! Redirecting to login...",
        type: "success",
      });
      setTimeout(() => {
        navigate("/login");
      }, 2000);
    } catch (error) {
      console.error("Registration failed:", error);
      setMessage({
        text: `Registration failed. ${error.message}`,
        type: "danger",
      });
    } finally {
      setIsSubmitting(false);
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
          width: "380px",
          backgroundColor: "#ffffff",
          border: "2px solid #C47AFF",
        }}
      >
        <h3 className="text-center mb-4" style={{ color: "#C47AFF" }}>
          Register
        </h3>
        {message.text && (
          <div
            className={`alert text-center alert-${message.type}`}
            role="alert"
          >
            {message.text}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">Name</label>
            <input
              type="text"
              className={`form-control ${errors.name ? "is-invalid" : ""}`}
              style={{ borderColor: "#C47AFF" }}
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
            <label className="form-label">Email</label>
            <input
              type="email"
              className={`form-control ${errors.email ? "is-invalid" : ""}`}
              style={{ borderColor: "#C47AFF" }}
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
            />
            {errors.email && (
              <div className="invalid-feedback">{errors.email}</div>
            )}
          </div>

          <div className="mb-3">
            <label className="form-label">Password</label>
            <input
              type="password"
              className={`form-control ${errors.password ? "is-invalid" : ""}`}
              style={{ borderColor: "#C47AFF" }}
              name="password"
              value={formData.password}
              onChange={handleChange}
              required
              minLength={6}
            />
            {errors.password && (
              <div className="invalid-feedback">{errors.password}</div>
            )}
          </div>

          <div className="mb-3">
            <label className="form-label">Phone Number</label>
            <input
              type="tel"
              className={`form-control ${
                errors.phoneNumber ? "is-invalid" : ""
              }`}
              style={{ borderColor: "#C47AFF" }}
              name="phoneNumber"
              value={formData.phoneNumber}
              onChange={handleChange}
              required
            />
            {errors.phoneNumber && (
              <div className="invalid-feedback">{errors.phoneNumber}</div>
            )}
          </div>

          <div className="mb-3">
            <label className="form-label">Role</label>
            <select
              className="form-select"
              style={{ borderColor: "#C47AFF" }}
              name="role"
              value={formData.role}
              onChange={handleChange}
              required
            >
              <option value="RESTAURANT_OWNER">Restaurant Owner</option>
              <option value="USER">User</option>
              <option value="ADMIN">Admin</option>
            </select>
          </div>

          <button
            type="submit"
            className={`btn w-100 ${isSubmitting ? "disabled" : ""}`}
            style={{ backgroundColor: "#C47AFF", color: "#fff" }}
            disabled={isSubmitting}
          >
            {isSubmitting ? "Registering..." : "Submit"}
          </button>
        </form>
        <div className="text-center mt-3">
          <Link to="/login" style={{ color: "#C47AFF" }}>
            Already have an account? Login here
          </Link>
        </div>
      </div>
    </div>
  );
}
