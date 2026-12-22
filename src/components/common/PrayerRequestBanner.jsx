
import { Link } from "react-router-dom";
import {
  HeartHandshake,
  ArrowRight,
  HandHeart,
} from "lucide-react";
import "../../styles/components/PrayerRequestBanner.css";

export default function PrayerRequestBanner() {
  return (
    <section className="prayer-banner">
      <div className="prayer-banner-container">
        <div className="prayer-banner-icon">
          <HeartHandshake size={34} strokeWidth={1.6} />
        </div>

        <div className="prayer-banner-content">
          <span className="prayer-banner-eyebrow">
            YOU ARE NOT ALONE
          </span>

          <h2>Need Someone to Pray With You?</h2>

          <p>
            Whatever you are facing in life, share your prayer request
            with us. We believe in the power of prayer and would be
            honoured to stand with you in faith.
          </p>
        </div>

        <Link to="/prayer-request" className="prayer-banner-button">
          <HandHeart size={18} />
          <span>Share Your Prayer Request</span>
          <ArrowRight size={17} />
        </Link>
      </div>
    </section>
  );
}
