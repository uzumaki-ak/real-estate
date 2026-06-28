import React from "react";
import "./Footer.css";

const Footer = () => {
  return (
    <div id="contact" className="f-wrapper">
      <div className="paddings innerWidth f-container">
        
        {/* Top Section */}
        <div className="f-top">
          {/* Left: Logo & Subscribe */}
          <div className="f-top-left">
            <img src="./logo.png" alt="logo" width={100} style={{ filter: "brightness(0)" }} />
            <div className="subscribe-box">
              <input type="email" placeholder="Email" />
              <button>Subscribe</button>
            </div>
          </div>

          {/* Right: Columns */}
          <div className="f-top-right">
            <div className="f-col">
              <h4>Cities</h4>
              <span>Delhi</span>
              <span>Mumbai</span>
              <span>Bangalore</span>
              <span>Goa</span>
            </div>
            <div className="f-col">
              <h4>Company</h4>
              <span>About Us</span>
              <span>Our Values</span>
              <span>Careers</span>
              <span>Contact</span>
            </div>
            <div className="f-col">
              <h4>Legal</h4>
              <span>Privacy Policy</span>
              <span>Terms of Use</span>
              <span>RERA Info</span>
            </div>
            <div className="f-col">
              <h4>Connect</h4>
              <span>Instagram</span>
              <span>Twitter</span>
              <span>hello@homyz.com</span>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="f-bottom">
          <h1 className="f-huge-title">Homyz Real Estate</h1>
          <span className="f-copyright">© 2026 Homyz • All Rights Reserved</span>
        </div>

      </div>
    </div>
  );
};

export default Footer;
