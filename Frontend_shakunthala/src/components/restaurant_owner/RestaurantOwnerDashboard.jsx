
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  restaurantService,
  menuItemService,
  orderInfoService,
  decodeJwt,
  categoryService,
} from "../../services/api";

export default function RestaurantOwnerDashboard() {
  const navigate = useNavigate();
  const [restaurant, setRestaurant] = useState(null);
  const [menuItems, setMenuItems] = useState([]);
  const [showMenu, setShowMenu] = useState(false);
  const [orders, setOrders] = useState([]);
  const [showOrders, setShowOrders] = useState(false);

  const token = localStorage.getItem("userToken");

  
  useEffect(() => {
    const fetchRestaurant = async () => {
      try {
        const decoded = decodeJwt(token);
        const ownerId = decoded.userId;
        const res = await restaurantService.getRestaurantByOwnerId(
          ownerId,
          token
        );
        setRestaurant(res.data);
      } catch (err) {
        console.error("Failed to fetch restaurant", err);
      }
    };

    fetchRestaurant();
  }, [token]);

  
  const handleViewMenu = async () => {
    if (!restaurant) return;
    try {
      const res = await menuItemService.getRestaurantMenuItems(
        restaurant.restaurant_id,
        token
      );
      setMenuItems(res.data);
      setShowMenu(true);
    } catch (err) {
      console.error("Failed to fetch menu items", err);
    }
  };

  const handleDeleteMenuItem = async (menuItemId) => {
    if (!window.confirm("Are you sure you want to delete this menu item?"))
      return;
    try {
      await menuItemService.deleteMenuItem(menuItemId, token);
      setMenuItems(menuItems.filter((item) => item.menu_item_id !== menuItemId));
      alert("Menu item deleted successfully!");
    } catch (err) {
      console.error("Failed to delete menu item", err);
      alert("Failed to delete menu item");
    }
  };

  
  const handleUpdateMenuItem = (menuItem) => {
    navigate("/register-menuitem", { state: { menuItemToEdit: menuItem } });
  };

  
  const fetchRestaurantOrders = async () => {
    if (!restaurant) return;
    try {
      const res = await orderInfoService.getAllOrders(token);
     const restaurantOrders = res.data.filter(
  (order) => order.restaurantId === restaurant.restaurant_id
);
      setOrders(restaurantOrders);
      setShowOrders(true);
    } catch (err) {
      console.error("Failed to fetch orders", err);
    }
  };

  
  const handleUpdateOrderStatus = async (orderId, newStatus) => {
    try {
      await orderInfoService.updateOrderStatus(orderId, newStatus, token);
      setOrders((prevOrders) =>
        prevOrders.map((order) =>
          order.order_id === orderId ? { ...order, status: newStatus } : order
        )
      );
      alert("Order status updated successfully!");
    } catch (err) {
      console.error("Failed to update order status", err);
      alert("Failed to update order status");
    }
  };

  return (
    <div className="container mt-5">
     
      <div className="text-center">
        <h2 className="text-center mb-4 fw-bold" style={{ color: "#9B30FF" }}>Restaurant Owner Dashboard</h2>
        <p className="text-muted">Manage your restaurant, menu, and orders</p>
      </div>

     
      {restaurant && (
        <div className="card shadow-sm mt-4">
          <div className="card-body text-center">
            <h3 className="fw-semibold " style={{ color: "#9B30FF" }}>{restaurant.restaurant_name}</h3>
            <p>Your User ID is : {restaurant.userId}</p>
            <p>Your Restaurant ID is: {restaurant.restaurant_id}</p>

            <p>
              Status:{" "}
              <span
                className={`badge px-3 py-2 ${
                  restaurant.status === "APPROVED"
                    ? "bg-success"
                    : restaurant.status === "PENDING"
                    ? "bg-warning text-dark"
                    : "bg-danger"
                }`}
              >
                {restaurant.status}
              </span>
            </p>

            {restaurant.status !== "APPROVED" && (
              <p className="text-danger fw-semibold">
                Your restaurant must be approved by admin before you can manage
                menu items or orders.
              </p>
            )}
          </div>
        </div>
      )}

      
      <div className="d-flex justify-content-center gap-3 mt-4 flex-wrap">
        {(!restaurant || restaurant.status !== "APPROVED") && (
          <button
            className="btn text-center text-white mb-4 fw-bold " style={{ backgroundColor: "#9B30FF" }}
            onClick={() => navigate("/register-restaurant")}
          >
            Register Restaurant
          </button>
        )}

        <button
          className="btn btn-success px-4"
          disabled={!restaurant || restaurant.status !== "APPROVED"}
          onClick={() => navigate("/register-menuitem")}
        >
          Register Menu Item
        </button>

        <button
          className="btn btn-warning px-4"
          disabled={!restaurant || restaurant.status !== "APPROVED"}
          onClick={handleViewMenu}
        >
          View Menu Items
        </button>

        <button
          className="btn btn-info px-4"
          disabled={!restaurant || restaurant.status !== "APPROVED"}
          onClick={fetchRestaurantOrders}
        >
          View Orders
        </button>
      </div>

      
      {showMenu && (
        <div className="mt-5">
          <h4 className="text-center mb-3  " style={{ color: "#9B30FF" }}>
            Menu Items for {restaurant.restaurant_name}
          </h4>

          {menuItems.length > 0 ? (
            <ul className="list-group">
              {menuItems.map((item) => (
                <li
                  key={item.menu_item_id}
                  className="list-group-item d-flex justify-content-between align-items-center"
                >
                  <span>
                    <strong>{item.name}</strong> - ₹{item.price}
                  </span>
                  <div>
                    <button
                      className="btn btn-sm btn-info me-2"
                      onClick={() => handleUpdateMenuItem(item)}
                    >
                      Update
                    </button>
                    <button
                      className="btn btn-sm btn-danger"
                      onClick={() => handleDeleteMenuItem(item.menu_item_id)}
                    >
                      Delete
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-center text-muted mt-3">
              No menu items available for this restaurant.
            </p>
          )}
        </div>
      )}

      
      {showOrders && (
        <div className="mt-5">
          <h4 className="text-center mb-3" style={{ color: "#9B30FF" }}>
            Orders for {restaurant.restaurant_name}
          </h4>

          {orders.length > 0 ? (
            <ul className="list-group">
              {orders.map((order) => (
                <li
                  key={order.orderId}
                  className="list-group-item d-flex justify-content-between align-items-center"
                >
                  <span>
                    <strong>Order #{order.orderId}</strong> - Status:{" "}
                    {order.status}
                  </span>
                  <div>
                    {["PLACED", "PREPARING", "OUT_FOR_DELIVERY", "DELIVERED", "CANCELLED"].map(
                      (status) => (
                        <button
                          key={status}
                          className="btn btn-sm btn-info me-1"
                          disabled={order.status === status}
                          onClick={() =>
                            handleUpdateOrderStatus(order.orderId, status)
                          }
                        >
                          {status.replaceAll("_", " ")}
                        </button>
                      )
                    )}
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-center text-muted mt-3">
              No orders for this restaurant yet.
            </p>
          )}
        </div>
      )}
    </div>
  );
}
