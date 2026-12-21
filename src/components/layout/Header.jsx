
import Navbar from "../navigation/Navbar";
import { Phone, Mail, HeartHandshake } from "lucide-react";
import "../../styles/header.css";
import ministryLogo from "../../assets/images/logo/logo_blue.gif";


const prayerNumbers = [
  "+91 8754054789",
  "+91 9677486631",
  "+91 8124013328",
  "+91 8754685724",
];

function Header() {
  return (
    <header className="site-header sticky-header-wrapper">
      {/* Top Information Bar */}
      <div className="header-topbar">
        <div className="container header-topbar-inner">
          <div className="header-contact">
            <span>
              <Phone size={14} />
              24/7 Prayer Support
            </span>

            <span>
              <Mail size={14} />
              godsfamily2001@gmail.com
            </span>
          </div>

          <div className="header-top-message">
            Sharing God's Love, Care and Compassion
          </div>
        </div>
      </div>

      {/* Main Branding */}
      <div className="header-main">
        <div className="container header-main-inner">
          <a href="/" className="header-brand">
            <img
              src={ministryLogo}
              alt="GOD'S FAMILY Logo"
              className="header-logo"
            />

            <div className="header-brand-text">
              <h1>GOD'S FAMILY</h1>
              <p>The Universal Family</p>
              <span>
                Love • Care • Compassion • Prayer
              </span>
            </div>
          </a>

          <div className="header-prayer-action">
            <div className="header-prayer-icon">
              <HeartHandshake size={25} />
            </div>

            <div>
              <span>Need Prayer Support?</span>
              <a href={`tel:${prayerNumbers[0].replace(/\s/g, "")}`}>
                {prayerNumbers[0]}
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <Navbar />
    </header>
  );
}

export default Header;
