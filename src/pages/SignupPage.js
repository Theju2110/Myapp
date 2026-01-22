import React from "react";
import SignupForm from "../components/SignupForm";
import "./LoginPage.css"; // reuse login page layout
import login from "../assets/login.jpg";

function SignupPage() {
  return (
    <div className="login-container">
      <div className="left-section">
        <img src={login} alt="illustration" className="left-image" />
      </div>
      <div className="right-section">
        <SignupForm />
      </div>
    </div>
  );
}

export default SignupPage;
