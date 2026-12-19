
import { Phone, MessageCircle, Headphones } from "lucide-react";
import "../../styles/prayer-support-contact.css";

const contactNumbers = [
  "+91 8754054789",
  "+91 9677486631",
  "+91 8124013328",
  "+91 8754685724",
];

function PrayerSupportContact() {
  return (
    <section className="prayer-support-contact-section">
      <div className="container">
        <div className="prayer-support-contact-header">
          <span className="prayer-support-eyebrow">
            WE ARE HERE TO PRAY WITH YOU
          </span>

          <h2>24/7 Prayer Support</h2>

          <p>
            We warmly welcome you to contact us for prayer support
            and encouragement.
          </p>
        </div>

        <div className="prayer-support-panels">

          {/* Prayer Helpline */}
          <div className="prayer-contact-panel prayer-helpline-panel">
            <div className="prayer-panel-icon">
              <Phone size={30} />
            </div>

            <h3>Prayer Helpline</h3>

            <p>
              Call us directly for prayer support and spiritual
              encouragement.
            </p>

            <div className="prayer-panel-numbers">
              {contactNumbers.map((number) => (
                <a
                  href={`tel:${number.replace(/\s/g, "")}`}
                  key={number}
                  className="prayer-contact-number"
                >
                  <Phone size={17} />
                  <span>{number}</span>
                </a>
              ))}
            </div>

            <span className="prayer-panel-footer">
              Available for Prayer Support
            </span>
          </div>

          {/* WhatsApp Support */}
          <div className="prayer-contact-panel whatsapp-support-panel">
            <div className="prayer-panel-icon">
              <MessageCircle size={30} />
            </div>

            <h3>WhatsApp Prayer Support</h3>

            <p>
              Send us your prayer requests through WhatsApp.
              We will be glad to remember you in our prayers.
            </p>

            <div className="prayer-panel-numbers">
              {contactNumbers.map((number) => {
                const whatsappNumber = number.replace(/\D/g, "");

                return (
                  <a
                    href={`https://wa.me/${whatsappNumber}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    key={number}
                    className="prayer-contact-number"
                  >
                    <MessageCircle size={17} />
                    <span>{number}</span>
                  </a>
                );
              })}
            </div>

            <span className="prayer-panel-footer">
              Connect with Us on WhatsApp
            </span>
          </div>

        </div>
      </div>
    </section>
  );
}

export default PrayerSupportContact;
