
import { Link } from "react-router-dom";
import {
  Images,
  Camera,
  Heart,
  ArrowRight,
  MessageCircle,
  Phone,
  Sparkles,
  BookOpen,
} from "lucide-react";

import "../../styles/pages/PhotoGallery.css";
import PhotoAlbums from "./PhotoAlbums";
// import SEO from "../../components/common/SEO";

const photoCategories = [
  {
    title: "Prayer Tower Ministry",
    description:
      "Photographs of prayer gatherings, individual and family prayer programmes, prayer support activities and special intercessory meetings.",
  },
  {
    title: "Online and Fasting Prayer Meetings",
    description:
      "Memorable moments from online prayer meetings, fasting prayer programmes and special family prayer gatherings.",
  },
  {
    title: "Evangelism and Village Outreach",
    description:
      "Photographs of Gospel-sharing activities, village visits, public evangelism, Gospel literature distribution and outreach programmes.",
  },
  {
    title: "Follow-Up and Fellowship Ministry",
    description:
      "Photographs of house visits, cottage prayer meetings, believers' fellowship, Bible study and personal encouragement programmes.",
  },
  {
    title: "Soul Winning and Baptism Programmes",
    description:
      "Photographs of baptism services, new believers' fellowship and special occasions celebrating the faith journey of believers.",
  },
  {
    title: "Discipleship and Bible Study",
    description:
      "Photographs of Bible teaching, spiritual training, discipleship gatherings and Christian learning programmes.",
  },
  {
    title: "Church Planting and Building Churches",
    description:
      "Photographs of prayer fellowships, church activities, church-building initiatives and local congregation gatherings.",
  },
  {
    title: "Sunday School and Children's Programmes",
    description:
      "Photographs of children's Bible classes, Sunday School activities, special celebrations, competitions and other educational programmes.",
  },
  {
    title: "Love and Compassion Ministry",
    description:
      "Photographs of charitable outreach, distribution of essential items, visits to needy families and activities supporting vulnerable individuals.",
  },
  {
    title: "Meetings, Celebrations and Special Programmes",
    description:
      "Photographs of worship meetings, conferences, Christmas celebrations, New Year programmes, anniversaries and other special occasions.",
  },
  {
  title: "Christmas Program",
  description:
    "Photographs of Christmas celebrations, worship services, special gatherings, cultural programmes and joyful moments shared with the GOD’S FAMILY community.",
},
];

const prayerNumbers = [
  "+918754054789",
  "+919677486631",
  "+918124013328",
  "+918754685724",
];

function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="photo-section-heading">
      <span>{eyebrow}</span>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
      <div className="photo-heading-line" />
    </div>
  );
}

function PhotoGallery() {
  return (
    <>
      {/* <SEO
        title="Photo Gallery | GOD'S FAMILY INDIA"
        description="Explore photographs of prayer meetings, Gospel outreach, ministry activities, fellowship and special programmes of GOD'S FAMILY INDIA."
        path="/gallery/photo-gallery"
      /> */}

      <main className="photo-gallery-page">
        {/* HERO */}
        <section className="photo-gallery-hero">
          <div className="photo-gallery-hero-pattern" />

          <div className="photo-gallery-container photo-gallery-hero-content">
            <div className="photo-gallery-hero-icon">
              <Images size={27} />
            </div>

            <span className="photo-gallery-hero-eyebrow">
              GOD'S FAMILY INDIA
            </span>

            <h1>PHOTO GALLERY</h1>

            <h2>
              Beautiful Memories of God's Grace and Ministry Activities
            </h2>

            <div className="photo-gallery-hero-line" />

            <p>
              “This is the day which the LORD hath made; we will rejoice and
              be glad in it.” – Psalm 118:24 (KJV)
            </p>

            <div className="photo-gallery-breadcrumb">
              <Link to="/">Home</Link>
              <span>/</span>
              <Link to="/gallery">Gallery</Link>
              <span>/</span>
              <span>Photo Gallery</span>
            </div>
          </div>
        </section>

        {/* INTRODUCTION */}
        <section className="photo-gallery-intro photo-gallery-section">
          <div className="photo-gallery-container">
            <div className="photo-gallery-intro-layout">
              <div className="photo-gallery-intro-mark">
                <Camera size={44} />
                <span>Moments of Faith</span>
                <div />
                <Heart size={25} />
                <small>Love, Fellowship and Service</small>
              </div>

              <div className="photo-gallery-intro-content">
                <SectionHeading
                  eyebrow="CAPTURING MOMENTS OF FAITH, LOVE AND SERVICE"
                  title="Welcome to the Photo Gallery"
                />

                <p>
                  Welcome to the Photo Gallery of GOD’S FAMILY!
                </p>

                <p>
                  Photographs preserve special moments and remind us of the
                  wonderful opportunities God gives us to worship, pray, serve,
                  share His Word and demonstrate His love to others.
                </p>

                <p>
                  Our Photo Gallery presents memorable occasions from our
                  ministry activities, including prayer meetings, worship
                  services, village evangelism, Gospel distribution, family
                  gatherings, charitable activities, children's programmes,
                  baptisms, fellowship meetings and special celebrations.
                </p>

                <p>
                  Each photograph represents a moment of service, fellowship,
                  dedication and gratitude to God.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* EXISTING PHOTO ALBUMS */}
        <section className="photo-albums photo-gallery-section">
          <div className="photo-gallery-container">
            <SectionHeading
              eyebrow="EXPLORE OUR PHOTOGRAPHS"
              title="Memories from Our Ministry"
              description="Explore photographs capturing different moments and activities from the journey of GOD’S FAMILY MINISTRY."
            />

            <PhotoAlbums />
          </div>
        </section>

        {/* PHOTO GALLERY CATEGORIES */}
        <section className="photo-categories photo-gallery-section">
          <div className="photo-gallery-container">
            <SectionHeading
              eyebrow="OUR MINISTRY COLLECTIONS"
              title="Photo Gallery Categories"
              description="Explore photographs from the following ministry activities and programmes."
            />

            <div className="photo-category-grid">
              {photoCategories.map((category, index) => (
                <article
                  className="photo-category-card"
                  key={category.title}
                >
                  <div className="photo-category-top">
                    <div className="photo-category-icon">
                      <Images size={23} />
                    </div>

                    <span className="photo-category-number">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <h3>{category.title}</h3>

                  <p>{category.description}</p>

                  <div className="photo-category-bottom">
                    <span>GOD'S FAMILY INDIA</span>
                    <Heart size={16} />
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ONLINE PRAYER TOWER CONTACT */}
        <section className="photo-prayer-contact photo-gallery-section">
          <div className="photo-gallery-container">
            <SectionHeading
              eyebrow="ONLINE PRAYER TOWER INDIA"
              title="Connect With Our Prayer Ministry"
              description="For prayer support and prayer requests, contact GOD’S FAMILY through the following WhatsApp and mobile numbers."
            />

            <div className="photo-prayer-contact-intro">
              <div className="photo-prayer-contact-icon">
                <MessageCircle size={29} />
              </div>

              <div>
                <h3>We Are Here to Pray With You</h3>
                <p>
                  You are welcome to share your prayer requests and connect
                  with our ministry. Click any number below to contact us
                  through WhatsApp.
                </p>
              </div>
            </div>

            <div className="photo-prayer-number-grid">
              {prayerNumbers.map((number, index) => (
                <a
                  key={number}
                  href={`https://wa.me/${number.replace("+", "")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="photo-prayer-number-card"
                  aria-label={`WhatsApp Online Prayer Tower at ${number}`}
                >
                  <span className="photo-prayer-number-index">
                    0{index + 1}
                  </span>

                  <MessageCircle size={24} />

                  <strong>{number}</strong>

                  <span className="photo-prayer-whatsapp">
                    <Phone size={14} />
                    WhatsApp Number
                  </span>
                </a>
              ))}
            </div>

            <div className="photo-prayer-phone-note">
              <Phone size={22} />
              <div>
                <h3>Online Prayer Tower Phone Numbers</h3>
                <p>
                  The four numbers listed above are also available as mobile
                  contact numbers for reaching our Online Prayer Tower.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CLOSING */}
        <section className="photo-gallery-closing">
          <div className="photo-gallery-container">
            <Sparkles size={28} />

            <h2>
              Beautiful Memories of God's Grace and Ministry Activities
            </h2>

            <p>
              May every photograph remind us of God's goodness, encourage us
              to serve Him faithfully and inspire us to share His love with
              others.
            </p>

            <Link to="/gallery">
              Back to Main Gallery <ArrowRight size={17} />
            </Link>
          </div>
        </section>
      </main>
    </>
  );
}

export default PhotoGallery;
