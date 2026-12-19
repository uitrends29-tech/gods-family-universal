
import { Link } from "react-router-dom";
import { ArrowRight, BookOpen } from "lucide-react";
import bibleImage from "../../assets/images/banners/bible.jpg";
import doveImage from "../../assets/images/banners/dove.jpg";
import "../../styles/bible-verse-home.css";

function BibleVerseSection() {
  return (
    <section className="bible-verse-section">
      <div className="bible-verse-container">
        <div className="bible-verse-image">
          <img
            src={bibleImage}
            alt="Open Holy Bible"
            className="bible-main-image"
          />

          {/* <img
            src={doveImage}
            alt=""
            aria-hidden="true"
            className="bible-dove-decoration"
          /> */}

          <div className="bible-image-caption">
            <BookOpen size={22} />
            <span>THE WORD OF GOD</span>
          </div>
        </div>

        <div className="bible-verse-content">
          <span className="bible-verse-eyebrow">
            GUIDANCE FOR EVERY FAMILY
          </span>

          <h2>
            Let God's Word Be a <span>Light</span> in Your Life
          </h2>

          <div className="bible-quote-mark">“</div>

          <blockquote>
            Your word is a lamp to my feet and a light to my path.
          </blockquote>

          <p className="bible-verse-reference">
            PSALM 119:105
          </p>

          <p className="bible-verse-description">
            God's Word gives us guidance, hope, strength and encouragement.
            May every family find comfort and direction through His Word.
          </p>

          <Link to="/about-us/faith-and-belief" className="bible-verse-link">
            Read Our Faith and Belief
            <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
}

export default BibleVerseSection;
