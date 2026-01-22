import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./HomePage.css";
import avatar from "../assets/avatar.jfif";

function HomePage() {
  const { state } = useLocation();
  const navigate = useNavigate();

  return (
    <div className="home-container">
      <h2>Welcome!</h2>
      <h1 className="home-title">MyApp Dashboard</h1>

      <div className="home-card">
        <img
          src={avatar}
          alt="avatar"
          className="avatar"
        />

        <h3>{state?.username}</h3>
        <p>{state?.email}</p>

        <button className="logout-btn" onClick={() => navigate("/")}>
          Logout
        </button>
      </div>
    </div>
  );
}

export default HomePage;
