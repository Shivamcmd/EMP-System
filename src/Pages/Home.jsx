import React from "react";
import "../Utilities/Pages.css";
import { NavLink } from "react-router-dom";

const Home = () => {
  return (
<section className="hero">
  <div className="hero-content">
    <h1>Welcome to Employee Manager Pro</h1>
    <p>
      Manage your employees efficiently, track performance, and boost
      productivity — all in one colorful dashboard!
    </p>

    <NavLink to="/register" className="btn">
      Get Started
    </NavLink>
  </div>
</section>

  );
};

export default Home;
