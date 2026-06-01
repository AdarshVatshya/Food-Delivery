import React from "react";
import "./Footer.css";
import { assets } from "../../assets/frontend_assets/assets";

const Footer = () => {
  return (
    <div className="footer" id="footer">
      <div className="footer-content">
        <div className="footer-content-left">
          <img src={assets.logo} alt="" />
          <p>
            Lorem ipsum dolor sit, amet consectetur adipisicing elit.
          </p>
        </div>

        <div className="footer-content-center">
          <h2>Company</h2>
          <ul>
            <li>Home</li>
            <li>About us</li>
            <li>Delivery</li>
            <li>Privacy Policy</li>
          </ul>
        </div>

        <div className="footer-content-right">
          <h2>Get in touch</h2>
          <ul>
            <li>+91-XXXXXXXXXX</li>
            <li>contact@crazeeats.com</li>
          </ul>
        </div>
      </div>

      <hr />

      {/* 👇 YAHI PE HONA CHAHIYE */}
      <div className="footer-copyright">
        <p>Copyright 2024 © Tomato.com – All Rights Reserved.</p>
        <p style={{ color: "red", fontWeight: "600" }}>
          © 2026 Craze Eats | Built by Adarsh
        </p>
      </div>
    </div>
  );
};

export default Footer;
