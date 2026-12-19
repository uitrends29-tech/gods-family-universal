
import { Heart, HandHeart, Users, BookOpen } from "lucide-react";
import { Link } from "react-router-dom";
import prayingHands from "../../assets/images/banners/welcom.jpeg";
import "../../styles/welcome.css";

const values = [
  {
    icon: Heart,
    title: "We Love",
    description: "Sharing God's unconditional love.",
  },
  {
    icon: HandHeart,
    title: "We Care",
    description: "Showing kindness and compassion.",
  },
  {
    icon: Users,
    title: "We Share",
    description: "Serving people and families.",
  },
  {
    icon: BookOpen,
    title: "We Pray",
    description: "Praying and trusting in God's power.",
  },
];

function WelcomeSection() {
  return (
    <section className="welcome-section section">
      <div className="container">
        {/* Image and main introduction */}
        <div className="welcome-grid">
          <div className="welcome-image-wrapper">
            <img
              src={prayingHands}
              alt="Dove and cross representing faith and prayer"
              className="welcome-image"
            />

            <div className="welcome-image-caption">
              <span>GOD'S FAMILY</span>
              <strong>United in Prayer and Love</strong>
            </div>
          </div>

          <div className="welcome-content">
            <span className="welcome-eyebrow">
              WELCOME TO OUR FAMILY
            </span>

            <h2>
              Welcome to <span>God's Family</span>
            </h2>

            <p className="welcome-description">
              Welcome to GOD’S FAMILY, a worldwide Christian prayer and
              compassion ministry dedicated to sharing the Truth, Power,
              Glory, Holiness, Righteousness, Love, Care, Compassion and
              Salvation of Almighty God with the people and families of
              the world.
            </p>

            <p className="welcome-description">
              We believe that every human being is precious in the sight
              of God. Regardless of nationality, social background,
              caste, colour or circumstances, every individual deserves
              love, dignity, kindness, prayer and compassion.
            </p>

            <p className="welcome-description">
              Our heartfelt desire is to bring hope to the hopeless,
              comfort to the broken-hearted, encouragement to the
              discouraged, spiritual guidance to those seeking God,
              and loving support to people and families facing difficult
              situations.
            </p>
          </div>
        </div>

        {/* Remaining introduction below the two-column section */}
        <div className="welcome-continuation">
          <p className="welcome-description">
            The ministry especially remembers those who are suffering
            from sickness, chronic diseases, disabilities, poverty,
            loneliness, childlessness, family disputes, financial
            difficulties, spiritual struggles, persecution, rejection
            and various other hardships.
          </p>

          <p className="welcome-description">
            Through prayer, counselling, evangelism, spiritual
            encouragement, online meetings, follow-up ministry and
            charitable activities, we seek to demonstrate the love
            of Jesus Christ and proclaim His message of everlasting
            salvation.
          </p>
        </div>

        {/* Ministry values */}
        <div className="welcome-values">
          {values.map(({ icon: Icon, title, description }) => (
            <div className="welcome-value" key={title}>
              <div className="welcome-value-icon">
                <Icon size={21} />
              </div>

              <div>
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
            </div>
          ))}
        </div>

        <Link to="/about-us" className="welcome-link">
          Discover Our Ministry →
        </Link>
      </div>
    </section>
  );
}

export default WelcomeSection;
