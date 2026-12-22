import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { UserCircle, LogOut } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import "./Navbar.css";

function Navbar() {

  const navigate = useNavigate();

  const { user, logout, loading, authError } = useAuth();

  const [loggingOut, setLoggingOut] = useState(false);

  const handleLogout = async () => {
    setLoggingOut(true);

    try {
      const success = await logout();

      if (success) {
        navigate("/login", { replace: true });
      }
    } finally {
      setLoggingOut(false);
    }
  };

  return (
    <nav className="navbar">

      <div className="navbar-left">

        <Link to="/" className="navbar-logo">
          NETFLIX
        </Link>

        {user && (
          <div className="navbar-links">

            <Link to="/home">Home</Link>

            <Link to="/watch">Watch</Link>

          </div>
        )}

      </div>

      <div className="navbar-right">

        {loading ? (
          <span className="navbar-loading">
            Loading...
          </span>
        ) : user ? (

          <>
            <div className="navbar-profile">

              <UserCircle size={28} />

              <span>{user.name}</span>

            </div>

            <button
              className="navbar-logout"
              onClick={handleLogout}
              disabled={loggingOut}
            >
              <LogOut size={18} />

              {loggingOut ? "Logging out..." : "Logout"}

            </button>

          </>

        ) : (

          <>
            <Link
              to="/login"
              className="navbar-signin"
            >
              Sign In
            </Link>

            <Link
              to="/register"
              className="navbar-signup"
            >
              Sign Up
            </Link>
          </>

        )}

        {authError && (
          <span className="navbar-error" role="alert">
            {authError}
          </span>
        )}

      </div>

    </nav>
  );
}

export default Navbar;