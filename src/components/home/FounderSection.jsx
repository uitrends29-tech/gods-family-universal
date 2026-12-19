
import { Link } from "react-router-dom";
import { ArrowRight, Quote } from "lucide-react";

import founderImage from "../../assets/images/founder/pastor-pr-pani.png";
import doveImage from "../../assets/images/banners/dove.jpg";

import "../../styles/founder-home.css";

function FounderSection() {
  return (
    <section className="founder-home-section">
      <div className="container founder-home-container">
        <div className="founder-home-image-area">
          <div className="founder-home-image-frame">
            <img
              src={founderImage}
              alt="Pastor P. R. Pani, Founder and President of God's Family"
              className="founder-home-image"
              loading="lazy"
            />
          </div>

          {/* <img
            src={doveImage}
            alt=""
            aria-hidden="true"
            className="founder-home-dove"
          /> */}

          <div className="founder-home-image-caption">
            <strong>Pastor P. R. Pani</strong>
            <span>Founder and President</span>
          </div>
        </div>

        <div className="founder-home-content">
          <span className="founder-home-eyebrow">
            OUR FOUNDER AND PRESIDENT
          </span>

          <h2>
            A Heart Dedicated to <span>God's Family</span>
          </h2>

          <div className="founder-home-quote-icon">
            <Quote size={28} />
          </div>

          <p className="founder-home-description">
            GOD'S FAMILY – THE UNIVERSAL FAMILY is dedicated to
            sharing God's love, care, compassion and salvation
            with people and families around the world.
          </p>

          <p className="founder-home-description">
            Through this ministry, we continue our commitment
            to love, care, share and pray for people and families.
          </p>

          <div className="founder-home-name">
            <h3>Pastor P. R. Pani</h3>
            <span>Founder and President</span>
          </div>

          <Link to="/founder" className="founder-home-button">
            Read Founder’s Story
            <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
}

export default FounderSection;
