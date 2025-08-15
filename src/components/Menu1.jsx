import React, { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import './Menu1.css'


gsap.registerPlugin(ScrollTrigger)

const Menu1 = () => {
  const contentRef = useRef(null)
  const imageRef = useRef(null)
 const headingRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  useEffect(() => {
    gsap.fromTo(
      contentRef.current,
      { opacity: 0, y: 100 },
      {
        opacity: 1,
        y: 0,
        duration: 3.4,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: contentRef.current,
          start: 'top 80%',
          toggleActions: 'play none none none',
        },
      }
    )

    gsap.fromTo(
      imageRef.current,
      { opacity: 0, y: -100 }, 
      {
        opacity: 1,
        y: 0,
        duration: 3,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: imageRef.current,
          start: 'top 80%',
          toggleActions: 'play none none none',
        },
      }
    )
  }, [])
useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    if (headingRef.current) {
      observer.observe(headingRef.current);
    }

    return () => observer.disconnect();
  }, []);
  return (
    <div className="menu1" id='menu'>
      <div  ref={headingRef} className={`menu ${isVisible ? "slide-in" : ""}`}><u>About Us and Our Services</u></div>
      <div className="container">
        <div className="content" ref={contentRef}>
          <p>Welcome to Dr. Komal Aditi Kapoor’s Physiotherapy Clinic, your trusted destination for expert care in Faridabad, conveniently located opposite Ghai Hospital at Sector 9-10 Dividing Road.</p>
          <p>
          Led by Dr. Komal Aditi Kapoor, with valuable international experience from Bahrain Physiotherapy Centre, ensuring you receive world-class treatment.
</p>
<p>
The clinic offers a wide range of physiotherapy services, including short wave diathermy, ultrasonic therapy, muscle stimulation, TENS, IFT, and hydrocollator packs.
</p>
<p>
Discover advanced healing options including Pranic Healing, Cupping Therapy.</p>

     
         </div>
        <div className="image" ref={imageRef}>
          <img src='./images/services.jpg' className='rounded-[30px]' alt="Latte" />
        </div>
      </div>
    </div>
  )
}

export default Menu1
