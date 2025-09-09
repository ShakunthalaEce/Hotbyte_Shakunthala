import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { orderInfoService } from "../../services/api";

export default function Orders() {
  const navigate = useNavigate();
  const user = useSelector((state) => state.auth.user);
  const token = useSelector((state) => state.auth.token);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchOrders = async () => {
      if (!user || !token) {
        navigate("/login");
        return;
      }

      try {
        const res = await orderInfoService.getUserOrders(user.userId, token);
        setOrders(res.data || []);
      } catch (err) {
        console.error(err);
        setError("Failed to load orders. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, [user, token, navigate]);

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center vh-100">
        <h4 className="text-secondary">Loading orders...</h4>
      </div>
    );
  }

  if (error) {
    return (
      <div className="d-flex justify-content-center align-items-center vh-100">
        <h4 className="text-danger">{error}</h4>
      </div>
    );
  }

  return (
    <div className="container my-5">
      <button
        className="btn btn-secondary"
        onClick={() => navigate("/getallres")}
        style={{ backgroundColor: "#9B30FF", color: "#fff" }}
      >
        Back to Restaurants
      </button>
      <h1
        className="text-center text-purple fw-bold mb-4 "
        style={{ color: "#9B30FF", fontSize: "30px" }}
      >
        My Orders
      </h1>
      {orders.length === 0 ? (
        <div className="alert alert-info text-center">
          You have no orders yet.
        </div>
      ) : (
        <div className="row g-4">
          {orders.map((order) => (
            <div key={order.order_id} className="col-12 col-md-6">
              <div className="card shadow-sm p-3 rounded-4">
                <div className="d-flex justify-content-between mb-2">
                  <span className="fw-bold">Order</span>
                  <span
                    className={`badge ${
                      order.status === "DELIVERED"
                        ? "bg-success"
                        : order.status === "CANCELLED"
                        ? "bg-danger"
                        : "bg-warning text-dark"
                    }`}
                  >
                    {order.status}
                  </span>
                </div>
                <p className="mb-1">
                  <strong>Restaurant:</strong> {order.restaurantName || "N/A"}
                </p>
                <p className="mb-1">
                  <strong>Total:</strong> ₹{order.totalAmount?.toFixed(2) || 0}
                </p>
                <p className="mb-1 text-muted">
                  <strong>Ordered on:</strong>{" "}
                  {order.orderTime
                    ? new Date(order.orderTime).toLocaleString()
                    : "-"}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
      <div className="mt-4 text-center"></div>
    </div>
  );
}
