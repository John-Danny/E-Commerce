import { createContext, useContext, useEffect, useState } from "react";
import { jwtDecode } from "jwt-decode";
import { authApi } from "@/features/auth/services/authService.js";

const AuthContext = createContext(null);

const parseUserFromToken = (token) => {
  if (!token) return null;

  try {
    const decoded = jwtDecode(token);

    if (decoded.exp && decoded.exp * 1000 < Date.now()) {
      localStorage.removeItem("access_token");
      return null;
    }

    return {
      id: decoded.sub,
      username: decoded.user,
    };
  } catch {
    localStorage.removeItem("access_token");
    return null;
  }
};

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const token = localStorage.getItem("access_token");
    return parseUserFromToken(token);
  });

  const [sessionExpired, setSessionExpired] = useState(false);

  useEffect(() => {
    const handleUnauthorized = () => {
      setUser(null);
      setSessionExpired(true);
    };
    window.addEventListener("auth:unauthorized", handleUnauthorized);

    return () => {
      window.removeEventListener("auth:unauthorized", handleUnauthorized);
    };
  }, []);

  const login = async (credentials) => {
    const response = await authApi.login(credentials);
    const token = response?.token;

    if (!token) {
      throw new Error("Không nhận được token từ máy chủ");
    }

    localStorage.setItem("access_token", token);
    const decodedUser = parseUserFromToken(token);
    setUser(decodedUser);
  };

  const logout = () => {
    localStorage.removeItem("access_token");
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        sessionExpired,
        isAuthenticated: Boolean(user),
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth phải được gọi bên trong AuthProvider");
  }
  return context;
};
