import React from "react";
import "../Utilities/Pages.css";
import { NavLink } from "react-router-dom";
const Services = () => {
  return (
    <section className="hero service-hero">
      <div className="hero-content">
        <h1>Our Services</h1>
        <p>
          At <strong>Employee Manager Pro</strong>, we provide efficient and
          user-friendly tools to help manage your organization with ease.
        </p>

        <div className="service-grid">
          <div className="service-card">
            <h3>👨‍💼 Employee Management</h3>
            <p>Add, edit, and track employee details instantly.</p>
          </div>
          <div className="service-card">
            <h3>📊 Performance Tracking</h3>
            <p>Monitor KPIs and boost productivity with real-time insights.</p>
          </div>
          <div className="service-card">
            <h3>💰 Payroll Assistance</h3>
            <p>Automate salary, attendance, and leave management easily.</p>
          </div>
        </div>
        <br /> <br />
         <NavLink to="/register" className="btn1" >
          Let's Try This👆
        </NavLink>
      </div>
    </section>
  );
};

export default Services;
