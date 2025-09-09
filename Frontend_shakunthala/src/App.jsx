import React from "react";
import { Routes, Route } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";

import NavBar from "./components/NavBar";
import RegisterRestaurant from "./components/restaurant_owner/RegisterRestaurant";
import RegisterUser from "./components/user/RegisterUser";
import Login from "./components/Login";
import RegisterAddress from "./components/user/RegisterAddress";
import RegisterCategory from "./components/admin/RegisterCategory";
import Restaurant from "./components/restaurant/Restaurant";
import Cart from "./components/user/Cart";
import CheckOut from "./components/user/CheckOut";
import Body from "./components/Body";
import MenuItemsPage from "./components/restaurant/MenuItemsPage";
import RestaurantOwnerDashboard from "./components/restaurant_owner/RestaurantOwnerDashboard";
import AdminDashboard from "./components/admin/AdminDashboard";
import RegisterMenuItem from "./components/restaurant_owner/RegisterMenuItem";
import Orders from "./components/user/Orders";
import UserAddresses from "./components/user/UserAddress";

function App() {
  return (
    <>
      <NavBar />

      <div style={{ minHeight: "80vh", backgroundColor: "#f8f9fa" }}>
        <Routes>
          <Route path="/" element={<Body />} />
          <Route path="/regUser" element={<RegisterUser />} />
          <Route path="/regRes" element={<RegisterRestaurant />} />
          <Route path="/login" element={<Login />} />
          <Route path="/regAddress" element={<RegisterAddress />} />
          <Route path="/regCategory" element={<RegisterCategory />} />
          <Route path="/getallres" element={<Restaurant />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<CheckOut />} />
          <Route path="/orders" element={<Orders />} />
          <Route path="/getuseraddress" element={<UserAddresses />} />
          <Route path="/menu/:categoryId" element={<MenuItemsPage />} />
          <Route path="/owner-dashboard"element={<RestaurantOwnerDashboard />}/>
          <Route path="/register-restaurant" element={<RegisterRestaurant />} />
          <Route path="/register-menuitem" element={<RegisterMenuItem />} />
          <Route path="/admin-dashboard" element={<AdminDashboard />} />
          <Route path="/restaurant/:id" element={<Restaurant />} />
        </Routes>
      </div>

      <footer
        className="text-center py-3"
        style={{ backgroundColor: "#C47AFF", color: "#fff" }}
      >
        &copy; HotByte. All rights reserved.
      </footer>
    </>
  );
}

export default App;
