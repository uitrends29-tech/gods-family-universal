import { Link } from "react-router-dom";
import {
  Images,
  Video,
  Eye,
  ShieldCheck,
  ArrowRight,
  Heart,
  Camera,
  BookOpen,
  Sparkles,
  ImagePlus,
} from "lucide-react";

import "../../styles/pages/Gallery.css";
// import SEO from "../../components/common/SEO";

const galleryCategories = [
  "Evangelism and Village Outreach",
  "Gospel Literature Distribution",
  "Prayer Tower Ministry",
  "Online Prayer Meetings",
  "Fasting Prayer Meetings",
  "Healing and Deliverance Prayer Programs",
  "Baby Blessing and Gift of Child Prayer Meetings",
  "Follow-Up Ministry",
  "House Visits and Cottage Prayer Meetings",
  "Bible Study Groups",
  "Soul-Winning Programs",
  "Baptism Programs",
  "Discipleship Programs",
  "Church Planting Activities",
  "Sunday School Programs",
  "Love and Compassion Ministry",
  "Children Ministry",
  "Seminars and Spiritual Camps",
  "Christian Fellowship Meetings",
  "Special Worship and Thanksgiving Programs",
];

const missionPoints = [
  "Share photographs and videos of ministry activities and programs.",
  "Present memorable moments from prayer meetings and worship gatherings.",
  "Share experiences from Gospel outreach and evangelistic programs.",
  "Highlight activities related to love and compassion ministry.",
  "Present photographs of seminars, camps, conventions, and Christian gatherings.",
  "Share suitable photographs and videos of children's ministry activities.",
  "Encourage prayer partners and supporters through ministry updates.",
  "Preserve important memories of ministry events.",
  "Share testimonies and spiritual experiences with appropriate permission.",
  "Encourage more people to participate in Gospel proclamation and Christian service.",
];

const verses = [
  {
    reference: "Matthew 5:16",
    text: "Let your light so shine before men, that they may see your good works, and glorify your Father which is in heaven.",
  },
  {
    reference: "Psalm 105:1",
    text: "O give thanks unto the LORD; call upon his name: make known his deeds among the people.",
  },
  {
    reference: "Psalm 107:2",
    text: "Let the redeemed of the LORD say so, whom he hath redeemed from the hand of the enemy;",
  },
  {
    reference: "Mark 16:15",
    text: "And he said unto them, Go ye into all the world, and preach the gospel to every creature.",
  },
  {
    reference: "1 Chronicles 16:24",
    text: "Declare his glory among the heathen; his marvellous works among all nations.",
  },
  {
    reference: "Psalm 145:4",
    text: "One generation shall praise thy works to another, and shall declare thy mighty acts.",
  },
  {
    reference: "Psalm 66:16",
    text: "Come and hear, all ye that fear God, and I will declare what he hath done for my soul.",
  },
  {
    reference: "1 Peter 2:9",
    text: "But ye are a chosen generation, a royal priesthood, an holy nation, a peculiar people; that ye should shew forth the praises of him who hath called you out of darkness into his marvellous light:",
  },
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
      {/* <SEO
        title="Ministry Photo and Video Gallery | GOD'S FAMILY INDIA"
        description="Explore photographs and videos from GOD'S FAMILY INDIA, including Gospel outreach, ministry activities, prayer gatherings and compassion work."
        path="/gallery"
      /> */}

      <main className="gfi-gallery-page">
        {/* HERO */}
        <section className="gfi-gallery-hero">
          <div className="gfi-gallery-hero-pattern" />

          <div className="gfi-gallery-container gfi-gallery-hero-content">
            <div className="gfi-gallery-hero-icon">
              <Images size={25} />
            </div>

            <span className="gfi-gallery-hero-eyebrow">
              GOD'S FAMILY INDIA
            </span>

            <h1>Our Ministry Gallery</h1>

            <div className="gfi-gallery-hero-line" />

            <p>
              Photo Gallery and Video Gallery – A Collection of Ministry
              Activities, Events, Programs, and Testimonies
            </p>

            <div className="gfi-gallery-breadcrumb">
              <Link to="/">Home</Link>
              <span>/</span>
              <span>Gallery</span>
            </div>
          </div>
        </section>

        {/* INTRODUCTION */}
        <section className="gfi-gallery-intro gfi-gallery-section">
          <div className="gfi-gallery-container">
            <div className="gfi-gallery-intro-layout">
              <div className="gfi-gallery-intro-mark">
                <Camera size={42} />
                <span>Memories of Ministry</span>
                <div />
                <Heart size={22} />
              </div>

              <div className="gfi-gallery-intro-content">
                <SectionHeading
                  eyebrow="OUR GALLERY"
                  title="Welcome to the Gallery"
                />

                <p>
                  Welcome to the Gallery of GOD'S FAMILY INDIA – ONLINE PRAYER
                  TOWER INDIA.
                </p>

                <p>
                  The Gallery is a special section of our website dedicated to
                  presenting photographs and videos related to ministry
                  activities, prayer meetings, Gospel outreach, Christian
                  fellowship, seminars, camps, children's programs, and various
                  other ministry events.
                </p>

                <p>
                  Through photographs and videos, we desire to share meaningful
                  moments, ministry experiences, spiritual gatherings, and
                  activities that reflect our commitment to serving Almighty
                  God and His people.
                </p>

                <p>
                  Our Gallery will help visitors, prayer partners, members,
                  supporters, and well-wishers learn more about the ministry's
                  activities and understand its vision, mission, and commitment
                  to Gospel proclamation and Christian service.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* GALLERY OPTIONS */}
        <section className="gfi-gallery-options gfi-gallery-section">
          <div className="gfi-gallery-container">
            <SectionHeading
              eyebrow="EXPLORE OUR GALLERY"
              title="Photo Gallery & Video Gallery"
              description="Discover photographs and videos that capture our ministry activities, programs and fellowship."
            />

            <div className="gfi-gallery-option-grid">
              <Link
                to="/gallery/photo-gallery"
                className="gfi-gallery-option-card gfi-gallery-photo-card"
              >
                <div className="gfi-gallery-option-top">
                  <div className="gfi-gallery-option-icon">
                    <Images size={30} />
                  </div>
                  <span className="gfi-gallery-option-index">01</span>
                </div>

                <h3>Photo Gallery</h3>

                <p>
                  Photographs of Ministry Activities, Prayer Meetings, Gospel
                  Outreach, Christian Programs, and Special Events
                </p>

                <span className="gfi-gallery-option-link">
                  Explore Photos <ArrowRight size={17} />
                </span>
              </Link>

              <Link
                to="/gallery/video-gallery"
                className="gfi-gallery-option-card gfi-gallery-video-card"
              >
                <div className="gfi-gallery-option-top">
                  <div className="gfi-gallery-option-icon">
                    <Video size={30} />
                  </div>
                  <span className="gfi-gallery-option-index">02</span>
                </div>

                <h3>Video Gallery</h3>

                <p>
                  Videos of Gospel Outreach, Prayer Meetings, Bible Teaching,
                  Christian Programs, and Ministry Activities
                </p>

                <span className="gfi-gallery-option-link">
                  Explore Videos <ArrowRight size={17} />
                </span>
              </Link>
            </div>
          </div>
        </section>

        {/* VISION */}
        <section className="gfi-gallery-vision gfi-gallery-section">
          <div className="gfi-gallery-container">
            <SectionHeading
              eyebrow="OUR PURPOSE"
              title="Our Vision"
            />

            <div className="gfi-gallery-feature-card">
              <div className="gfi-gallery-feature-icon">
                <Eye size={34} />
              </div>

              <div>
                <p>
                  Our vision is to create a meaningful visual record of
                  ministry activities and special occasions so that people can
                  witness, remember, and appreciate the work being carried out
                  for the glory of Almighty God.
                </p>

                <p>
                  We desire that every photograph and video displayed in this
                  Gallery should encourage faith, inspire Christian service,
                  strengthen fellowship, and glorify the name of our Lord Jesus
                  Christ.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* MISSION */}
        <section className="gfi-gallery-mission gfi-gallery-section">
          <div className="gfi-gallery-container">
            <SectionHeading
              eyebrow="WHAT WE SEEK TO DO"
              title="Our Mission"
              description="Through our Photo Gallery and Video Gallery, we seek to:"
            />

            <div className="gfi-gallery-mission-grid">
              {missionPoints.map((point, index) => (
                <div className="gfi-gallery-mission-item" key={point}>
                  <span className="gfi-gallery-item-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <p>{point}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CATEGORIES */}
        <section className="gfi-gallery-categories gfi-gallery-section">
          <div className="gfi-gallery-container">
            <SectionHeading
              eyebrow="MINISTRY ACTIVITIES"
              title="Categories of Our Gallery"
              description="Our Gallery may include photographs and videos from the following ministry activities:"
            />

            <div className="gfi-gallery-category-grid">
              {galleryCategories.map((category, index) => (
                <div className="gfi-gallery-category-item" key={category}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <p>{category}</p>
                </div>
              ))}
            </div>

            <div className="gfi-gallery-genuine-note">
              <ShieldCheck size={21} />
              <p>
                Only genuine photographs and videos of activities actually
                conducted should be published.
              </p>
            </div>
          </div>
        </section>

        {/* COMMITMENT */}
        <section className="gfi-gallery-commitment gfi-gallery-section">
          <div className="gfi-gallery-container">
            <SectionHeading
              eyebrow="OUR RESPONSIBILITY"
              title="Our Commitment"
            />

            <div className="gfi-gallery-commitment-card">
              <div className="gfi-gallery-commitment-icon">
                <ShieldCheck size={35} />
              </div>

              <div className="gfi-gallery-commitment-content">
                <p>
                  We desire to maintain our Gallery with honesty, dignity,
                  respect, and responsibility.
                </p>

                <p>
                  Every photograph and video should represent the ministry
                  accurately and respectfully. We will seek appropriate
                  permission before publishing identifiable photographs,
                  videos, personal testimonies, or other materials involving
                  individuals, particularly children and vulnerable people.
                </p>

                <p>
                  We do not intend to use photographs or videos in a way that
                  humiliates, exploits, misrepresents, or violates the privacy
                  and dignity of any person.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* BIBLICAL FOUNDATION */}
        <section className="gfi-gallery-verses gfi-gallery-section">
          <div className="gfi-gallery-container">
            <SectionHeading
              eyebrow="GOD'S WORD"
              title="Biblical Foundation – KJV"
              description="Scriptures that inspire us to share God's goodness and proclaim His mighty works."
            />

            <div className="gfi-gallery-verses-grid">
              {verses.map((verse, index) => (
                <article className="gfi-gallery-verse-card" key={verse.reference}>
                  <div className="gfi-gallery-verse-top">
                    <BookOpen size={20} />
                    <span>
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <h3>{verse.reference}</h3>
                  <p>“{verse.text}”</p>
                  <span className="gfi-gallery-verse-version">
                    KING JAMES VERSION
                  </span>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* CLOSING */}
        <section className="gfi-gallery-closing">
          <div className="gfi-gallery-container">
            <Sparkles size={27} />
            <h2>Sharing Ministry Moments, Glorifying God</h2>
            <p>
              May every ministry activity and every testimony shared through
              this Gallery bring glory to Almighty God.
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