
import { Link } from "react-router-dom";
import { ArrowRight, HeartHandshake } from "lucide-react";
import heroImage from "../../assets/images/banners/hero-banner.jpg";
import "../../styles/hero.css";

function Hero() {
  return (
    <section
      className="home-hero"
      style={{ backgroundImage: `url(${heroImage})` }}
    >
      <div className="home-hero-overlay"></div>

      <div className="container home-hero-container">
        <div className="home-hero-content">
          <span className="home-hero-label">
            GOD'S FAMILY – THE UNIVERSAL FAMILY
          </span>

          <h1>
            Sharing God's Love,
            <span> Care, Compassion </span>
            and Salvation
          </h1>

          <p className="home-hero-description">
            Sharing God's Love, Care, Compassion and Salvation
            with the People and Families of the World.
          </p>

          <div className="home-hero-actions">
            <Link to="/prayer-request" className="hero-btn hero-btn-primary">
              <HeartHandshake size={19} />
              Request Prayer
            </Link>

            <Link to="/about-us" className="hero-btn hero-btn-outline">
              Explore Our Ministry
              <ArrowRight size={18} />
            </Link>
          </div>

          <div className="home-hero-support">
            <span className="support-indicator"></span>
            24/7 Prayer Support Available
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
