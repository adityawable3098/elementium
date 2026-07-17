import "./About.css";

import meeting from "../assets/images/meeting.png";
import triangle from "../assets/images/triangle.png";
import line from "../assets/images/curve-line.png";

function About() {
  return (
    <section className="about">
      <div className="about-content">

        {/* Background Blur */}
        <div className="about-blur"></div>

        {/* Curved Line */}
        <img src={line} alt="" className="about-line" />

        {/* Left Side */}
        <div className="about-text">
          <h2>
            Tomorrow should
            <br />
            be better than <span>today</span>
          </h2>

          <p>
            We are a team of strategists, designers,
            communicators, researchers. Together,
            we believe that progress only happens
            when you refuse to play things safe.
          </p>

          <a href="#" className="read-more">
            Read More
          </a>
        </div>

        {/* Right Side */}
        <div className="about-image">
          <img
            src={triangle}
            alt=""
            className="triangle"
          />

          <img
            src={meeting}
            alt="Meeting"
            className="meeting"
          />
        </div>

      </div>
    </section>
  );
}

export default About;