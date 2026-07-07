import { createContext, useContext, useEffect, useState } from "react";
import api from "../api/api";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem("talenttrack_token"));
  const [loading, setLoading] = useState(true);

  const login = (userData, authToken) => {
    localStorage.setItem("talenttrack_token", authToken);
    localStorage.setItem("talenttrack_user", JSON.stringify(userData));

    setUser(userData);
    setToken(authToken);
  };

  const logout = () => {
    localStorage.removeItem("talenttrack_token");
    localStorage.removeItem("talenttrack_user");

    setUser(null);
    setToken(null);
  };

  const loadUserFromStorage = async () => {
    try {
      const storedToken = localStorage.getItem("talenttrack_token");
      const storedUser = localStorage.getItem("talenttrack_user");

      if (!storedToken || !storedUser) {
        setLoading(false);
        return;
      }

      const response = await api.get("/auth/me");

      setUser(response.data.data.user);
      setToken(storedToken);
    } catch (error) {
      logout();
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadUserFromStorage();
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        loading,
        login,
        logout,
        isAuthenticated: !!user
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  return useContext(AuthContext);
};