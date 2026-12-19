
import { Link } from "react-router-dom";
import {
  HeartHandshake,
  HandHeart,
  ArrowRight,
  Gift,
} from "lucide-react";
import donationImage from "../../assets/images/banners/donation.jpg";
import "../../styles/donation-home.css";

function DonationSection() {
  return (
    <section className="home-donation-section">
      <div className="home-donation-container">
        <div className="home-donation-content">
          <span className="home-donation-eyebrow">
            BE A BLESSING
          </span>

          <h2>
            Together, We Can <span>Share God's Love</span>
          </h2>

          <p>
            Your support helps GOD'S FAMILY continue sharing love,
            care, compassion and prayer with people and families.
            Join us in supporting the ministry and its activities.
          </p>

          <div className="home-donation-actions">
            <Link to="/donations" className="home-donation-primary">
              <HandHeart size={19} />
              Support Our Ministry
              <ArrowRight size={18} />
            </Link>

            <Link to="/donations/online-donation" className="home-donation-secondary">
              <Gift size={19} />
              Online Donation
            </Link>
          </div>

          <div className="home-donation-note">
            <HeartHandshake size={21} />
            <span>
              Every contribution helps us continue serving people and families.
            </span>
          </div>
        </div>

        <div className="home-donation-image">
          <img src={donationImage} alt="Hands joined in prayer" />
          <div className="home-donation-image-caption">
            <span>GOD'S FAMILY</span>
            <strong>WE LOVE · WE CARE · WE SHARE · WE PRAY</strong>
          </div>
        </div>
      </div>
    </section>
  );
}

export default DonationSection;
