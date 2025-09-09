import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { addressService } from "../../services/api";
import "bootstrap/dist/css/bootstrap.min.css";

export default function RegisterAddress() {
  const navigate = useNavigate();
  const token = localStorage.getItem("userToken");
  const user = useSelector((state) => state.auth.user);

  const [formData, setFormData] = useState({
    addressLine1: "",
    addressLine2: "",
    city: "",
    state: "",
    pincode: "",
    type: "Home",
  });

  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });

    let msg = "";
    switch (name) {
      case "addressLine1":
        if (!value.trim()) msg = "Address Line 1 is required";
        break;
      case "city":
        if (!value.trim()) msg = "City is required";
        break;
      case "state":
        if (!value.trim()) msg = "State is required";
        break;
      case "pincode":
        if (!/^[0-9]{6}$/.test(value)) msg = "Enter a valid 6-digit pincode";
        break;
      default:
        break;
    }
    setErrors({ ...errors, [name]: msg });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      errors.addressLine1 ||
      errors.city ||
      errors.state ||
      errors.pincode ||
      !formData.addressLine1 ||
      !formData.city ||
      !formData.state ||
      !formData.pincode
    ) {
      alert("Please fix errors before submitting.");
      return;
    }

    try {
      await addressService.addAddress(user.userId, formData, token);
      navigate("/getallres");
    } catch (err) {
      console.error(err);
      setSubmitError("Failed to save address. Please try again.");
    }
  };

  return (
    <div
      className="d-flex justify-content-center align-items-center vh-85"
      style={{ backgroundColor: "#f8f9fa" }}
    >
      <div
        className="p-4 rounded shadow-lg"
        style={{
          width: "400px",
          backgroundColor: "#ffffff",
          border: "2px solid #C47AFF",
        }}
      >
        <h3 className="text-center mb-4" style={{ color: "#C47AFF" }}>
          Address Register
        </h3>

        {submitError && <p className="text-danger">{submitError}</p>}

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">Address Line 1</label>
            <input
              type="text"
              name="addressLine1"
              value={formData.addressLine1}
              onChange={handleChange}
              className={`form-control ${
                errors.addressLine1 ? "is-invalid" : ""
              }`}
              style={{ borderColor: "#C47AFF" }}
              placeholder="Enter address line 1"
              required
            />
            {errors.addressLine1 && (
              <div className="invalid-feedback">{errors.addressLine1}</div>
            )}
          </div>

          <div className="mb-3">
            <label className="form-label">Address Line 2</label>
            <input
              type="text"
              name="addressLine2"
              value={formData.addressLine2}
              onChange={handleChange}
              className="form-control"
              style={{ borderColor: "#C47AFF" }}
              placeholder="Enter address line 2 (optional)"
            />
          </div>

          <div className="mb-3">
            <label className="form-label">City</label>
            <input
              type="text"
              name="city"
              value={formData.city}
              onChange={handleChange}
              className={`form-control ${errors.city ? "is-invalid" : ""}`}
              style={{ borderColor: "#C47AFF" }}
              placeholder="Enter city"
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
              name="state"
              value={formData.state}
              onChange={handleChange}
              className={`form-control ${errors.state ? "is-invalid" : ""}`}
              style={{ borderColor: "#C47AFF" }}
              placeholder="Enter state"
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
              name="pincode"
              value={formData.pincode}
              onChange={handleChange}
              className={`form-control ${errors.pincode ? "is-invalid" : ""}`}
              style={{ borderColor: "#C47AFF" }}
              placeholder="Enter 6-digit pincode"
              required
            />
            {errors.pincode && (
              <div className="invalid-feedback">{errors.pincode}</div>
            )}
          </div>

          <div className="mb-3">
            <label className="form-label">Type</label>
            <select
              name="type"
              value={formData.type}
              onChange={handleChange}
              className="form-select"
              style={{ borderColor: "#C47AFF" }}
              required
            >
              <option value="Home">Home</option>
              <option value="Office">Office</option>
              <option value="Other">Other</option>
            </select>
          </div>

          <button
            type="submit"
            className="btn w-100"
            style={{ backgroundColor: "#C47AFF", color: "#fff" }}
          >
            Submit
          </button>
        </form>
      </div>
    </div>
  );
}
