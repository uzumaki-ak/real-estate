import React, { useEffect, useRef, useState } from "react";
import "./Hero.css";
import CountUp from "react-countup";
import SearchBar from "../SearchBar/SearchBar";
import { useNavigate } from "react-router-dom";

const Hero = () => {
  const videoRef = useRef(null);
  const [filter, setFilter] = useState("");
  const navigate = useNavigate();

  const handleSearch = (searchTerm) => {
    if (searchTerm?.trim()) {
      navigate(`/properties?search=${encodeURIComponent(searchTerm)}`);
    } else {
      navigate(`/properties`);
    }
  };

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    let animationFrameId;

    const handleLoop = () => {
      const duration = video.duration;
      const currentTime = video.currentTime;

      if (duration && !isNaN(duration)) {
        if (currentTime < 0.5) {
          video.style.opacity = (currentTime / 0.5).toString();
        } else if (currentTime > duration - 0.5) {
          video.style.opacity = ((duration - currentTime) / 0.5).toString();
        } else {
          video.style.opacity = "1";
        }
      }

      animationFrameId = requestAnimationFrame(handleLoop);
    };

    const onEnded = () => {
      video.style.opacity = "0";
      setTimeout(() => {
        video.currentTime = 0;
        video.play().catch(e => console.log("Play interrupted:", e));
      }, 100);
    };

    video.addEventListener("ended", onEnded);
    
    const onPlay = () => {
      animationFrameId = requestAnimationFrame(handleLoop);
    };
    video.addEventListener("play", onPlay);

    // Initial call
    animationFrameId = requestAnimationFrame(handleLoop);

    return () => {
      cancelAnimationFrame(animationFrameId);
      video.removeEventListener("ended", onEnded);
      video.removeEventListener("play", onPlay);
    };
  }, []);

  return (
    <section className="hero-wrapper">
      <div className="hero-video-container">
        <video 
          ref={videoRef}
          className="hero-video" 
          autoPlay 
          muted 
          playsInline
        >
          <source src="/hero/video.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        <div className="hero-gradient-overlay"></div>
      </div>

      <div className="hero-content">
        <h1 className="hero-headline">
          Beyond spaces, <br />
          <span className="emphasized">we build your sanctuary.</span>
        </h1>
        
        <p className="hero-description">
          Building homes for brilliant minds, fearless makers, and thoughtful souls. Through the noise, we craft peaceful havens for deep living and pure comfort.
        </p>

        <button className="hero-cta" onClick={() => document.querySelector('input[type="text"]')?.focus()}>
          Explore Properties
        </button>

        <div className="hero-search-wrapper">
          <SearchBar filter={filter} setFilter={setFilter} onSearch={handleSearch} />
        </div>

        <div className="stats">
          <div className="stat">
            <span>
              <CountUp start={8800} end={9000} duration={4} /> <span>+</span>
            </span>
            <span className="secondaryText">Premium Properties</span>
          </div>

          <div className="stat">
            <span>
              <CountUp start={1950} end={2000} duration={4} /> <span>+</span>
            </span>
            <span className="secondaryText">Happy Customers</span>
          </div>

          <div className="stat">
            <span>
              <CountUp end={28} /> <span>+</span>
            </span>
            <span className="secondaryText">Awards Winning</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
