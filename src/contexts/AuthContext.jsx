import { createContext, useContext, useState } from "react";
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
