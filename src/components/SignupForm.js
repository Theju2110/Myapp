import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./LoginForm.css"; // reuse existing styles

function SignupForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const validateEmail = (email) => {
    const re = /\S+@\S+\.\S+/;
    return re.test(email);
  };

  const handleSignup = () => {
    if (!name) {
      alert("Name is required");
      return;
    }
    if (!validateEmail(email)) {
      alert("Enter a valid email");
      return;
    }
    if (password.length < 6) {
      alert("Password must be at least 6 characters");
      return;
    }

    // In real app → call API to save user
    alert("Signup successful!");
    navigate("/home", { state: { username: name, email } });
  };

  return (
    <div className="form-box">
      <h2 className="welcome-text">Create Account</h2>
      <h1 className="brand-title">MyApp</h1>

      <input
        type="text"
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        className="input-field"
      />

      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="input-field"
      />

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        className="input-field"
      />

      <button className="login-btn" onClick={handleSignup}>
        Signup
      </button>

      <p className="register-text">
        Already have an account? <a href="/">Login</a>
      </p>
    </div>
  );
}

export default SignupForm;
