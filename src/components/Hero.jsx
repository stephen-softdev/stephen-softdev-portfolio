import React from "react";
import "./Hero.css";
import profile from "../assets/stephen-softdev.jpeg";
import bg from "../assets/hero_bg.png";

function Hero() {
  return (
    <section id="home" className="hero" style={{ backgroundImage: `url(${bg})` }}>
      
      <nav className="navbar">
        <h2 className="logo">StephenSoftDev</h2>

        <ul>
          <li><a href="#home">Home</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#services">Services</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </nav>

      <div className="hero-content">

        {/* Profile Card */}
        <div className="hero-image">

          <div className="card-bg"></div>

          <div className="card-profile">
            <img src={profile} alt="profile" />
          </div>

        </div>

        {/* Text Section */}
        <div className="hero-text">
          <h1>
            My Self <span>Stephen Raj</span>
          </h1>

          <h3>I'm A Web Developer</h3>

          <p>
            The goal isn’t to build a website. The goal is to build your
            business.
          </p>

          <div className="buttons">
            <button className="btn">Download CV</button>
            <button className="btn2">More Info</button>
          </div>
        </div>

      </div>

    </section>
  );
}

export default Hero;