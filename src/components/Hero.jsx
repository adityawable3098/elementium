import "./Hero.css";

import person1 from "../assets/images/person1.png";
import person2 from "../assets/images/person2.png";
import person3 from "../assets/images/person3.png";
import person4 from "../assets/images/person4.png";
import person5 from "../assets/images/person5.png";
import person6 from "../assets/images/person6.png";
import person7 from "../assets/images/person7.png";
import person8 from "../assets/images/person8.png";

//import purpleShape from "../assets/images/hero.png";
//import purpleShape from "../../assets/images/purple-shape.png";

function Hero() {
  return (
    <section className="hero">
      <div className="hero-container">

        {/* Hero Heading */}
        <h1 className="hero-title">
          The <span className="highlight yellow">thinkers</span> and
          <br />
          doers were <span className="highlight pink">changing</span>
          <br />
          the <span className="highlight green">status</span> Quo with
        </h1>

        <p className="hero-description">
          We are a team of strategists, designers, communicators,
          researchers. Together, we believe that progress only
          happens when you refuse to play things safe.
        </p>

        {/* Purple Shape */}
        {/* <img
          src={purpleShape}
          alt="shape"
          className="purple-shape"
        /> */}
        

        {/* Team Members */}
        <div className="team-members">

  <img src={person1} className="member member1" alt="" />
  <img src={person2} className="member member2" alt="" />
  <img src={person3} className="member member3" alt="" />
  <img src={person4} className="member member4" alt="" />
  <img src={person5} className="member member5" alt="" />
  <img src={person6} className="member member6" alt="" />
  <img src={person7} className="member member7" alt="" />
  <img src={person8} className="member member8" alt="" />

</div>

      </div>
    </section>
  );
}

export default Hero;