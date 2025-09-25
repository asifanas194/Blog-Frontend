import React, { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import "./Nav.css";

const Nav = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const checkLogin = () => {
      const token = localStorage.getItem("token");
      setIsLoggedIn(!!token);
    };

    checkLogin();

    window.addEventListener("storage", checkLogin);
    return () => window.removeEventListener("storage", checkLogin);
  }, [location.pathname]);

  const handleLogout = () => {
    if (window.confirm("Are you sure you want to logout?")) {
      localStorage.removeItem("token");
      setIsLoggedIn(false);
      navigate("/login");
    }
  };

  return (
    <nav className="navbar">
      <div className="nav-logo">
        <Link to={isLoggedIn ? "/dashboard" : "/"}>MyBlog</Link>
      </div>

      <div className="nav-links">
        {!isLoggedIn ? (
          <>
            <Link to="/login" className="nav-btn">Login</Link>
            <Link to="/register" className="nav-btn register-btn">Register</Link>
          </>
        ) : (
          <>
            <Link to="/create-post" className="nav-btn create-btn">Create</Link>
            <Link to="/media-library" className="nav-btn media-btn">Media Library</Link>
            <button onClick={handleLogout} className="nav-btn logout-btn">Logout</button>
          </>
        )}
      </div>
    </nav>
  );
};

export default Nav;
