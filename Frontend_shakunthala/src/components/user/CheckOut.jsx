import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  decodeJwt,
  cartService,
  userInfoService,
  orderInfoService,
  addressService,
} from "../../services/api";
import { useDispatch } from "react-redux";
import { clearCart as clearCartRedux } from "../../redux/cartSlice";

export default function CheckOut() {
  const navigate = useNavigate();
  const [cartItems, setCartItems] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const dispatch = useDispatch();

  const [addresses, setAddresses] = useState([]);
  const [selectedAddress, setSelectedAddress] = useState("");
  const [newAddress, setNewAddress] = useState("");

  useEffect(() => {
    const fetchCart = async () => {
      try {
        const token = localStorage.getItem("userToken");
        if (!token) return navigate("/login");

        const decoded = decodeJwt(token);
        const userId = decoded.userId;

        const response = await cartService.getUserCart(userId, token);
        const data = response.data;

        if (!data.cartItems || data.cartItems.length === 0) {
          setCartItems([]);
          setTotal(0);
          setLoading(false);
          return;
        }

        const restaurantIds = [
          ...new Set(data.cartItems.map((item) => item.restaurantId)),
        ];
        if (restaurantIds.length > 1) {
          setError("All items in the cart must be from the same restaurant.");
          setLoading(false);
          return;
        }

        setCartItems(data.cartItems);
        const cartTotal = data.cartItems.reduce(
          (sum, item) => sum + item.price * item.quantity,
          0
        );
        setTotal(cartTotal);
      } catch (err) {
        console.error("Failed to fetch cart data:", err);
        setError("Failed to load cart. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchCart();
  }, [navigate]);

  useEffect(() => {
    const fetchAddresses = async () => {
      try {
        const token = localStorage.getItem("userToken");
        const decoded = decodeJwt(token);
        const userId = decoded.userId;

        const res = await addressService.getUserAddresses(userId, token);
        setAddresses(res.data || []);
        if (res.data.length > 0) setSelectedAddress(res.data[0].address_id);
      } catch (err) {
        console.error("Failed to fetch addresses:", err);
      }
    };

    fetchAddresses();
  }, []);

  const handlePlaceOrder = async () => {
    try {
      const token = localStorage.getItem("userToken");
      const decoded = decodeJwt(token);
      const userId = decoded.userId;

      let shippingAddressId = selectedAddress;
      if (!shippingAddressId && newAddress) {
        const res = await userInfoService.addUserAddress(
          userId,
          { addressLine1: newAddress },
          token
        );
        shippingAddressId = res.data.addressId;
      }

      if (!shippingAddressId) {
        alert("Please select or enter a delivery address.");
        return;
      }

      const restaurantId = cartItems[0].restaurantId;

      const orderDto = {
        status: "PLACED",
        restaurant_id: restaurantId,
        shipping_address_id: shippingAddressId,
      };

      await orderInfoService.placeOrder(userId, orderDto, token);
      await cartService.clearCart(userId, token);

      dispatch(clearCartRedux());
      alert("Order placed successfully!");
      navigate("/orders");
    } catch (err) {
      console.error("Failed to place order:", err);
      alert("Failed to place order. Please try again.");
    }
  };

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center vh-100">
        <h4 className="text-secondary">Loading checkout...</h4>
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
      <div className="card shadow rounded-4 p-4">
        <h1 className="text-center text-purple fw-bold mb-4">Checkout</h1>

        <h5 className="mb-3">Review Your Cart</h5>
        {cartItems.map((item) => (
          <div
            key={item.cartItemId}
            className="d-flex justify-content-between align-items-center mb-2 p-2 bg-light rounded-3"
          >
            <div>
              {item.name} x {item.quantity}
            </div>
            <div>₹{(item.price * item.quantity).toFixed(2)}</div>
          </div>
        ))}

        <div className="d-flex justify-content-between fw-bold mt-3 border-top pt-2">
          <span>Total:</span>
          <span>₹{total.toFixed(2)}</span>
        </div>

        <div className="mb-3 mt-4">
          <label className="form-label fw-bold">Select Delivery Address</label>
          <select
            className="form-select mb-2"
            value={selectedAddress}
            onChange={(e) => setSelectedAddress(e.target.value)}
          >
            <option value="">-- Select Address --</option>
            {addresses.map((addr) => (
              <option key={addr.address_id} value={addr.address_id}>
                {addr.address_line_1},{addr.address_line_2}, {addr.city},{" "}
                {addr.pincode}
              </option>
            ))}
          </select>

          <label className="form-label fw-bold mt-2">
            Or Enter New Address
          </label>
          <textarea
            className="form-control"
            rows="3"
            placeholder="Enter your delivery address"
            value={newAddress}
            onChange={(e) => setNewAddress(e.target.value)}
          ></textarea>
        </div>

        <button
          className="btn btn-success w-100 fw-bold"
          onClick={handlePlaceOrder}
          disabled={cartItems.length === 0}
        >
          Pay ₹{total.toFixed(2)}
        </button>

        <button
          className="btn btn-secondary w-100 mt-2"
          onClick={() => navigate("/cart")}
        >
          Back to Cart
        </button>
      </div>
    </div>
  );
}
