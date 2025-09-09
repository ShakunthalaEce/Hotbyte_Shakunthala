import React, { useState } from "react";
import { decodeJwt } from "../services/api";
import { useDispatch } from "react-redux";
import { setCredentials, logout } from "../redux/authSlice";
import { useNavigate } from "react-router-dom";

const BASE_URL = "http://localhost:8080/api";

const apiRequest = async (url, method, data = null, token = null) => {
  const headers = { "Content-Type": "application/json" };
  if (token) headers["Authorization"] = `Bearer ${token}`;

  const config = { method, headers };
  if (data) config.body = JSON.stringify(data);

  try {
    const response = await fetch(url, config);
    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(
        errorData.message || `HTTP error! status: ${response.status}`
      );
    }
    return await response.text();
  } catch (error) {
    console.error(`API request failed: ${error.message}`);
    throw error;
  }
};

export const authService = {
  authenticate: (authData) =>
    apiRequest(`${BASE_URL}/auth/authenticate`, "POST", authData),
};

const handleResponse = (responseData) => {
  if (typeof responseData === "string" && responseData.startsWith("ey"))
    return responseData;
  if (responseData && typeof responseData === "object") {
    return (
      responseData.token || responseData.jwt || responseData.accessToken || null
    );
  }
  return null;
};

export default function Login() {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState({ text: "", type: "" });
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleLogout = () => {
    localStorage.removeItem("userToken");
    dispatch(logout());
    setMessage({ text: "You have been logged out.", type: "success" });
    navigate("/login");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setMessage({ text: "Logging in...", type: "info" });

    try {
      const responseData = await authService.authenticate(formData);
      const token = handleResponse(responseData);

      if (token) {
        localStorage.setItem("userToken", token);
        const decodedToken = decodeJwt(token);

        dispatch(setCredentials({ token, user: decodedToken }));

        setMessage({ text: "Login successful!", type: "success" });

        if (decodedToken?.role?.includes("RESTAURANT_OWNER")) {
          navigate("/owner-dashboard");
        } else if (decodedToken?.role?.includes("ADMIN")) {
          navigate("/admin-dashboard");
        } else {
          navigate("/"); 
        }
      } else {
        throw new Error("Authentication successful, but token not found.");
      }
    } catch (error) {
      console.error("Login failed:", error);
      setMessage({ text: `Login failed. ${error.message}`, type: "danger" });
    } finally {
      setIsSubmitting(false);
    }
  };
  return (
    <div className="d-flex justify-content-center align-items-center vh-100 bg-light p-4">
      <div
        className="p-4 rounded shadow-lg"
        style={{
          width: "380px",
          backgroundColor: "#ffffff",
          border: "2px solid #C47AFF",
        }}
      >
        <h3 className="text-center mb-4" style={{ color: "#C47AFF" }}>
          Login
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
            <label className="form-label">Email</label>
            <input
              type="email"
              className="form-control"
              style={{ borderColor: "#C47AFF" }}
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Password</label>
            <input
              type="password"
              className="form-control"
              style={{ borderColor: "#C47AFF" }}
              name="password"
              value={formData.password}
              onChange={handleChange}
              required
            />
          </div>

          <button
            type="submit"
            className={`btn btn-primary w-100 ${
              isSubmitting ? "disabled" : ""
            }`}
            style={{
              backgroundColor: "#C47AFF",
              borderColor: "#C47AFF",
              color: "#fff",
            }}
            disabled={isSubmitting}
          >
            {isSubmitting ? "Logging in..." : "Login"}
          </button>
        </form>
      </div>
    </div>
  );
}

