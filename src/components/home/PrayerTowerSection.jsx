
import { Link } from "react-router-dom";
import {
  HeartHandshake,
  Phone,
  MessageCircle,
  Video,
  ArrowRight,
} from "lucide-react";

import prayerImage from "../../assets/images/banners/prayer-tower.jpg";
import crossImage from "../../assets/images/banners/cross.jpg";
import "../../styles/prayer-tower-home.css";

const prayerNumbers = [
  "+91 8754054789",
  "+91 9677486631",
  "+91 8124013328",
  "+91 8754685724",
];

function PrayerTowerSection() {
  return (
    <section className="prayer-home-section">
      <div className="container prayer-home-container">
        <div className="prayer-home-image-wrapper">
          <img
            src={prayerImage}
            alt="Prayer and worship"
            className="prayer-home-image"
            loading="lazy"
          />

          <div className="prayer-home-image-overlay"></div>

          {/* <img
            src={crossImage}
            alt=""
            aria-hidden="true"
            className="prayer-home-cross"
          /> */}

          <div className="prayer-home-image-text">
            <HeartHandshake size={36} />
            <h3>WE PRAY, BUT GOD HEALS!</h3>
            <p>United in Prayer and Faith</p>
          </div>
        </div>

        <div className="prayer-home-content">
          <span className="prayer-home-eyebrow">
            YOU ARE NOT ALONE
          </span>

          <h2>
            GOD'S FAMILY <span>PRAYER TOWER</span>
          </h2>

          <p className="prayer-home-description">
            We are committed to praying for people and families,
            offering prayer support, counseling and opportunities
            to join together in prayer.
          </p>

          <div className="prayer-home-features">
            <div>
              <Phone size={21} />
              <span>Prayer through Phone Calls</span>
            </div>

            <div>
              <MessageCircle size={21} />
              <span>Prayer Support through WhatsApp</span>
            </div>

            <div>
              <Video size={21} />
              <span>Online Prayer Meetings through Google Meet and Zoom</span>
            </div>
          </div>

          <div className="prayer-home-contact">
            <span>24/7 PRAYER SUPPORT</span>

            {prayerNumbers.map((number) => (
              <a
                key={number}
                href={`tel:${number.replace(/\s/g, "")}`}
              >
                <Phone size={15} />
                {number}
              </a>
            ))}
          </div>

          <Link
            to="/prayer-tower"
            className="prayer-home-button"
          >
            Visit Prayer Tower
            <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
}

export default PrayerTowerSection;
