import React, { useState } from "react";
import "./Contact.css";
import { MdCall, MdEmail } from "react-icons/md";
import { motion } from "framer-motion";
import { HiArrowRight } from "react-icons/hi";

const Dog = ({ state }) => {
  return (
    <div className="avatar-container" style={{ perspective: "500px" }}>
      {/* Head & Ears Wrapper */}
      <motion.div
        className="avatar-head-wrapper"
        initial={false}
        animate={{
          y: state === "peek" ? 15 : 0,
          scale: state === "peek" ? 1.15 : 1,
          rotateX: state === "peek" ? -10 : 0
        }}
        transition={{ type: "spring", stiffness: 100, damping: 12 }}
      >
        {/* Ears */}
        <motion.div 
          className="avatar-ear left-ear"
          animate={{ rotate: state === "peek" ? -15 : -30, originX: 1, originY: 0 }}
        />
        <motion.div 
          className="avatar-ear right-ear"
          animate={{ rotate: state === "peek" ? 15 : 30, originX: 0, originY: 0 }}
        />

        {/* Head */}
        <div className="avatar-head">
          {/* Eyes */}
          <div className="avatar-eyes">
            <div className="avatar-eye">
               {state !== "close" ? (
                 <motion.div className="avatar-pupil" 
                   animate={{ x: state === "peek" ? 2 : 0, y: state === "peek" ? 2 : 0 }} />
               ) : (
                 <div className="avatar-eye-closed" />
               )}
            </div>
            <div className="avatar-eye">
               {state !== "close" ? (
                 <motion.div className="avatar-pupil"
                   animate={{ x: state === "peek" ? -2 : 0, y: state === "peek" ? 2 : 0 }} />
               ) : (
                 <div className="avatar-eye-closed" />
               )}
            </div>
          </div>

          {/* Snout */}
          <div className="avatar-snout">
            <div className="avatar-nose" />
            <div className="avatar-mouth" />
            {state === "idle" && (
              <motion.div 
                initial={{ scaleY: 0 }} 
                animate={{ scaleY: 1 }} 
                style={{ originY: 0 }} 
                className="avatar-tongue" 
              />
            )}
          </div>
        </div>
      </motion.div>

      {/* Paws */}
      <motion.div
        className="avatar-paw"
        initial={false}
        animate={{
          x: state === "close" ? -20 : -45,
          y: state === "close" ? 38 : 65,
          rotate: state === "close" ? 135 : 15
        }}
        transition={{ type: "spring", stiffness: 120, damping: 15 }}
      />
      <motion.div
        className="avatar-paw right-paw"
        initial={false}
        animate={{
          x: state === "close" ? 20 : 45,
          y: state === "close" ? 38 : 65,
          rotate: state === "close" ? -135 : -15
        }}
        transition={{ type: "spring", stiffness: 120, damping: 15 }}
      />
    </div>
  );
};

const Contact = () => {
  const [avatarState, setAvatarState] = useState("idle");

  return (
    <div id="contact-us" className="c-wrapper">
      <div className="paddings innerWidth flexCenter c-container">
        
        {/* left side: Info */}
        <div className="flexColStart c-left">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="badge-wrapper"
          >
            <div className="badge-icon">C</div>
            <div className="badge-text">Get In Touch</div>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="c-title"
          >
            Let's discuss your workspace needs.
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="c-description"
          >
            Whether you are looking for a luxury villa in Goa, a high-rise in Mumbai, or a premium 
            apartment in Delhi, our dedicated advisors are available 24/7.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="contact-info-list"
          >
            <div className="contact-info-item">
              <div className="contact-info-icon">
                <MdCall size={20} />
              </div>
              <div>
                <div className="contact-info-label">Call Us</div>
                <div className="contact-info-value">+91 98765 43210</div>
              </div>
            </div>
            
            <div className="contact-info-item">
              <div className="contact-info-icon">
                <MdEmail size={20} />
              </div>
              <div>
                <div className="contact-info-label">Email Us</div>
                <div className="contact-info-value">hello@luxuryhomes.in</div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* right side: Form */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="c-right"
        >
          <Dog state={avatarState} />

          <div className="c-form-container">
            <div className="c-form-bg-glow"></div>
            
            <form className="c-form" onSubmit={(e) => e.preventDefault()}>
              <div className="c-form-row">
                <input
                  type="text"
                  placeholder="Full Name"
                  required
                  onFocus={() => setAvatarState("peek")}
                  onBlur={() => setAvatarState("idle")}
                  className="c-input"
                />
                <input
                  type="email"
                  placeholder="E-mail"
                  required
                  onFocus={() => setAvatarState("close")}
                  onBlur={() => setAvatarState("idle")}
                  className="c-input"
                />
              </div>

              <div className="c-form-row">
                <input
                  type="tel"
                  placeholder="Contact Number"
                  required
                  onFocus={() => setAvatarState("close")}
                  onBlur={() => setAvatarState("idle")}
                  className="c-input"
                />
                <select
                  required
                  onFocus={() => setAvatarState("peek")}
                  onBlur={() => setAvatarState("idle")}
                  className="c-input c-select"
                >
                  <option value="" disabled selected>Interested In</option>
                  <option value="villa">Luxury Villa</option>
                  <option value="apartment">Premium Apartment</option>
                  <option value="penthouse">Penthouse</option>
                  <option value="commercial">Commercial Space</option>
                </select>
              </div>

              <textarea
                rows={2}
                placeholder="Message"
                onFocus={() => setAvatarState("peek")}
                onBlur={() => setAvatarState("idle")}
                className="c-input c-textarea"
              ></textarea>

              <button type="submit" className="c-submit-btn group">
                Contact Us
                <HiArrowRight size={18} className="arrow-icon" />
              </button>
            </form>
          </div>
        </motion.div>

      </div>
    </div>
  );
};

export default Contact;
