
import {
  Heart,
  HeartHandshake,
  Baby,
  Sparkles,
  ShieldCheck,
  Users,
  GraduationCap,
  Wallet,
  Cross,
  BookOpen,
} from "lucide-react";
import "../../styles/prayer-tower-introduction.css";

const prayerServices = [
  {
    icon: Heart,
    text: "Personal and family prayer support.",
  },
  {
    icon: HeartHandshake,
    text: "Prayer for healing and comfort during sickness and suffering.",
  },
  {
    icon: Baby,
    text: "Special prayers for families longing for the gift of a child.",
  },
  {
    icon: Sparkles,
    text: "Prayer for spiritual growth and the anointing of the Holy Spirit.",
  },
  {
    icon: ShieldCheck,
    text: "Prayer for deliverance from sinful bondage and spiritual darkness.",
  },
  {
    icon: Users,
    text: "Prayer for peace, unity, love and divine protection in families.",
  },
  {
    icon: GraduationCap,
    text: "Prayer for wisdom, education, employment and career development.",
  },
  {
    icon: Wallet,
    text: "Prayer for financial difficulties and challenging circumstances.",
  },
  {
    icon: Cross,
    text: "Prayer for salvation, faith and a closer relationship with Jesus Christ.",
  },
  {
    icon: BookOpen,
    text: "Spiritual counselling and guidance through God's Word.",
  },
];

function PrayerTowerSection() {
  return (
    <section className="prayer-tower-section">
      <div className="container">
        <div className="prayer-tower-heading">
          <span className="prayer-tower-eyebrow">
            WELCOME TO
          </span>

          <h2>
            GOD’S FAMILY <span>PRAYER TOWER</span>
          </h2>

          <div className="prayer-tower-divider"></div>

          <p className="prayer-tower-subtitle">
            A place of prayer, encouragement, spiritual guidance
            and Christian fellowship.
          </p>

          <p className="prayer-tower-introduction">
            We warmly welcome you to seek prayer support,
            spiritual counselling and encouragement through
            our prayer ministry.
          </p>
        </div>

        <h3 className="prayer-services-heading">
          Our Prayer Services Include
        </h3>

        <div className="prayer-services-grid">
          {prayerServices.map((service, index) => {
            const Icon = service.icon;

            return (
              <div className="prayer-service-card" key={index}>
                <div className="prayer-service-icon">
                  <Icon size={23} />
                </div>

                <p>{service.text}</p>
              </div>
            );
          })}
        </div>

        <div className="prayer-tower-note">
          <HeartHandshake size={26} />

          <p>
            We believe in praying with faith, love and compassion,
            while encouraging everyone to seek appropriate medical,
            professional and practical help whenever necessary.
          </p>
        </div>
      </div>
    </section>
  );
}

export default PrayerTowerSection;
