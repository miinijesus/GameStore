import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";

import "./Login.css";

import {
  signInWithEmailAndPassword,
  setPersistence,
  browserLocalPersistence,
  browserSessionPersistence,
} from "firebase/auth";
import { auth } from "../../firebase";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  function validateForm() {
    if (!email.trim() || !password.trim()) {
      return "Please fill in email and password.";
    }

    if (!email.includes("@")) {
      return "Please enter a valid email.";
    }

    if (password.length < 6) {
      return "Password must have at least 6 characters";
    }

    return "";
  }
  async function handleLogin(event) {
    event.preventDefault();

    const validationError = validateForm();
    if (validationError) {
      setError(validationError);
      setSuccessMessage("");
      return;
    }

    setError("");
    setSuccessMessage("");
    setLoading(true);
    try {
      await setPersistence(
        auth,
        rememberMe ? browserLocalPersistence : browserSessionPersistence,
      );

      const userCredential = await signInWithEmailAndPassword(
        auth,
        email,
        password,
      );

      const user = userCredential.user;

      if (!user.emailVerified) {
        setError("Please verify your email before logging in.");
        setLoading(false);
        return;
      }

      setSuccessMessage("Login successful.");

      setEmail("");
      setPassword("");
      setRememberMe(false);

      setLoading(false);
      navigate("/");
    } catch (error) {
      console.log("LOGIN ERROR CODE:", error.code);
      console.log("LOGIN ERROR MESSAGE:", error.message);

      if (error.code === "auth/invalid-credential") {
        setError("Invalid email or password");
      } else if (error.code === "auth/user-not-found") {
        setError("User not found");
      } else if (error.code === "auth/wrong-password") {
        setError("Incorrect password");
      } else if (error.code === "auth/too-many-requests") {
        setError("Too many attemps. Try login later");
      } else {
        setError("Something went wrong. Please try again.");
      }
      setLoading(false)
    }
  }

  return (
    <div className="login-page">
      <div className="login-left">
        <div className="login-overlay">
          <h1>Welcome Back</h1>
          <p>
            Access your account, manage your games, and continue your journey.
          </p>
        </div>
      </div>

      <div className="login-right">
        <div className="login-card">
          <div className="login-header">
            <h2>Sign In</h2>
            <p>Enter your details to access your account</p>
          </div>
          <form className="login-form" onSubmit={handleLogin}>
            <div className="input-group">
              <label>Email</label>
              <input
                type="email"
                placeholder="Type your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className="input-group">
              <label>Password</label>
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Type your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              <div className="password-box">
                <button
                  type="button"
                  className="toggle-password"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            <div className="login-options">
              <label className="remember-me">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={() => setRememberMe(!rememberMe)}
                />
                Remember-me
              </label>

              <Link to="/forgot-password" className="forgot-link">
                Forgot Password
              </Link>
            </div>
            {error && <p className="error-message">{error}</p>}
            {successMessage && <p className="success-text">{successMessage}</p>}

            <button type="submit" className="login-button" disabled={loading}>
              {loading ? "Signin in..." : "Login"}
            </button>
          </form>
          <div className="login-divider">
            <span>Or continue with</span>
          </div>

          <div className="social-button">
            <button className="social-btn">Google</button>
            <button className="social-btn">GitHub</button>
          </div>

          <p className="signup-text">
            Don't have an account? <Link to="/register">Create one</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
