import React from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  FaShoppingCart,
  FaUserCircle,
  FaUtensils,
  FaBox,
} from "react-icons/fa";
import { useSelector, useDispatch } from "react-redux";
import { logout } from "../redux/authSlice";

export default function NavBar() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const user = useSelector((state) => state.auth.user);

  const handleLogout = () => {
    dispatch(logout());
    navigate("/login");
  };

  return (
    <nav
      className="navbar navbar-expand-lg"
      style={{ backgroundColor: "#C47AFF" }}
    >
      <div className="container">
        <Link
          className="navbar-brand d-flex align-items-center fw-bold fs-4 text-white"
          to="/"
        >
          <FaUtensils className="me-2" /> HotByte
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto align-items-lg-center">
            {user ? (
              <>
                {user.role?.includes("RESTAURANT_OWNER") && (
                  <>
                    <li className="nav-item me-2">
                      <Link
                        className="nav-link text-white"
                        to="/owner-dashboard"
                      >
                        Dashboard
                      </Link>
                    </li>
                    
                  </>
                )}

                {user.role?.includes("ADMIN") && (
                  <li className="nav-item me-2">
                    <Link className="nav-link text-white" to="/admin-dashboard">
                      Admin Dashboard
                    </Link>
                  </li>
                )}

                {!user.role?.includes("RESTAURANT_OWNER") &&
                  !user.role?.includes("ADMIN") && (
                    <>
                      <li className="nav-item me-2">
                        <Link
                          className="nav-link text-white fw-bold  text-white"
                          to="/"
                        >
                          Home
                        </Link>
                      </li>
                      <li className="nav-item me-2">
                        <Link
                          className="nav-link text-white fw-bold  text-white"
                          to="/cart"
                        >
                          <FaShoppingCart className="me-1" /> Cart
                        </Link>
                      </li>
                      <li className="nav-item me-2">
                        <Link
                          className="nav-link text-white fw-bold  text-white"
                          to="/orders"
                        >
                          <FaBox className="me-1" /> Orders
                        </Link>
                      </li>
                      <li className="nav-item me-2">
                        <Link
                          className="nav-link text-white fw-bold  text-white"
                          to="/getuseraddress"
                        >
                          Manage Addresses
                        </Link>
                      </li>
                    </>
                  )}

                <li className="nav-item dropdown">
                  <button
                    className="btn btn-sm dropdown-toggle fw-bold text-white"
                    id="userMenu"
                    data-bs-toggle="dropdown"
                    aria-expanded="false"
                    style={{ background: "transparent", border: "none" }}
                  >
                    <FaUserCircle className="me-1" /> {user.sub}
                  </button>
                  <ul
                    className="dropdown-menu dropdown-menu-end shadow"
                    aria-labelledby="userMenu"
                  >
                    <li>
                      <button
                        className="dropdown-item text-danger"
                        onClick={handleLogout}
                      >
                        Logout
                      </button>
                    </li>
                  </ul>
                </li>
              </>
            ) : (
              <>
                <li className="nav-item me-2">
                  <Link
                    className="nav-link text-white  fw-bold  text-white "
                    to="/regUser"
                  >
                    Register
                  </Link>
                </li>
                <li className="nav-item">
                  <Link
                    className="nav-link text-white fw-bold  text-white"
                    to="/login"
                  >
                    Login
                  </Link>
                </li>
              </>
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
}
