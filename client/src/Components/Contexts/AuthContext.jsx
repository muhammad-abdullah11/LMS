// context/AuthContext.jsx
import { createContext, useEffect, useState } from "react";
import { isTokenExpired, getToken } from '../utils/auth';
import axios from "axios";

export const authContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchProfile = async () => {
    const token = getToken();
    if (!token || isTokenExpired(token)) {
      logout();
      setLoading(false);
      return;
    }

    try {
      const res = await axios.get("/api/v1/user/get-current-user", {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      if (res.data) {
        setUser(res.data.user || res.data); // Adjust based on API structure
      } else {
        logout();
      }
    } catch (error) {
      console.error("Profile fetch error:", error);
      logout();
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  const login = (token, userData) => {
    localStorage.setItem("token", token);
    localStorage.setItem("userId", userData._id);
    localStorage.setItem("role", userData.role);
    setUser(userData);
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("token");
    localStorage.removeItem("userId");
    localStorage.removeItem("role");
    localStorage.clear();
  };

  const isAuthenticated = () => {
    const token = getToken();
    return !!(token && !isTokenExpired(token));
  };

  return (
    <authContext.Provider value={{
      user,
      setUser,
      login,
      logout,
      isAuthenticated,
      loading
    }}>
      {!loading && children}
    </authContext.Provider>
  );
};