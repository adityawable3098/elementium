import "./Offer.css";
import { ArrowRight } from "lucide-react";
import sticker from "../assets/images/sticker.png";

function Offer() {
  return (
    <section className="offer">

      {/* Heading */}
      <div className="offer-heading">
        <h2>
          What we <span>can</span>
          <br />
          <span className="underline">offer</span> you!
        </h2>
      </div>

      {/* Services */}
      <div className="offer-list">

        <div className="offer-item">
          <div className="offer-left">
            Office of multiple
            <br />
            interest content
          </div>

          <div className="offer-center">
            Collaborative &amp; partnership
          </div>

          <ArrowRight size={26} />
        </div>

        <div className="offer-item">
          <div className="offer-left">
            The hanger US Air force
            <br />
            digital experimental
          </div>

          <div className="offer-center">
            We talk about our weight
          </div>

          <ArrowRight size={26} />
        </div>

        <div className="offer-item">
          <div className="offer-left">
            Delta faucet content,
            <br />
            social, digital
          </div>

          <div className="offer-center">
            Piloting digital confidence
          </div>

          <ArrowRight size={26} />
        </div>

      </div>

      {/* Sticker */}
      <img
        src={sticker}
        alt="Sticker"
        className="offer-sticker"
      />

    </section>
  );
}

export default Offer;