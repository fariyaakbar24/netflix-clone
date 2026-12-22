import React, {
  createContext,
  useContext,
  useEffect,
  useState
} from "react";

import {
  getCurrentUser,
  logoutUser
} from "../services/authApi";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [authError, setAuthError] = useState("");

  const checkAuth = async () => {
    setLoading(true);
    setAuthError("");

    try {
      const data = await getCurrentUser();

      setUser(data.success ? data.user : null);

    } catch (error) {
      setUser(null);

      if (error.response?.status !== 401) {
        setAuthError("Unable to verify session");
      }

    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    checkAuth();
  }, []);

  const logout = async () => {
    setAuthError("");

    try {
      const data = await logoutUser();

      if (!data.success) {
        throw new Error("Logout failed");
      }

      setUser(null);
      return true;

    } catch (error) {
      setAuthError("Logout failed. Please try again.");
      return false;
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        setUser,
        loading,
        authError,
        checkAuth,
        logout,
        isAuthenticated: Boolean(user)
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error(
      "useAuth must be used inside AuthProvider"
    );
  }

  return context;
}