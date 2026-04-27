import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import "./Navbar.css";

export default function Navbar({ navigate, currentPage }) {
  const { user, logout } = useContext(AuthContext);

  const handleLogout = () => {
    logout();
    navigate("home");
  };

  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <button className="navbar-brand" onClick={() => navigate("home")}>
          <span className="brand-icon">✦</span>
          <span className="brand-text">Inkwell</span>
        </button>

        <div className="navbar-links">
          <button
            className={`nav-link ${currentPage === "home" ? "active" : ""}`}
            onClick={() => navigate("home")}
          >
            Home
          </button>
          <button
            className={`nav-link ${currentPage === "blog" ? "active" : ""}`}
            onClick={() => navigate("blog")}
          >
            Blog
          </button>
        </div>

        <div className="navbar-auth">
          {user ? (
            <>
              <div className="user-pill">
                <span className="user-avatar">{user.avatar}</span>
                <span className="user-name">{user.displayName}</span>
              </div>
              <button className="btn-logout" onClick={handleLogout}>
                Log Out
              </button>
            </>
          ) : (
            <button className="btn-login-nav" onClick={() => navigate("login")}>
              Sign In
            </button>
          )}
        </div>
      </div>
    </nav>
  );
}
