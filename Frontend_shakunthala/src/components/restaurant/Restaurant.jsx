import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import { restaurantService, cartService } from "../../services/api";
import { useDispatch, useSelector } from "react-redux";
import { addItem } from "../../redux/cartSlice";

export default function Restaurant({ searchTerm }) {
  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedRestaurant, setSelectedRestaurant] = useState(null);

  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const auth = useSelector((state) => state.auth);

  useEffect(() => {
    const fetchRestaurants = async () => {
      try {
        setLoading(true);
        const response = await restaurantService.getAllRestaurants();
        setRestaurants(response.data);

        if (id) {
          const found = response.data.find(
            (r) => r.restaurant_id === parseInt(id)
          );
          setSelectedRestaurant(found || null);
        }

        setError(null);
      } catch (err) {
        console.error("Error fetching restaurants:", err);
        setError("Failed to fetch restaurants. Please try again later.");
      } finally {
        setLoading(false);
      }
    };
    fetchRestaurants();
  }, [id]);

  const handleAddToCart = async (item) => {
    if (!auth.token || !auth.user) {
      alert("Please login or register to add items to your cart.");
      return;
    }

    try {
      const userId = auth.user.userId;
      await cartService.addToCart(userId, item.menu_item_id, 1, auth.token);

      dispatch(
        addItem({
          cartItemId: item.menu_item_id,
          name: item.name,
          price: item.price,
          quantity: 1,
          imageUrl: item.image_url,
        })
      );

      alert(`Added "${item.name}" to cart!`);
    } catch (err) {
      console.error("Failed to add to cart:", err);
      alert("Failed to add item to cart.");
    }
  };

  if (loading)
    return <div className="container py-5 text-center">Loading...</div>;

  if (error)
    return (
      <div className="container py-5 text-center">
        <div className="alert alert-danger">{error}</div>
        <button
          className="btn mt-3"
          style={{ backgroundColor: "#C47AFF", color: "#fff" }}
          onClick={() => window.location.reload()}
        >
          Reload Page
        </button>
      </div>
    );

  if (!id) {
    const filteredRestaurants = restaurants.filter((restaurant) =>
      restaurant.restaurant_name
        .toLowerCase()
        .includes(searchTerm?.toLowerCase() || "")
    );

    return (
      <div className="container py-5">
        <h3 className="text-center mb-4 fw-bold" style={{ color: "#9B30FF" }}>
          Restaurants
        </h3>
        <div className="row">
          {filteredRestaurants.length > 0 ? (
            filteredRestaurants.map((restaurant) => (
              <div key={restaurant.restaurant_id} className="col-md-4 mb-4">
                <div
                  className="card shadow-lg h-100 border-0"
                  style={{
                    cursor: "pointer",
                    transition: "transform 0.3s, box-shadow 0.3s",
                    border: "2px solid #C47AFF",
                  }}
                  onClick={() =>
                    navigate(`/restaurant/${restaurant.restaurant_id}`)
                  }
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
                  <div className="card-body">
                    <h5
                      className="card-title fw-bold"
                      style={{ color: "#9B30FF" }}
                    >
                      {restaurant.restaurant_name}
                    </h5>
                    <p className="card-text text-muted">
                      {restaurant.city}, {restaurant.state} -{" "}
                      {restaurant.pincode}
                    </p>
                    <p className="card-text">
                      <i className="bi bi-telephone"></i>{" "}
                      {restaurant.phone_number}
                    </p>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <p className="text-center">No restaurants found.</p>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="container py-5">
      <button
        className="btn mb-4"
        style={{ backgroundColor: "#9B30FF", color: "#fff" }}
        onClick={() => navigate("/")}
      >
        Back to Restaurants
      </button>
      {selectedRestaurant ? (
        <>
          <h3 className="mb-3 fw-bold" style={{ color: "#9B30FF" }}>
            {selectedRestaurant.restaurant_name} - Menu
          </h3>
          {selectedRestaurant.menuItems.length > 0 ? (
            <div className="row">
              {selectedRestaurant.menuItems.map((item) => (
                <div key={item.menu_item_id} className="col-md-4 mb-4">
                  <div
                    className="card shadow-lg h-100 border-0"
                    style={{
                      border: "2px solid #C47AFF",
                      transition: "transform 0.3s, box-shadow 0.3s",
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
                      <div className="d-flex justify-content-between align-items-center">
                        <h5 className="card-title fw-bold">{item.name}</h5>
                        <span
                          className={`badge ${
                            item.is_available === "YES"
                              ? "bg-success"
                              : "bg-danger"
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
                        style={{
                          backgroundColor: "#9B30FF",
                          color: "#fff",
                        }}
                        onClick={() => handleAddToCart(item)}
                        disabled={item.is_available !== "YES"}
                      >
                        Add to Cart
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-center">No menu items available.</p>
          )}
        </>
      ) : (
        <p className="text-center">Restaurant not found.</p>
      )}
    </div>
  );
}
