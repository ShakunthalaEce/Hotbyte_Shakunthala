import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { cartService } from "../../services/api";
import {
  removeItem,
  updateQuantity,
  clearCart,
  setCart,
} from "../../redux/cartSlice";

export default function Cart() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const user = useSelector((state) => state.auth.user);
  const token = useSelector((state) => state.auth.token);

  const cartItems = useSelector((state) => state.cart.items);
  const total = useSelector((state) => state.cart.total);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchCart = async () => {
      if (!user || !token) {
        navigate("/login");
        return;
      }

      try {
        const response = await cartService.getUserCart(user.userId, token);
        const data = response.data;

        const items = (data.cartItems || []).map((item) => ({
          cartItemId: item.cartItemId,
          name: item.name,
          price: item.price,
          quantity: item.quantity,
          imageUrl: item.imageUrl,
        }));

        dispatch(setCart(items));
        setError(null);
      } catch (err) {
        console.error("Failed to fetch cart data:", err);
        setError("Failed to load cart. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchCart();
  }, [user, token, dispatch, navigate]);

  const handleQuantityChange = async (cartItemId, delta) => {
    const item = cartItems.find((i) => i.cartItemId === cartItemId);
    if (!item) return;
    const newQuantity = Math.max(0, item.quantity + delta);

    try {
      await cartService.updateCartItem(
        user.userId,
        cartItemId,
        newQuantity,
        token
      );
      if (newQuantity === 0) {
        dispatch(removeItem(cartItemId));
      } else {
        dispatch(updateQuantity({ cartItemId, quantity: newQuantity }));
      }
    } catch (err) {
      console.error("Failed to update item quantity:", err);
      setError("Failed to update cart. Please try again.");
    }
  };

  const handleRemoveItem = async (cartItemId) => {
    try {
      await cartService.removeCartItem(user.userId, cartItemId, token);
      dispatch(removeItem(cartItemId));
    } catch (err) {
      console.error("Failed to remove item:", err);
      setError("Failed to remove item. Please try again.");
    }
  };

  const handleClearCart = async () => {
    try {
      await cartService.clearCart(user.userId, token);
      dispatch(clearCart());
    } catch (err) {
      console.error("Failed to clear cart:", err);
      setError("Failed to clear cart. Please try again.");
    }
  };

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center vh-100">
        <h4 className="text-secondary">Loading cart...</h4>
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
    <div className="container mt-4">
      <div className="row justify-content-center">
        <div className="col-lg-6 col-md-8">
          <button
            className="btn mb-3"
            style={{ backgroundColor: "#9B30FF", color: "#fff" }}
            onClick={() => navigate("/getallres")}
          >
            &larr; Back to Restaurants
          </button>

          <h3
            className="text-center mb-4"
            style={{ color: "#9B30FF", fontSize: "28px", fontWeight: "bold" }}
          >
            Cart
          </h3>

          {cartItems.length === 0 ? (
            <p className="text-center text-muted">Your cart is empty.</p>
          ) : (
            <>
              {cartItems.map((item) => (
                <div className="card mb-2 p-2 shadow-sm" key={item.cartItemId}>
                  <div className="row align-items-center g-2">
                    <div className="col-3">
                      <img
                        src={item.imageUrl}
                        alt={item.name}
                        className="img-fluid rounded"
                      />
                    </div>
                    <div className="col-5">
                      <h6 className="mb-1">{item.name}</h6>
                      <small className="text-muted">
                        ₹{(item.price * item.quantity).toFixed(2)}
                      </small>
                    </div>
                    <div className="col-4 d-flex align-items-center">
                      <button
                        className="btn btn-outline-secondary btn-sm"
                        onClick={() =>
                          handleQuantityChange(item.cartItemId, -1)
                        }
                      >
                        -
                      </button>
                      <span className="mx-2">{item.quantity}</span>
                      <button
                        className="btn btn-outline-secondary btn-sm"
                        onClick={() => handleQuantityChange(item.cartItemId, 1)}
                      >
                        +
                      </button>
                      <button
                        className="btn btn-danger btn-sm ms-2"
                        onClick={() => handleRemoveItem(item.cartItemId)}
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              ))}

              
              <div className="d-flex justify-content-between border-top pt-2 mt-2">
                <h6 style={{ color: "#9A4FCC" }}>Subtotal:</h6>
                <h6 style={{ color: "#9A4FCC" }}>₹{total.toFixed(2)}</h6>
              </div>

             
              <div className="d-flex mt-3 gap-2 justify-content-end">
                <button className="btn btn-danger" onClick={handleClearCart}>
                  Clear Cart
                </button>
                <button
                  className="btn"
                  style={{ backgroundColor: "#9B30FF", color: "white" }}
                  onClick={() => navigate("/checkout")}
                >
                  Proceed to Checkout
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
