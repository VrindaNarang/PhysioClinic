import React, { useEffect, useRef } from 'react';
import { FaStar } from "react-icons/fa";
import { useNavigate } from 'react-router-dom';
import gsap from 'gsap';
import './Hero.css';
import ImageCarousel from './ImageCarousel';

const Hero = () => {
  const h3Ref = useRef(null);
  const buttonRef = useRef(null);
  const navigate = useNavigate();

  const scrollToSection = (id) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  useEffect(() => {
    gsap.fromTo(
      h3Ref.current,
      { opacity: 0, scale: 0.8 },
      { opacity: 1, scale: 1, duration: 1, ease: "power2.out", delay: 0.3 }
    );

    const stars = document.querySelectorAll('.star svg');
    gsap.fromTo(
      stars,
      { opacity: 0, y: -10 },
      { opacity: 1, y: 0, stagger: 0.2, duration: 0.5, ease: "power2.out" }
    );

    const btn = buttonRef.current;
    const handleHover = () => {
      gsap.fromTo(
        btn,
        { x: 0, rotate: 0 },
        { x: 2, rotate: 2, yoyo: true, repeat: 5, duration: 0.1 }
      );
    };

    btn.addEventListener('mouseenter', handleHover);
    return () => btn.removeEventListener('mouseenter', handleHover);
  }, []);

  return (
    <div className="hero flex flex-col gap-[16px]">
      <nav className="nav">
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            window.location.reload();
          }}
          className="logo flex items-center gap-[5px]"
          aria-label="DVicious Brew Home"
        >
          <p>AKSM</p>
          <img src="/images/logo.png" alt="AKSM Physiotherapy Logo" style={{ width: '50px' }} />
          <p>Physiotherapy</p>
        </a>
        <div className="nav-items">
          <p onClick={() => scrollToSection("menu")}>About Us</p>
          <p onClick={() =>scrollToSection("footer-container") }>Location</p>
          <a href="https://www.justdial.com/Faridabad/Dr-Komal-Physiotherapy-Clinic-Opp-Ghai-Hospital-Faridabad-Sector-10/011PXX11-XX11-250419121659-M3B1_BZDET" target="_blank" rel="noopener noreferrer">
  Contact Us 
</a>
        </div>
      </nav>

      <ImageCarousel />

      {/* Removed Google reviews from here */}

      <div className="bottom text-center">
        <h3 ref={h3Ref}>Where Physio Meets Expertise</h3>
        <p>
          Restoring Wellness with Every Session with dedicated Support every step of the way!
        </p>

        <div className="flex flex-col items-center gap-4">
          {/* CTA Button */}  
          <button
            ref={buttonRef}
            onClick={() => scrollToSection("menu")}
            aria-label="Discover Our Menu"
          >
            Discover Our Services
          </button>

          {/* Google Reviews moved here */}
          <div className="middle">
            <a
              href="https://share.google/0USRBVHswZQo8Zbph"
              className="google"
              target="_blank"
              rel="noopener noreferrer"
              style={{ textDecoration: 'underline', color: 'inherit' }}
            >
              Google Reviews:
            </a>
            <div className="star1 flex justify-center items-center gap-[7px]">
              <div className="star">
                <FaStar /><FaStar /><FaStar /><FaStar /><FaStar />
              </div>
              <p className="rating">(4.9)</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
