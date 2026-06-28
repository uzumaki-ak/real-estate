import React from "react";
import { motion } from "framer-motion";
import "./GetStarted.css";

const GetStarted = () => {
  return (
    <div id="get-started" className="g-wrapper">
      <div className="paddings innerWidth g-container">
        {/* Subtle background glow */}
        <div className="g-bg-glow"></div>
        
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="flexColCenter inner-container"
        >
          <span className="g-badge">Unlock Your Dream Home</span>
          <span className="primaryText g-title">Get Started with Homyz</span>
          <span className="secondaryText g-desc">
            Subscribe and find super attractive price quotes from us.<br />
            Your exclusive residence awaits.
          </span>
          <button className="g-button">
            <a href="mailto:contact@homyz.in">Contact Advisor</a>
          </button>
        </motion.div>
      </div>
    </div>
  );
};

export default GetStarted;
