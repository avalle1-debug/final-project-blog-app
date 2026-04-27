import { createContext, useState, useEffect } from "react";

export const AuthContext = createContext(null);

// Mock user credentials
const MOCK_USERS = [
  {
    id: 1,
    username: "alexwriter",
    password: "pass123",
    displayName: "Alex Writer",
    avatar: "AW",
  },
  {
    id: 2,
    username: "janedoe",
    password: "jane456",
    displayName: "Jane Doe",
    avatar: "JD",
  },
  {
    id: 3,
    username: "techblogger",
    password: "tech789",
    displayName: "Tech Blogger",
    avatar: "TB",
  },
];

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    // Persist login state in sessionStorage
    const saved = sessionStorage.getItem("blogapp_user");
    return saved ? JSON.parse(saved) : null;
  });
  const [loginError, setLoginError] = useState("");

  const login = (username, password) => {
    setLoginError("");
    const found = MOCK_USERS.find(
      (u) => u.username === username && u.password === password,
    );
    if (found) {
      const { password: _, ...safeUser } = found;
      setUser(safeUser);
      sessionStorage.setItem("blogapp_user", JSON.stringify(safeUser));
      return true;
    } else {
      setLoginError("Invalid username or password. Please try again.");
      return false;
    }
  };

  const logout = () => {
    setUser(null);
    sessionStorage.removeItem("blogapp_user");
  };

  return (
    <AuthContext.Provider
      value={{ user, login, logout, loginError, setLoginError }}
    >
      {children}
    </AuthContext.Provider>
  );
}
