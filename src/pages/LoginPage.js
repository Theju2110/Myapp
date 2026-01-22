import React from "react";
import LoginForm from "../components/LoginForm";
import "./LoginPage.css";
import login from "../assets/login.jpg";


function LoginPage() {
  return (
    <div className="login-container">
      <div className="left-section">
        <img
          src={login}
          alt="illustration"
          className="left-image"
        />
      </div>

      <div className="right-section">
        <LoginForm />
      </div>
    </div>
  );
}

export default LoginPage;
