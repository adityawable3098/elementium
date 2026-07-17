import "./Customer.css";

import customer1 from "../assets/images/customer1.png";
import customer2 from "../assets/images/customer2.png";
import customer3 from "../assets/images/customer3.png";
import customer4 from "../assets/images/customer4.png";
import customer5 from "../assets/images/customer5.png";
import customer6 from "../assets/images/customer6.png";
import customer7 from "../assets/images/customer7.png";
import customerMain from "../assets/images/customer8.png";

import { Quote } from "lucide-react";

function Customer() {
  return (
    <section className="customer">

      {/* Floating Images */}

      <img src={customer1} alt="" className="c1" />
      <img src={customer2} alt="" className="c2" />
      <img src={customer3} alt="" className="c3" />
      <img src={customer4} alt="" className="c4" />
      <img src={customer5} alt="" className="c5" />
      <img src={customer6} alt="" className="c6" />
      <img src={customer7} alt="" className="c7" />
      <img src={customerMain} alt="" className="main-customer" />

      <div className="customer-heading">

        <h2>
          <span className="green">What</span> our customer
          <br />
          says <span className="underline">About Us</span>
        </h2>

      </div>

      <div className="testimonial">

        <Quote className="quote-left" size={45} />

        <p>
          Elementium delivered the site with the timeline as they requested.
          In the end, the client found a 50% increase in traffic within days
          since its launch. They also had an impressive ability to use
          technologies that the company hadn't used, which have also proved
          to be easy to use and reliable.
        </p>

        <Quote className="quote-right" size={45} />

      </div>

    </section>
  );
}

export default Customer;