import React from "react";
import "./Promise.css";
import { MdCall, MdEmail } from "react-icons/md";
import { BsFillChatDotsFill } from "react-icons/bs";
import { HiChatBubbleBottomCenter } from 'react-icons/hi2';

const Promise = () => {
  return (
    <div id="promise" className="p-wrapper">
      <div className="paddings innerWidth flexCenter p-container">
        {/* left side */}
        <div className="flexColStart p-left">
          <span className="p-subtitle">Our Promise</span>
          <span className="p-title">Dedicated Support & Expertise</span>
          <span className="p-description">
            Whether you are looking for a luxury villa in Goa, a high-rise in Mumbai, or a premium 
            apartment in Delhi, our dedicated advisors are available 24/7 to guide you through your journey.
          </span>
        </div>

        {/* right side */}
        <div className="flexEnd p-right">
          <div className="image-container">
            <img src="./promise_modern.png" alt="Modern Indian Luxury Exterior" />
          </div>
        </div>

        <div className="contactModes">
          <div className="mode mode-call">
            <div className="mode-top">
              <div className="flexCenter p-icon">
                <MdCall size={25} />
              </div>
              <div className="flexColStart detail">
                <span className="mode-title">Call</span>
                <span className="mode-detail">+91 98765 43210</span>
              </div>
            </div>
            <div className="flexCenter p-button">Call now</div>
          </div>

          <div className="mode mode-whatsapp">
            <div className="mode-top">
              <div className="flexCenter p-icon">
                <BsFillChatDotsFill size={25} />
              </div>
              <div className="flexColStart detail">
                <span className="mode-title">WhatsApp Chat</span>
                <span className="mode-detail">+91 98765 43210</span>
              </div>
            </div>
            <div className="flexCenter p-button">Chat now</div>
          </div>

          <div className="mode mode-video">
            <div className="mode-top">
              <div className="flexCenter p-icon">
                <BsFillChatDotsFill size={25} />
              </div>
              <div className="flexColStart detail">
                <span className="mode-title">Video Call</span>
                <span className="mode-detail">+91 98765 43210</span>
              </div>
            </div>
            <div className="flexCenter p-button">Video Call now</div>
          </div>

          <div className="mode mode-email">
            <div className="mode-top">
              <div className="flexCenter p-icon">
                <MdEmail size={25} />
              </div>
              <div className="flexColStart detail">
                <span className="mode-title">Email</span>
                <span className="mode-detail">hello@homyz.com</span>
              </div>
            </div>
            <div className="flexCenter p-button">Email now</div>
          </div>

          <div className="mode mode-message">
            <div className="mode-top">
              <div className="flexCenter p-icon">
                <HiChatBubbleBottomCenter size={25} />
              </div>
              <div className="flexColStart detail">
                <span className="mode-title">Message</span>
                <span className="mode-detail">+91 98765 43210</span>
              </div>
            </div>
            <div className="flexCenter p-button">Message now</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Promise;
