import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  userInfoService,
  restaurantService,
  orderInfoService,
  categoryService,
} from "../../services/api";
import RegisterCategory from "./RegisterCategory";

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [users, setUsers] = useState([]);
  const [restaurants, setRestaurants] = useState([]);
  const [orders, setOrders] = useState([]);
  const [categories, setCategories] = useState([]);
  const [showCategoryForm, setShowCategoryForm] = useState(false);
  const [editCategory, setEditCategory] = useState(null);

  const token = localStorage.getItem("userToken");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const usersRes = await userInfoService.getAllUsers(token);
        setUsers(usersRes.data);

        const restaurantsRes = await restaurantService.getAllRestaurants();
        setRestaurants(restaurantsRes.data);

        const ordersRes = await orderInfoService.getAllOrders(token);
        setOrders(ordersRes.data);

        const categoriesRes = await categoryService.getAllCategories();
        setCategories(categoriesRes.data);
      } catch (err) {
        console.error("Failed to fetch admin data:", err);
      }
    };

    fetchData();
  }, [token]);


  const handleDeleteCategory = async (categoryId) => {
    if (window.confirm("Are you sure you want to delete this category?")) {
      try {
        await categoryService.deleteCategory(categoryId, token);
        setCategories((prev) =>
          prev.filter((c) => c.category_id !== categoryId)
        );
        alert("Category Deleted Successfully!");
      } catch (err) {
        console.error("Failed to delete category:", err);
      }
    }
  };

  const handleDeleteUser = async (userId) => {
    if (window.confirm("Are you sure you want to delete this user?")) {
      try {
        await userInfoService.deleteUser(userId, token);
        setUsers((prev) => prev.filter((u) => u.userId !== userId));
        alert("User Deleted Successfully!");
      } catch (err) {
        console.error("Failed to delete user:", err);
      }
    }
  };

  const handleDeleteRestaurant = async (restaurantId) => {
    if (window.confirm("Are you sure you want to delete this restaurant?")) {
      try {
        await restaurantService.deleteRestaurant(restaurantId, token);
        setRestaurants((prev) =>
          prev.filter((r) => r.restaurant_id !== restaurantId)
        );
        alert("Restaurant Deleted Successfully!");
      } catch (err) {
        console.error("Failed to delete restaurant:", err);
      }
    }
  };


  const handleApproveRestaurant = async (restaurantId, status) => {
    try {
      await restaurantService.approveRestaurant(restaurantId, status, token);
      setRestaurants((prev) =>
        prev.map((r) =>
          r.restaurant_id === restaurantId ? { ...r, status } : r
        )
      );
      alert(`Restaurant ${status} successfully!`);
    } catch (err) {
      console.error("Failed to approve/reject restaurant:", err);
    }
  };

 
  const handleUpdateRestaurant = async (restaurant) => {
    const newName = prompt(
      "Enter new restaurant name:",
      restaurant.restaurant_name
    );
    if (newName !== null) {
      try {
        const updatedRestaurant = { ...restaurant, restaurant_name: newName };
        await restaurantService.updateRestaurant(
          restaurant.restaurant_id,
          updatedRestaurant,
          token
        );
        setRestaurants((prev) =>
          prev.map((r) =>
            r.restaurant_id === restaurant.restaurant_id ? updatedRestaurant : r
          )
        );
        alert("Restaurant Updated Successfully!");
      } catch (err) {
        console.error("Failed to update restaurant:", err);
      }
    }
  };

  return (
    <div className="container mt-5">
      <h2 className="text-center mb-4 fw-bold" style={{ color: "#9B30FF" }}>
        Admin Dashboard
      </h2>

  
      <div className="d-flex justify-content-center gap-3 mb-4">
        <button
          className="btn"
          style={{ backgroundColor: "#9B30FF", color: "#fff" }}
          onClick={() => {
            setEditCategory(null);
            setShowCategoryForm(!showCategoryForm);
          }}
        >
          {showCategoryForm ? "Hide Category Form" : "Add New Category"}
        </button>
      </div>

  
      {showCategoryForm && (
        <RegisterCategory
          category={editCategory}
          onClose={() => {
            setShowCategoryForm(false);
            setEditCategory(null);
          }}
          onUpdate={(updatedCategory) => {
            setCategories((prev) =>
              prev.map((c) =>
                c.category_id === updatedCategory.category_id
                  ? updatedCategory
                  : c
              )
            );
          }}
        />
      )}

      <div className="mt-4">
       
        <h4 style={{ color: "#9B30FF" }}>All Users</h4>
        <ul className="list-group mb-3">
          {users.map((user) => (
            <li
              key={user.userId}
              className="list-group-item d-flex justify-content-between align-items-center"
            >
              {user.name} ({user.email})
              <button
                className="btn btn-danger btn-sm"
                onClick={() => handleDeleteUser(user.user_id)}
              >
                Delete
              </button>
            </li>
          ))}
        </ul>

        
        <h4 style={{ color: "#9B30FF" }}>All Restaurants</h4>
        <ul className="list-group mb-3">
          {restaurants.map((rest) => (
            <li
              key={rest.restaurant_id}
              className="list-group-item d-flex justify-content-between align-items-center"
            >
              <div>
                {rest.restaurant_name}
                <span
                  className={`badge ms-2 ${
                    rest.status === "APPROVED"
                      ? "bg-success"
                      : rest.status === "REJECTED"
                      ? "bg-danger"
                      : "bg-warning text-dark"
                  }`}
                >
                  {rest.status}
                </span>
              </div>
              <div>
                {rest.status === "PENDING" && (
                  <>
                    <button
                      className="btn btn-success btn-sm me-2"
                      onClick={() =>
                        handleApproveRestaurant(rest.restaurant_id, "APPROVED")
                      }
                    >
                      Approve
                    </button>
                    <button
                      className="btn btn-secondary btn-sm me-2"
                      onClick={() =>
                        handleApproveRestaurant(rest.restaurant_id, "REJECTED")
                      }
                    >
                      Reject
                    </button>
                  </>
                )}
                <button
                  className="btn btn-warning btn-sm me-2"
                  onClick={() => handleUpdateRestaurant(rest)}
                >
                  Update
                </button>
                <button
                  className="btn btn-danger btn-sm"
                  onClick={() => handleDeleteRestaurant(rest.restaurant_id)}
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>

        
        <h4 style={{ color: "#9B30FF" }}>All Orders</h4>
        <ul className="list-group mb-3">
          {orders.map((order) => (
            <li key={order.order_id} className="list-group-item">
              Order #{order.order_id} - User: {order.userId} - Status:{" "}
              {order.status}
            </li>
          ))}
        </ul>

       
        <h4 style={{ color: "#9B30FF" }}>All Categories</h4>
        <ul className="list-group mb-3">
          {categories.map((category) => (
            <li
              key={category.category_id}
              className="list-group-item d-flex justify-content-between align-items-center"
            >
              {category.name} - {category.description}
              <div>
                <button
                  className="btn btn-warning btn-sm me-2"
                  onClick={() => {
                    setEditCategory(category);
                    setShowCategoryForm(true);
                  }}
                >
                  Update
                </button>
                <button
                  className="btn btn-danger btn-sm"
                  onClick={() => handleDeleteCategory(category.category_id)}
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
