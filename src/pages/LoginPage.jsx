import { useState, useContext, useEffect } from "react";
import { AuthContext } from "../context/AuthContext";
import "./LoginPage.css";

export default function LoginPage({ navigate }) {
  const { login, loginError, setLoginError, user } = useContext(AuthContext);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [showPass, setShowPass] = useState(false);

  // Redirect if already logged in
  useEffect(() => {
    if (user) navigate("blog");
  }, [user]);

  useEffect(() => {
    return () => setLoginError("");
  }, []);

  const validate = () => {
    const e = {};
    if (!username.trim()) e.username = "Username is required.";
    else if (username.length < 3)
      e.username = "Username must be at least 3 characters.";
    if (!password) e.password = "Password is required.";
    else if (password.length < 4)
      e.password = "Password must be at least 4 characters.";
    return e;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) {
      setErrors(errs);
      return;
    }
    setErrors({});
    setLoading(true);
    await new Promise((r) => setTimeout(r, 700)); // Simulate async
    const success = login(username.trim(), password);
    setLoading(false);
    if (success) navigate("blog");
  };

  return (
    <div className="login-page">
      <div className="login-deco">
        <div className="deco-orb" />
      </div>

      <div className="login-box">
        <div className="login-header">
          <button className="back-btn" onClick={() => navigate("home")}>
            ← Back
          </button>
          <div className="login-brand">✦ Inkwell</div>
          <h1 className="login-title">Welcome Back</h1>
          <p className="login-subtitle">
            Sign in to join the conversation and leave your mark.
          </p>
        </div>

        <form className="login-form" onSubmit={handleSubmit} noValidate>
          <div className={`field ${errors.username ? "field-error" : ""}`}>
            <label htmlFor="username">Username</label>
            <input
              id="username"
              type="text"
              value={username}
              onChange={(e) => {
                setUsername(e.target.value);
                setErrors({});
                setLoginError("");
              }}
              placeholder="e.g. alexwriter"
              autoComplete="username"
              autoFocus
            />
            {errors.username && (
              <span className="field-msg">{errors.username}</span>
            )}
          </div>

          <div className={`field ${errors.password ? "field-error" : ""}`}>
            <label htmlFor="password">Password</label>
            <div className="pass-wrap">
              <input
                id="password"
                type={showPass ? "text" : "password"}
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setErrors({});
                  setLoginError("");
                }}
                placeholder="••••••••"
                autoComplete="current-password"
              />
              <button
                type="button"
                className="pass-toggle"
                onClick={() => setShowPass(!showPass)}
              >
                {showPass ? "Hide" : "Show"}
              </button>
            </div>
            {errors.password && (
              <span className="field-msg">{errors.password}</span>
            )}
          </div>

          {loginError && (
            <div className="login-error-banner">
              <span>⚠</span> {loginError}
            </div>
          )}

          <button type="submit" className="submit-btn" disabled={loading}>
            {loading ? <span className="spinner" /> : "Sign In"}
          </button>
        </form>

        <div className="login-hint">
          <p>Demo credentials:</p>
          <div className="hint-pills">
            {[
              { u: "alexwriter", p: "pass123" },
              { u: "janedoe", p: "jane456" },
              { u: "techblogger", p: "tech789" },
            ].map((c) => (
              <button
                key={c.u}
                className="hint-pill"
                onClick={() => {
                  setUsername(c.u);
                  setPassword(c.p);
                  setErrors({});
                  setLoginError("");
                }}
              >
                {c.u}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
