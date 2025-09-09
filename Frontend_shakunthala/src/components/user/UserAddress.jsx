import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { addressService, decodeJwt } from "../../services/api";
import RegisterAddress from "./RegisterAddress";

export default function UserAddresses() {
  const navigate = useNavigate();
  const [addresses, setAddresses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showAddForm, setShowAddForm] = useState(false);

  const fetchAddresses = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem("userToken");
      if (!token) {
        navigate("/login");
        return;
      }
      const decoded = decodeJwt(token);
      const userId = decoded.userId;

      const res = await addressService.getUserAddresses(userId, token);
      console.log(res.data);
      setAddresses(res.data || []);
    } catch (err) {
      console.error("Failed to fetch addresses:", err);
      setError("Could not load addresses. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAddresses();
  }, []);

  if (loading) return <p className="text-center mt-5">Loading addresses...</p>;
  if (error) return <p className="text-danger text-center mt-5">{error}</p>;

  return (
    <div className="container my-5">
      <h2
        className="text-center pt-5 mb-4 fw-bold"
        style={{ color: "#9B30FF", fontSize: "30px" }}
      >
        My Addresses
      </h2>

      <button
        className="btn mb-4"
        style={{ backgroundColor: "#9B30FF", color: "#fff" }}
        onClick={() => setShowAddForm(!showAddForm)}
      >
        {showAddForm ? "Cancel" : "Add New Address"}
      </button>

      {showAddForm && (
        <div className="mb-4">
          <RegisterAddress
            onSuccess={() => {
              setShowAddForm(false);
              fetchAddresses();
            }}
          />
        </div>
      )}

      {addresses.length === 0 ? (
        <p className="text-center">No addresses found.</p>
      ) : (
        <div className="row">
          {addresses.map((addr) => (
            <div key={addr.address_id} className="col-md-6 mb-3">
              <div className="card p-3 shadow-sm">
                <p>
                  <strong>{addr.type}</strong>
                </p>
                <p>
                  {addr.address_line_1} {addr.address_line_2}
                </p>
                <p>
                  {addr.city}, {addr.state} - {addr.pincode}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
