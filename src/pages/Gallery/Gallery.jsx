
import { Link } from "react-router-dom";
import {
  Images,
  Video,
  Camera,
  Heart,
  ArrowRight,
  Phone,
  MessageCircle,
  Image,
  BookOpen,
  Sparkles,
  Church,
  HandHeart,
  Users,
  Cross,
} from "lucide-react";

import "../../styles/pages/Gallery.css";
import SEO from "../../components/common/SEO";
// import SEO from "../../components/common/SEO";

const galleryCategories = [
  "Prayer Tower Ministry",
  "Daily Prayer Meetings",
  "Online Prayer Meetings",
  "Fasting Prayer Meetings",
  "Family Prayer Programmes",
  "Evangelism and Village Outreach",
  "Gospel Literature Distribution",
  "Follow-Up Ministry",
  "Soul Winning and Baptism Programmes",
  "Discipleship and Bible Study Programmes",
  "Church Planting Activities",
  "Church Building Initiatives",
  "Sunday School Programmes",
  "Love and Compassion Ministry",
  "Assistance to Poor and Needy Families",
  "Children's and Youth Programmes",
  "Women's Fellowship Programmes",
  "Special Meetings and Conferences",
  "Christmas and New Year Celebrations",
  "Testimonies and Special Ministry Events",
];

const prayerNumbers = [
  "+918754054789",
  "+919677486631",
  "+918124013328",
  "+918754685724",
];

function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="gfi-gallery-heading">
      <span className="gfi-gallery-eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
      <span className="gfi-gallery-heading-line" />
    </div>
  );
}

function Gallery() {
  return (
    <>
      <SEO
        title="Gallery | GOD'S FAMILY INDIA"
        description="Explore photographs and videos of prayer meetings, ministry activities, outreach programmes and fellowship at GOD'S FAMILY INDIA."
        path="/gallery"
      />

      <main className="gfi-gallery-page">
        {/* HERO */}
        <section className="gfi-gallery-hero">
          <div className="gfi-gallery-hero-pattern" />

          <div className="gfi-gallery-container gfi-gallery-hero-content">
            <div className="gfi-gallery-hero-icon">
              <Images size={27} />
            </div>

            <span className="gfi-gallery-hero-eyebrow">
              GOD'S FAMILY INDIA
            </span>

            <h1>GALLERY</h1>
            <h2>Glimpses of God's Goodness, Love and Faithfulness</h2>

            <div className="gfi-gallery-hero-line" />

            <p>
              “O magnify the LORD with me, and let us exalt his name together.”
              <span> – Psalm 34:3 (KJV)</span>
            </p>

            <div className="gfi-gallery-breadcrumb">
              <Link to="/">Home</Link>
              <span>/</span>
              <span>Gallery</span>
            </div>
          </div>
        </section>

        {/* WELCOME */}
        <section className="gfi-gallery-intro gfi-gallery-section">
          <div className="gfi-gallery-container">
            <div className="gfi-gallery-intro-layout">
              <div className="gfi-gallery-intro-mark">
                <Camera size={43} />
                <span>Moments of Faith</span>
                <div />
                <Heart size={24} />
                <small>Memories of God's Goodness</small>
              </div>

              <div className="gfi-gallery-intro-content">
                <SectionHeading
                  eyebrow="WELCOME TO THE GOD'S FAMILY GALLERY"
                  title="Glimpses of Our Ministry Journey"
                />

                <p>
                  Welcome to the Gallery of GOD’S FAMILY – THE UNIVERSAL
                  FAMILY!
                </p>

                <p>
                  We warmly welcome you to explore the photographs and videos
                  of our ministry activities, prayer meetings, worship
                  gatherings, evangelistic programmes, outreach activities,
                  fellowship meetings, charitable services and other special
                  events.
                </p>

                <p>
                  This Gallery is a collection of beautiful memories,
                  meaningful experiences and moments of fellowship that
                  reflect God's goodness and faithfulness in our ministry
                  journey.
                </p>

                <p>
                  Through these photographs and videos, we desire to share how
                  GOD’S FAMILY is committed to serving the Lord by serving His
                  people, spreading the Gospel of Jesus Christ, praying for
                  families, encouraging believers and extending love and
                  compassion to those in need.
                </p>

                <p>
                  Every photograph tells a story. Every video captures a
                  moment. Every testimony reminds us of God's grace and
                  unfailing love.
                </p>

                <p>
                  We give all glory, honour and praise to our Almighty God for
                  every opportunity He has given us to serve Him and His
                  people.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* PHOTO AND VIDEO GALLERY */}
        <section className="gfi-gallery-options gfi-gallery-section">
          <div className="gfi-gallery-container">
            <SectionHeading
              eyebrow="EXPLORE OUR COLLECTIONS"
              title="Photo Gallery & Video Gallery"
              description="Explore photographs and videos capturing our ministry activities, programmes, special events and testimonies."
            />

            <div className="gfi-gallery-option-grid">
              <Link
                to="/gallery/photo-gallery"
                className="gfi-gallery-option-card"
              >
                <div className="gfi-gallery-option-top">
                  <div className="gfi-gallery-option-icon">
                    <Images size={30} />
                  </div>
                  <span className="gfi-gallery-option-index">01</span>
                </div>

                <h3>Photo Gallery</h3>
                <p>
                  Explore photographs of prayer meetings, worship gatherings,
                  evangelism, outreach activities, charitable services and
                  special ministry events.
                </p>

                <span className="gfi-gallery-option-link">
                  Explore Photos <ArrowRight size={17} />
                </span>
              </Link>

              <Link
                to="/gallery/video-gallery"
                className="gfi-gallery-option-card"
              >
                <div className="gfi-gallery-option-top">
                  <div className="gfi-gallery-option-icon">
                    <Video size={30} />
                  </div>
                  <span className="gfi-gallery-option-index">02</span>
                </div>

                <h3>Video Gallery</h3>
                <p>
                  Watch videos of ministry programmes, Gospel outreach,
                  prayer gatherings, worship, fellowship and special events.
                </p>

                <span className="gfi-gallery-option-link">
                  Explore Videos <ArrowRight size={17} />
                </span>
              </Link>
            </div>
          </div>
        </section>

        {/* GALLERY ACTIVITIES */}
        <section className="gfi-gallery-categories gfi-gallery-section">
          <div className="gfi-gallery-container">
            <SectionHeading
              eyebrow="OUR MINISTRY ACTIVITIES"
              title="Our Gallery – A Reflection of God's Love and Faithfulness"
              description="Our Gallery includes photographs and videos from various ministry activities and programmes, such as:"
            />

            <div className="gfi-gallery-category-grid">
              {galleryCategories.map((category, index) => (
                <div className="gfi-gallery-category-item" key={category}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <p>{category}</p>
                </div>
              ))}
            </div>

            <div className="gfi-gallery-category-note">
              <Sparkles size={22} />
              <p>
                We invite you to explore these collections and become
                acquainted with the activities and vision of GOD’S FAMILY
                MINISTRY.
              </p>
            </div>
          </div>
        </section>

        {/* ONLINE PRAYER TOWER CONTACT */}
        <section className="gfi-gallery-prayer-contact gfi-gallery-section">
          <div className="gfi-gallery-container">
            <SectionHeading
              eyebrow="WE ARE HERE TO PRAY WITH YOU"
              title="Online Prayer Tower – Contact Numbers"
              description="For prayer support, prayer requests and ministry enquiries, connect with GOD’S FAMILY INDIA through the following WhatsApp numbers."
            />

            <div className="gfi-gallery-contact-intro">
              <div className="gfi-gallery-contact-icon">
                <MessageCircle size={30} />
              </div>
              <div>
                <h3>Connect With Our Prayer Ministry</h3>
                <p>
                  You are welcome to contact us and share your prayer
                  requests. We will be glad to receive your request and pray
                  with you.
                </p>
              </div>
            </div>

            <div className="gfi-gallery-phone-grid">
              {prayerNumbers.map((number, index) => (
                <a
                  href={`https://wa.me/${number.replace("+", "")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="gfi-gallery-phone-card"
                  key={number}
                  aria-label={`Contact Online Prayer Tower on WhatsApp at ${number}`}
                >
                  <span className="gfi-gallery-phone-index">
                    0{index + 1}
                  </span>
                  <MessageCircle size={22} />
                  <strong>{number}</strong>
                  <span className="gfi-gallery-whatsapp-label">
                    <Phone size={14} />
                    WhatsApp Contact
                  </span>
                </a>
              ))}
            </div>

            <div className="gfi-gallery-mobile-contact">
              <Phone size={21} />
              <div>
                <h3>Online Prayer Tower Mobile Numbers</h3>
                <p>
                  The above four numbers are also available as mobile contact
                  numbers for reaching our prayer ministry.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CLOSING */}
        <section className="gfi-gallery-closing">
          <div className="gfi-gallery-container">
            <Sparkles size={28} />
            <h2>Every Photograph Tells a Story. Every Video Captures a Moment.</h2>
            <p>
              May these glimpses of our ministry journey remind us of God's
              goodness, inspire faith and bring glory, honour and praise to
              Almighty God.
            </p>

            <Link to="/gallery/photo-gallery">
              Explore Our Gallery <ArrowRight size={17} />
            </Link>
          </div>
        </section>
      </main>
    </>
  );
}

export default Gallery;
