import "./Progress.css";

import work from "../assets/images/working.png";
import triangle from "../assets/images/triangle2.png";
import line2 from "../assets/images/offer-line.png";

function Progress() {
  return (
    <section className="progress">

      {/* Red Wavy Line */}
      <img src={line2} alt="" className="progress-line" />

      <div className="progress-content">

        {/* Left Image */}
        <div className="progress-image">

          {/* Top Left Triangle */}
          <img
            src={triangle}
            alt=""
            className="progress-triangle progress-triangle-top"
          />

          {/* Bottom Right Triangle */}
          <img
            src={triangle}
            alt=""
            className="progress-triangle progress-triangle-bottom"
          />

          {/* Circular Image */}
          <img
            src={work}
            alt="Work"
            className="work-image"
          />

        </div>

        {/* Right Text */}
        <div className="progress-text">

          <h2>
            See how we can
            <br />
            help you <span>progress</span>
          </h2>

          <p>
            We add a layer of fearless insights and action that
            allows change makers to accelerate their progress in
            areas such as brand, design, digital, comms and social
            research.
          </p>

          <a href="#">Read More</a>

        </div>

      </div>

    </section>
  );
}

export default Progress;