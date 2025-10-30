import React, { createContext, useContext, useState, useEffect } from "react";
import AuthService from "../services/AuthService";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const login = async (credentials) => {
    const data = await AuthService.login(credentials);
    localStorage.setItem("auth_token", data.token);
    setUser(data.user);
    return data;
  };

  const register = async (payload) => {
    const data = await AuthService.register(payload);
    localStorage.setItem("auth_token", data.token);
    setUser(data.user);
    return data;
  };

  const logout = async () => {
    try {
      await AuthService.logout();
    } catch (error) {
      console.error("Logout error:", error);
    } finally {
      localStorage.removeItem("auth_token");
      setUser(null);
    }
  };

  const fetchUser = async () => {
    const token = localStorage.getItem("auth_token");
    
    if (!token) {
      setUser(null);
      setLoading(false);
      return;
    }

    try {
      const userData = await AuthService.getUser();
      setUser(userData);
    } catch (error) {
      console.error("Failed to fetch user:", error);
      // Only remove token if it's actually invalid (401/403)
      if (error.response?.status === 401 || error.response?.status === 403) {
        localStorage.removeItem("auth_token");
        setUser(null);
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUser();
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        isAuthenticated: !!user,
        login,
        register,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);