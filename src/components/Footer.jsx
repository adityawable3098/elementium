import "./Footer.css";

import shape from "../assets/images/footer-purple.png";
import lineLeft from "../assets/images/newsletter-line.png";
import lineRight from "../assets/images/newsletter-line.png";

function Footer() {
  return (
    <footer className="footer">

      {/* Decorative Lines */}
      <img src={lineLeft} alt="" className="footer-line-left" />
      <img src={lineRight} alt="" className="footer-line-right" />

      {/* Purple Shape */}
      <img src={shape} alt="" className="footer-shape" />

      <div className="footer-container">

        <div className="newsletter">

          <h2>
            Subscribe to
            <br />
            our newsletter
          </h2>

          <p>
            To make your stay special and even more memorable
          </p>

          <button>Subscribe Now</button>

        </div>

        <hr />

        <div className="footer-links">

          <div>
            <h4>Company</h4>
            <a href="#">Home</a>
            <a href="#">Studio</a>
            <a href="#">Service</a>
            <a href="#">Blog</a>
          </div>

          <div>
            <h4>Terms & Policies</h4>
            <a href="#">Privacy Policy</a>
            <a href="#">Terms & Conditions</a>
            <a href="#">Explore</a>
            <a href="#">Accessibility</a>
          </div>

          <div>
            <h4>Follow Us</h4>
            <a href="#">Instagram</a>
            <a href="#">LinkedIn</a>
            <a href="#">Youtube</a>
            <a href="#">Twitter</a>
          </div>

          <div>
            <h4>Contact</h4>
            <p>1498W Fulton St, STE</p>
            <p>2D Chicago, IL 63867.</p>
            <p>(123) 45678900</p>
            <p>info@elementium.com</p>
          </div>

        </div>

        <div className="copyright">
          ©2023 Elementium. All rights reserved.
        </div>

      </div>

    </footer>
  );
}

export default Footer;