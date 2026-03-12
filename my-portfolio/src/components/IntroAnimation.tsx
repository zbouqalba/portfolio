"use client";
import { useEffect, useState } from "react";
import "./intro.css";

export default function IntroAnimation() {
  const [show, setShow] = useState(true);

  useEffect(() => {
    // Empêcher le scroll le temps de l'animation
    document.body.style.overflow = "hidden";
    
    // Cacher l'intro après 4,5 secondes environ
    const timer = setTimeout(() => {
      setShow(false);
      document.body.style.overflow = "";
    }, 4000);

    return () => {
      clearTimeout(timer);
      document.body.style.overflow = "";
    };
  }, []);

  if (!show) return null;

  return (
    <div className="netflix-intro-bg">
      <div className="netflix-z-container">
        <svg
          className="netflix-z-svg"
          viewBox="0 0 150 180"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="zGradient" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#b20710" />
              <stop offset="50%" stopColor="#e50914" />
              <stop offset="100%" stopColor="#b20710" />
            </linearGradient>
          </defs>

          {/* Top Bar */}
          <path
            className="z-path z-path-1"
            d="M 5 30 L 145 30"
          />
          
          {/* Diagonal Bar */}
          <path
            className="z-path z-path-2"
            d="M 135 30 L 15 150"
          />
          
          {/* Bottom Bar */}
          <path
            className="z-path z-path-3"
            d="M 5 150 L 145 150"
          />
        </svg>
      </div>
    </div>
  );
}
