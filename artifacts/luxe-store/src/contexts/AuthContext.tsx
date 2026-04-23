import React, { createContext, useContext, useState, useEffect } from "react";
import { setAuthTokenGetter } from "@workspace/api-client-react";
import { getToken, setToken, removeToken, getStoredUser, setStoredUser } from "@/lib/auth";

interface User {
  id: number;
  name: string;
  phone: string;
  email?: string;
  role: "user" | "admin";
  isBlocked: boolean;
  createdAt: string;
}

interface AuthContextType {
  user: User | null;
  token: string | null;
  login: (token: string, user: User) => void;
  logout: () => void;
  updateUser: (user: User) => void;
  isAdmin: boolean;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(getStoredUser());
  const [token, setTokenState] = useState<string | null>(getToken());

  useEffect(() => {
    setAuthTokenGetter(() => getToken());
  }, []);

  const login = (newToken: string, newUser: User) => {
    setToken(newToken);
    setStoredUser(newUser);
    setTokenState(newToken);
    setUser(newUser);
  };

  const logout = () => {
    removeToken();
    setTokenState(null);
    setUser(null);
  };

  const updateUser = (newUser: User) => {
    setStoredUser(newUser);
    setUser(newUser);
  };

  return (
    <AuthContext.Provider value={{
      user, token, login, logout, updateUser,
      isAdmin: user?.role === "admin",
      isAuthenticated: !!token && !!user,
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
