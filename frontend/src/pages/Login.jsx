import React, { useState } from "react";
import {
  Link,
  useNavigate,
  useLocation
} from "react-router-dom";

import { loginUser } from "../services/authApi";
import { useAuth } from "../context/AuthContext";
import "./Auth.css";

function Login() {

  const navigate = useNavigate();
  const location = useLocation();

  const { setUser, loading: authLoading } = useAuth();

  const [formData, setFormData] = useState({
    email: "",
    password: ""
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const successMessage = location.state?.message;

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSubmit = async (e) => {

    e.preventDefault();
    setError("");
    setLoading(true);

    try {

      const data = await loginUser(formData);

      if (data.success) {

        setUser(data.user);

        navigate("/home", { replace: true });

      } else {
        setError(data.message || "Login failed");
      }

    } catch (err) {

      setError(
        err.response?.data?.message ||
        "Login failed. Please try again."
      );

    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">

      <div className="auth-card">

        <h1>Sign In</h1>

        <p className="auth-subtitle">
          Welcome back! Sign in to continue watching.
        </p>

        {successMessage && !error && (
          <div className="auth-success">
            {successMessage}
          </div>
        )}

        {error && (
          <div className="auth-error">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>

          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={formData.email}
            onChange={handleChange}
            autoComplete="email"
            required
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            autoComplete="current-password"
            required
          />

          <button
            type="submit"
            disabled={loading || authLoading}
          >
            {loading ? "Signing In..." : "Sign In"}
          </button>

        </form>

        <p className="auth-footer">
          New to Netflix?{" "}
          <Link to="/register">Sign Up Now</Link>
        </p>

      </div>

    </div>
  );
}

export default Login;