
import {
  MapPin,
  Phone,
  Mail,
  UserRound,
  Navigation,
} from "lucide-react";
import "../../styles/prayer-tower-location.css";

const phoneNumbers = [
  "+91 8754054789",
  "+91 9677486631",
  "+91 8124013328",
  "+91 8754685724",
];

const emailAddresses = [
  "godsfamily2000@gmail.com",
  "godsfamily2001@gmail.com",
];

function PrayerTowerLocationSection() {
  return (
    <section className="prayer-tower-location-section">
      <div className="container">
        <div className="prayer-location-heading">
          <span>OUR PRAYER TOWER</span>
          <h2>OUR PRAYER TOWER – VELLORE, INDIA</h2>
          <div className="prayer-location-divider"></div>
        </div>

        <div className="prayer-location-card">
          <div className="prayer-location-address">
            <div className="prayer-location-icon">
              <MapPin size={30} />
            </div>

            <h3>GOD’S FAMILY PRAYER TOWER</h3>

            <p>
              Indira Super Specialty Hospital, Silk Mill,
              <br />
              Near Millennium Plaza and Rangalaya Hotel,
              <br />
              Katpadi Road, Vellore – 632007,
              <br />
              Tamil Nadu, India.
            </p>

            <a
              href="https://www.google.com/maps/search/?api=1&query=Indira+Super+Specialty+Hospital+Silk+Mill+Vellore+Tamil+Nadu"
              target="_blank"
              rel="noopener noreferrer"
              className="prayer-location-map-link"
            >
              <Navigation size={17} />
              View Location
            </a>
          </div>

          <div className="prayer-location-contact">
            <div className="prayer-contact-block">
              <h3>
                <Phone size={20} />
                Prayer Helpline / WhatsApp
              </h3>

              <div className="prayer-location-numbers">
                {phoneNumbers.map((number) => (
                  <a key={number} href={`tel:${number.replace(/\s/g, "")}`}>
                    {number}
                  </a>
                ))}
              </div>
            </div>

            <div className="prayer-contact-block">
              <h3>
                <Mail size={20} />
                Email Addresses
              </h3>

              <div className="prayer-location-emails">
                {emailAddresses.map((email) => (
                  <a key={email} href={`mailto:${email}`}>
                    {email}
                  </a>
                ))}
              </div>
            </div>

            <div className="prayer-location-founder">
              <UserRound size={21} />
              <div>
                <span>Founder and President</span>
                <strong>Pastor P. R. Pani</strong>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default PrayerTowerLocationSection;
