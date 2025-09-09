import React from "react";
import { useLocation, useParams, useNavigate } from "react-router-dom";
import { cartService, decodeJwt } from "../../services/api";

export default function MenuItemsPage() {
  const { state } = useLocation();
  const { categoryId } = useParams();
  const navigate = useNavigate();

  if (!state) {
    return <p>No menu items found for category {categoryId}.</p>;
  }

  const { menuItems, name } = state;

  const handleAddToCart = async (item) => {
    const token = localStorage.getItem("userToken");
    if (!token) {
      alert("Please login to add items to cart.");
      navigate("/login");
      return;
    }

    const decoded = decodeJwt(token);
    const userId = decoded?.userId || decoded?.id || decoded?.sub;

    try {
      await cartService.addToCart(userId, item.menu_item_id, 1, token);
      alert(`${item.name} added to cart!`);
    } catch (error) {
      console.error("Error adding to cart:", error);
      alert("Failed to add item to cart.");
    }
  };

  return (
    <div className="container py-5">
      <button
        className="btn mb-4"
        style={{ backgroundColor: "#9B30FF", color: "#fff" }}
        onClick={() => navigate("/")}
      >
        Back to Categories
      </button>

      <h3 className="mb-3 fw-bold" style={{ color: "#9B30FF" }}>
        {name} - Menu Items
      </h3>

      <div className="row">
        {menuItems.length > 0 ? (
          menuItems.map((item) => (
            <div key={item.menu_item_id} className="col-md-4 mb-4">
              <div
                className="card shadow-lg h-100 border-0"
                style={{
                  border: "2px solid #C47AFF",
                  transition: "transform 0.3s, box-shadow 0.3s",
                  cursor: "pointer",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "scale(1.03)";
                  e.currentTarget.style.boxShadow =
                    "0px 6px 18px rgba(0,0,0,0.2)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "scale(1)";
                  e.currentTarget.style.boxShadow =
                    "0px 4px 12px rgba(0,0,0,0.1)";
                }}
              >
                <img
                  src={item.image_url}
                  alt={item.name}
                  className="card-img-top"
                  style={{ height: "180px", objectFit: "cover" }}
                />
                <div className="card-body">
                  <div className="d-flex justify-content-between align-items-center mb-2">
                    <h5 className="card-title fw-bold">{item.name}</h5>
                    <span
                      className={`badge ${
                        item.is_available === "YES" ? "bg-success" : "bg-danger"
                      }`}
                    >
                      {item.is_available}
                    </span>
                  </div>
                  <p className="card-text text-muted">{item.description}</p>
                  <p className="card-text">
                    <b>₹{item.price}</b> • {item.preparation_time}
                  </p>
                  <button
                    className="btn w-100"
                    style={{ backgroundColor: "#9B30FF", color: "#fff" }}
                    onClick={() => handleAddToCart(item)}
                    disabled={item.is_available !== "YES"}
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))
        ) : (
          <p className="text-center">No items available in this category.</p>
        )}
      </div>
    </div>
  );
}
