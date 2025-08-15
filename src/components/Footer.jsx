import React, { useRef, useEffect } from "react";
import { gsap } from "gsap";
import "./Footer.css";
import { FaInstagram, FaFacebook, FaTwitter } from "react-icons/fa";

import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Footer = () => {
  const footerRef = useRef(null);

  useEffect(() => {
    gsap.fromTo(
      footerRef.current,
      { autoAlpha: 0, y: 90 },
      {
        autoAlpha: 1,
        y: 0,
        duration: 1,
        scrollTrigger: {
          trigger: footerRef.current,
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
      }
    );
  }, []);

  return (
    <div className="bg-[#FDFAEF]">
      <footer ref={footerRef} className="footer">
        <div className="footer-container" id="footer-container">
          <div className="footer-info">
            <div className="logo ">
              <p className="text-[18px]">AKSM</p>
              <img src="/images/logo.png" alt="AKSM Physiotherapy Logo" style={{ width: '50px' }} />
              <p className="text-[18px]">Physiotherapy</p>
            </div>
            <h2 className="footer-title ">Expert Care.</h2>

            <div className="footer-section">
              <h4>Opening hours:</h4>
              <p>Mon - Sat: 9:00 AM - 1:00 PM</p>
              <p>Mon - Sat: 5:00 PM - 8:00 PM</p>
              <p>Sun(on prior appointment)</p>
            </div>

            <div className="footer-section">
              <h4>Phone:</h4>
              <p>(+91) 
              08460525303</p>
            </div>

            <div className="footer-section">
              <h4>Location:</h4>
              <p>J-129, Physiotherapy Clinic, Opp Ghai Hospital</p>
              <p>9/10 Dividing Road, Sector 10-121006</p>
              <p>Faridabad,Haryana</p>
            </div>

            <div className="social-icons">
              <FaInstagram />
              <FaFacebook />
              <FaTwitter />
            </div>
          </div>

          <div className="footer-divider"></div>

          <div className="footer-map">
            <iframe
              title="Google Map"
             src="https://www.google.com/maps/embed?pb=!1m23!1m12!1m3!1d112333.93311518447!2d77.24686698305277!3d28.375914222869838!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!4m8!3e6!4m0!4m5!1s0x390cddbf9e2dc845%3A0x55583087999bbdc1!2sJ129%2C%209-10%20Dividing%20Rd%2C%20opposite%20Ghai%20Hospital%2C%20J%20Block%2C%20Sector%2010%20Housing%20Board%20Colony%2C%20Faridabad%2C%20Haryana%20121006!3m2!1d28.375939!2d77.32926839999999!5e0!3m2!1sen!2sin!4v1755285150425!5m2!1sen!2sin" 
              width="100%"
              height="490"
              style={{ border: 0, borderRadius: "10px" }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2025 — AKSMPhysio@Komal</p>
          <div className="footer-links">
            <a href="#">Privacy Policy</a>
            <a href="#">Cookies</a>
            <a href="#">Terms</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Footer;
