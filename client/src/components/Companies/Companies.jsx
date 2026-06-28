import React from "react";
import './Companies.css'

const Companies = () => {
  const baseLogos = [
    "./partner1.png",
    "./partner2.png",
    "./partner3.png",
    "./partner4.png"
  ];
  
  // Multiply logos so the track is always wider than any monitor
  const logos = [...baseLogos, ...baseLogos, ...baseLogos, ...baseLogos];

  return (
    <section className="c-wrapper">
      <div className="c-marquee">
        <div className="c-track">
          {logos.map((logo, i) => (
            <img key={i} src={logo} alt="partner" />
          ))}
        </div>
        <div className="c-track" aria-hidden="true">
          {logos.map((logo, i) => (
            <img key={`dup-${i}`} src={logo} alt="partner" />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Companies;
