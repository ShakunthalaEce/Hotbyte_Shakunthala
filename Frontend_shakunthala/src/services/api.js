import axios from "axios";

const BASE_URL = "http://localhost:8080/api";

const decodeJwt = (token) => {
  if (!token) return null;

  try {
    const base64Url = token.split(".")[1];
    const base64 = base64Url.replace(/-/g, "+").replace(/_/g, "/");
    const jsonPayload = decodeURIComponent(
      atob(base64)
        .split("")
        .map(function (c) {
          return "%" + ("00" + c.charCodeAt(0).toString(16)).slice(-2);
        })
        .join("")
    );
    return JSON.parse(jsonPayload);
  } catch (e) {
    console.error("Failed to decode JWT:", e);
    return null;
  }
};

const handleResponse = (responseData) => {
  if (typeof responseData === "string" && responseData.startsWith("ey")) {
    return responseData;
  }
  if (responseData && typeof responseData === "object") {
    if (responseData.token) return responseData.token;
    if (responseData.jwt) return responseData.jwt;
    if (responseData.accessToken) return responseData.accessToken;
  }
  return null;
};

export const userInfoService = {
  updateUser: (userId, userData, token) =>
    axios.put(`${BASE_URL}/userInfo/update/${userId}`, userData, {
      headers: { Authorization: `Bearer ${token}` },
    }),
  registerUser: (userData) =>
    axios.post(`${BASE_URL}/userInfo/register`, userData),
  getUser: (userId, token) =>
    axios.get(`${BASE_URL}/userInfo/get/${userId}`, {
      headers: { Authorization: `Bearer ${token}` },
    }),
  getAllUsers: (token) =>
    axios.get(`${BASE_URL}/userInfo/all`, {
      headers: { Authorization: `Bearer ${token}` },
    }),
  deleteUser: (userId, token) =>
    axios.delete(`${BASE_URL}/userInfo/delete/${userId}`, {
      headers: { Authorization: `Bearer ${token}` },
    }),
};

export const restaurantService = {
  updateRestaurant: (restaurantId, data, token) =>
    axios.put(`${BASE_URL}/restaurant/update/${restaurantId}`, data, {
      headers: { Authorization: `Bearer ${token}` },
    }),
  createRestaurant: (data, token) =>
    axios.post(`${BASE_URL}/restaurant/create`, data, {
      headers: { Authorization: `Bearer ${token}` },
    }),
  getRestaurant: (restaurantId) =>
    axios.get(`${BASE_URL}/restaurant/get/${restaurantId}`),
  getAllRestaurants: () => axios.get(`${BASE_URL}/restaurant/all`),
  deleteRestaurant: (restaurantId, token) =>
    axios.delete(`${BASE_URL}/restaurant/delete/${restaurantId}`, {
      headers: { Authorization: `Bearer ${token}` },
    }),
  getRestaurantByOwnerId: (ownerId, token) =>
    axios.get(`${BASE_URL}/restaurant/owner/${ownerId}`, {
      headers: { Authorization: `Bearer ${token}` },
    }),
  approveRestaurant: (restaurantId, status, token) =>
    axios.put(
      `${BASE_URL}/restaurant/approve/${restaurantId}`,
      { status },
      {
        headers: { Authorization: `Bearer ${token}` },
      }
    ),
};

export const orderInfoService = {
  updateOrderStatus: (orderId, status, token) =>
    axios.put(`${BASE_URL}/orderInfo/status/${orderId}/${status}`, null, {
      headers: { Authorization: `Bearer ${token}` },
    }),
  placeOrder: (userId, orderData, token) =>
    axios.post(`${BASE_URL}/orderInfo/place/${userId}`, orderData, {
      headers: { Authorization: `Bearer ${token}` },
    }),
  getUserOrders: (userId, token) =>
    axios.get(`${BASE_URL}/orderInfo/user/${userId}`, {
      headers: { Authorization: `Bearer ${token}` },
    }),
  getOrder: (orderId, userId, token) =>
    axios.get(`${BASE_URL}/orderInfo/get/${orderId}/${userId}`, {
      headers: { Authorization: `Bearer ${token}` },
    }),

  getAllOrders: (token) =>
    axios.get(`${BASE_URL}/orderInfo/all`, {
      headers: { Authorization: `Bearer ${token}` },
    }),
};

export const menuItemService = {
  updateMenuItem: (menuItemId, data, token) =>
    axios.put(`${BASE_URL}/menuItem/update/${menuItemId}`, data, {
      headers: { Authorization: `Bearer ${token}` },
    }),
  createMenuItem: (restaurantId, data, token) =>
    axios.post(`${BASE_URL}/menuItem/create/${restaurantId}`, data, {
      headers: { Authorization: `Bearer ${token}` },
    }),
  getRestaurantMenuItems: (restaurantId, token) =>
    axios.get(`${BASE_URL}/menuItem/restaurant/${restaurantId}`, {
      headers: { Authorization: `Bearer ${token}` },
    }),
  getMenuItem: (menuItemId) =>
    axios.get(`${BASE_URL}/menuItem/get/${menuItemId}`),
  getCategoryItems: (categoryId) =>
    axios.get(`${BASE_URL}/menuItem/category/${categoryId}`),
  deleteMenuItem: (menuItemId, token) =>
    axios.delete(`${BASE_URL}/menuItem/delete/${menuItemId}`, {
      headers: { Authorization: `Bearer ${token}` },
    }),
};

export const categoryService = {
  updateCategory: (categoryId, data, token) =>
    axios.put(`${BASE_URL}/category/update/${categoryId}`, data, {
      headers: { Authorization: `Bearer ${token}` },
    }),
  createCategory: (data, token) =>
    axios.post(`${BASE_URL}/category/create`, data, {
      headers: { Authorization: `Bearer ${token}` },
    }),
  getAllCategories: () => axios.get(`${BASE_URL}/category/all`),
  deleteCategory: (categoryId, token) =>
    axios.delete(`${BASE_URL}/category/delete/${categoryId}`, {
      headers: { Authorization: `Bearer ${token}` },
    }),
};

export const cartService = {
  updateCartItem: (userId, cartItemId, quantity, token) =>
    axios.put(
      `${BASE_URL}/cart/update/${userId}/${cartItemId}/${quantity}`,
      null,
      {
        headers: { Authorization: `Bearer ${token}` },
      }
    ),
  addToCart: (userId, menuItemId, quantity, token) =>
    axios.post(
      `${BASE_URL}/cart/add/${userId}/${menuItemId}/${quantity}`,
      null,
      {
        headers: { Authorization: `Bearer ${token}` },
      }
    ),
  getUserCart: (userId, token) =>
    axios.get(`${BASE_URL}/cart/user/${userId}`, {
      headers: { Authorization: `Bearer ${token}` },
    }),
  removeCartItem: (userId, cartItemId, token) =>
    axios.delete(`${BASE_URL}/cart/remove/${userId}/${cartItemId}`, {
      headers: { Authorization: `Bearer ${token}` },
    }),
  clearCart: (userId, token) =>
    axios.delete(`${BASE_URL}/cart/clear/${userId}`, {
      headers: { Authorization: `Bearer ${token}` },
    }),
};

export const addressService = {
  updateAddress: (addressId, userId, data, token) =>
    axios.put(`${BASE_URL}/address/update/${addressId}/${userId}`, data, {
      headers: { Authorization: `Bearer ${token}` },
    }),
  addAddress: (userId, data, token) =>
    axios.post(`${BASE_URL}/address/add/${userId}`, data, {
      headers: { Authorization: `Bearer ${token}` },
    }),
  getUserAddresses: (userId, token) =>
    axios.get(`${BASE_URL}/address/user/${userId}`, {
      headers: { Authorization: `Bearer ${token}` },
    }),
  deleteAddress: (addressId, userId, token) =>
    axios.delete(`${BASE_URL}/address/delete/${addressId}/${userId}`, {
      headers: { Authorization: `Bearer ${token}` },
    }),
};

export const cartItemService = {
  addCartItem: (data, token) =>
    axios.post(`${BASE_URL}/cartItem/add`, data, {
      headers: { Authorization: `Bearer ${token}` },
    }),
  getAllCartItems: (token) =>
    axios.get(`${BASE_URL}/cartItem/all`, {
      headers: { Authorization: `Bearer ${token}` },
    }),
};

export const authService = {
  authenticate: (authData) =>
    axios.post(`${BASE_URL}/auth/authenticate`, authData),
};

export const orderItemService = {
  getOrderItems: (orderId, token) =>
    axios.get(`${BASE_URL}/orderItem/order/${orderId}`, {
      headers: { Authorization: `Bearer ${token}` },
    }),
  getOrderItem: (orderItemId, token) =>
    axios.get(`${BASE_URL}/orderItem/get/${orderItemId}`, {
      headers: { Authorization: `Bearer ${token}` },
    }),
};

export { decodeJwt, handleResponse };
