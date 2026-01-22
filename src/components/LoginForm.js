import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import SocialLogin from "./SocialLogin";
import "./LoginForm.css";

function LoginForm() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleLogin = () => {
    if (!email || !password) {
      alert("Please fill all fields");
      return;
    }

    const emailRegex = /\S+@\S+\.\S+/;
    if (!emailRegex.test(email)) {
      alert("Enter a valid email");
      return;
    }

    // Example hardcoded login
    if (email === "siri123@gmail.com" && password === "siri123") {
      navigate("/home", { state: { username, email } });
    } else {
      alert("Invalid credentials!");
    }
  };

  return (
    <div className="form-box">
      <h2 className="welcome-text">Welcome to</h2>
      <h1 className="brand-title">MyApp</h1>

      <SocialLogin />

     
      <input
        type="email"
        placeholder="username@gmail.com"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="input-field"
      />

      <input
        type="password"
        placeholder="********"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        className="input-field"
      />

      <div className="options">
        <label>
          <input type="checkbox" /> Remember me
        </label>
        <a className="forgot-link" href="#">
          Forgot Password?
        </a>
      </div>

      <button className="login-btn" onClick={handleLogin}>
        Login
      </button>

      <p className="register-text">
        Don’t have an account? <a href="/signup">Register</a>
      </p>
    </div>
  );
}

export default LoginForm;
