
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  HeartHandshake,
} from "lucide-react";

import heroImage from "../../assets/images/banners/hero-banner.jpg";
import "../../styles/hero.css";

const heroSlides = [
  {
    id: "home",
    image: heroImage,
    label: "GOD'S FAMILY – THE UNIVERSAL FAMILY",
    title: (
      <>
        Sharing God's Love,
        <span> Care, Compassion </span>
        and Salvation
      </>
    ),
    description:
      "Sharing God's Love, Care, Compassion and Salvation with the People and Families of the World.",
    primaryText: "Request Prayer",
    primaryPath: "/prayer-request",
    secondaryText: "Explore Our Ministry",
    secondaryPath: "/about-us",
    supportText: "24/7 Prayer Support Available",
  },
  {
    id: "evangelism",
    image: "/images/hero/evangelism.png",
    label: "EVANGELISM MINISTRY",
    title: (
      <>
        Spreading the Good News of <span>Jesus Christ</span>
      </>
    ),
    description:
      "Sharing the Gospel, bringing hope to communities and leading people towards the love and salvation of Jesus Christ.",
    primaryText: "Explore Evangelism",
    primaryPath: "/evangelism",
    secondaryText: "Contact Us",
    secondaryPath: "/contact-us",
    supportText: "Sharing God's Word and Love",
  },
  {
    id: "compassion",
    image: "/images/hero/love-and-compassion.png",
    label: "LOVE AND COMPASSION",
    title: (
      <>
        Serving People with <span>Love and Compassion</span>
      </>
    ),
    description:
      "Extending care, kindness and support to the poor, needy, widows, children and people in difficult circumstances.",
    primaryText: "Our Compassion Ministry",
    primaryPath: "/compassion-ministries",
    secondaryText: "Support Our Mission",
    secondaryPath: "/donations",
    supportText: "Serving God by Serving His People",
  },
  {
    id: "prayer",
    image: "/images/hero/prayer-ministry.png",
    label: "ONLINE PRAYER TOWER INDIA",
    title: (
      <>
        We Are Here to <span>Pray With You</span>
      </>
    ),
    description:
      "Whatever you are going through, share your prayer requests with us. We believe in the power of prayer and God's unfailing love.",
    primaryText: "Submit Prayer Request",
    primaryPath: "/prayer-request",
    secondaryText: "Prayer Tower",
    secondaryPath: "/prayer-tower",
    supportText: "You Are Not Alone",
  },
  {
    id: "discipleship",
    image: "/images/hero/discipleship.png",
    label: "DISCIPLESHIP MINISTRY",
    title: (
      <>
        Growing Together in <span>Faith and Christ</span>
      </>
    ),
    description:
      "Encouraging spiritual growth, strengthening faith and helping people build a deeper relationship with Jesus Christ.",
    primaryText: "Explore Our Ministry",
    primaryPath: "/multiple-ministries",
    secondaryText: "Request Prayer",
    secondaryPath: "/prayer-request",
    supportText: "Growing in God's Word",
  },
  {
    id: "church",
    image: "/images/hero/church-planting.png",
    label: "CHURCH AND MINISTRY",
    title: (
      <>
        Building Communities Through <span>Faith and Love</span>
      </>
    ),
    description:
      "Supporting Christian ministry, encouraging fellowship and sharing the message of God's love with communities.",
    primaryText: "Discover Our Ministries",
    primaryPath: "/multiple-ministries",
    secondaryText: "Get in Touch",
    secondaryPath: "/contact-us",
    supportText: "Together in God's Mission",
  },
];

function Hero() {
  const [activeSlide, setActiveSlide] = useState(0);

  const currentSlide = heroSlides[activeSlide];

  const goToNext = () => {
    setActiveSlide((prev) => (prev + 1) % heroSlides.length);
  };

  const goToPrevious = () => {
    setActiveSlide(
      (prev) => (prev - 1 + heroSlides.length) % heroSlides.length
    );
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % heroSlides.length);
    }, 8000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section
      className="home-hero"
      style={{
        backgroundImage: `url(${currentSlide.image})`,
      }}
    >
      <div className="home-hero-overlay"></div>

      <div className="container home-hero-container">
        <div className="home-hero-content" key={currentSlide.id}>
          <span className="home-hero-label">
            {currentSlide.label}
          </span>

          <h1>{currentSlide.title}</h1>

          <p className="home-hero-description">
            {currentSlide.description}
          </p>

          <div className="home-hero-actions">
            <Link
              to={currentSlide.primaryPath}
              className="hero-btn hero-btn-primary"
            >
              <HeartHandshake size={19} />
              {currentSlide.primaryText}
            </Link>

            <Link
              to={currentSlide.secondaryPath}
              className="hero-btn hero-btn-outline"
            >
              {currentSlide.secondaryText}
              <ArrowRight size={18} />
            </Link>
          </div>

          <div className="home-hero-support">
            <span className="support-indicator"></span>
            {currentSlide.supportText}
          </div>
        </div>
      </div>

      {/* Left and Right Arrows */}
      <div className="hero-slider-controls">
        <button
          type="button"
          className="hero-slider-arrow"
          onClick={goToPrevious}
          aria-label="Previous slide"
        >
          <ArrowLeft size={21} />
        </button>

        <button
          type="button"
          className="hero-slider-arrow"
          onClick={goToNext}
          aria-label="Next slide"
        >
          <ArrowRight size={21} />
        </button>
      </div>

      {/* Bottom Center Dots */}
      <div className="hero-slider-dots">
        {heroSlides.map((slide, index) => (
          <button
            key={slide.id}
            type="button"
            className={`hero-slider-dot ${
              activeSlide === index ? "active" : ""
            }`}
            onClick={() => setActiveSlide(index)}
            aria-label={`Go to slide ${index + 1}`}
            aria-current={activeSlide === index ? "true" : undefined}
          />
        ))}
      </div>
    </section>
  );
}

export default Hero;
