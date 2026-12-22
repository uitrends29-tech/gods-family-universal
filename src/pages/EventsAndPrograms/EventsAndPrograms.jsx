import React from "react";
import {
  CalendarDays,
  Church,
  HeartHandshake,
  BookOpen,
  Users,
  HandHeart,
  Cross,
  Globe2,
  Music,
  MessageCircle,
  Sparkles,
  ArrowRight,
  Clock,
  PhoneCall,
} from "lucide-react";

import "../../styles/pages/events-and-programs/events-and-programs-page.css";
import SEO from "../../components/common/SEO";

const whatsappNumbers = [
  {
    label: "Prayer Support 01",
    number: "918754054789",
    display: "+91 8754054789",
  },
  {
    label: "Prayer Support 02",
    number: "919677486631",
    display: "+91 9677486631",
  },
  {
    label: "Prayer Support 03",
    number: "918124013328",
    display: "+91 8124013328",
  },
  {
    label: "Prayer Support 04",
    number: "918754685724",
    display: "+91 8754685724",
  },
];

const missionPoints = [
  "Encourage individuals and families to develop a regular prayer life.",
  "Conduct prayer meetings for personal, family and community needs.",
  "Organise fasting prayer programmes for spiritual growth and intercession.",
  "Encourage believers to worship God with sincere hearts.",
  "Conduct Bible studies and biblical teaching programmes.",
  "Strengthen Christian families through family prayer and fellowship.",
  "Encourage people facing difficulties through prayer and spiritual guidance.",
  "Provide opportunities to share testimonies of God’s goodness.",
  "Encourage new believers to grow in faith and Christian fellowship.",
  "Promote unity, love, peace and mutual encouragement among believers.",
  "Conduct special programmes on important Christian occasions.",
  "Use online platforms to connect believers who cannot attend meetings in person.",
];

const programmeTypes = [
  {
    number: "01",
    title: "Prayer Meetings",
    description:
      "Gathering together to pray for personal, family and community needs.",
    icon: HandHeart,
  },
  {
    number: "02",
    title: "Fasting Programmes",
    description:
      "Coming together in fasting prayer, spiritual growth and intercession.",
    icon: Sparkles,
  },
  {
    number: "03",
    title: "Bible Studies",
    description: "Learning and growing in the knowledge of God's Word.",
    icon: BookOpen,
  },
  {
    number: "04",
    title: "Worship Gatherings",
    description: "Worshipping and glorifying God with sincere hearts.",
    icon: Music,
  },
  {
    number: "05",
    title: "Family Prayer",
    description:
      "Encouraging families to grow together through prayer and fellowship.",
    icon: Users,
  },
  {
    number: "06",
    title: "Special Spiritual Events",
    description:
      "Coming together for meaningful programmes on important Christian occasions.",
    icon: CalendarDays,
  },
];

function EventsAndPrograms() {
  return (
    <>
      <SEO
        title="Events and Programs"
        description="Explore events, Christian gatherings, prayer meetings, worship programs and ministry activities organised by GOD'S FAMILY INDIA."
        path="/events"
      />
      <main className="events-page">
        {/* HERO */}
        <section className="events-hero">
          <div className="events-hero-pattern" />

          <div className="events-container events-hero-inner">
            <div className="events-hero-content">
              <span className="events-hero-kicker">
                <span className="events-kicker-line" />
                GOD’S FAMILY – THE UNIVERSAL FAMILY
              </span>

              <h1>
                EVENTS AND
                <span> PROGRAMMES</span>
              </h1>

              <p className="events-hero-subtitle">
                Gathering Together in Faith, Growing Together in Christ and
                Glorifying God
              </p>

              <div className="events-hero-verse">
                <span className="events-quote-mark">“</span>
                <p>
                  For where two or three are gathered together in my name, there
                  am I in the midst of them.
                </p>
                <strong>MATTHEW 18:20 (KJV)</strong>
              </div>

              <a href="#events-introduction" className="events-hero-button">
                Explore Our Programmes
                <ArrowRight size={18} />
              </a>
            </div>

            <div className="events-hero-visual">
              <div className="events-visual-orbit events-orbit-one" />
              <div className="events-visual-orbit events-orbit-two" />

              <div className="events-visual-main">
                <div className="events-visual-icon">
                  <Church size={58} strokeWidth={1.25} />
                </div>
                <span>GATHER TOGETHER</span>
                <strong>IN HIS NAME</strong>
                <div className="events-visual-divider" />
                <p>One Faith. One Family. One Lord.</p>
              </div>

              <div className="events-floating-card events-floating-top">
                <CalendarDays size={20} />
                <span>Prayer & Fellowship</span>
              </div>

              <div className="events-floating-card events-floating-bottom">
                <HeartHandshake size={20} />
                <span>Growing Together</span>
              </div>
            </div>
          </div>

          <div className="events-hero-bottom">
            <span>FAITH</span>
            <i />
            <span>FELLOWSHIP</span>
            <i />
            <span>WORSHIP</span>
            <i />
            <span>THE WORD OF GOD</span>
          </div>
        </section>

        {/* INTRODUCTION */}
        <section
          className="events-introduction events-section-space"
          id="events-introduction"
        >
          <div className="events-container events-intro-layout">
            <div className="events-intro-side">
              <div className="events-intro-icon">
                <Users size={48} strokeWidth={1.3} />
              </div>
              <span className="events-intro-side-label">UNITED IN CHRIST</span>
              <div className="events-intro-side-line" />
              <span className="events-intro-side-number">01</span>
            </div>

            <div className="events-intro-content">
              <span className="events-eyebrow">WELCOME TO OUR GATHERINGS</span>
              <h2>
                INTRODUCTION
                <span className="events-heading-accent"> TO OUR MEETINGS</span>
              </h2>

              <p>
                Prayer, worship, fellowship and the study of God’s Word are
                essential parts of a meaningful Christian life. When believers
                gather together in the name of Jesus Christ, they encourage one
                another, strengthen their faith, share their burdens and
                experience the joy of Christian fellowship.
              </p>

              <p>
                The MEETINGS AND PROGRAMMES MINISTRY OF GOD’S FAMILY seeks to
                provide opportunities for individuals, families and believers
                from different communities to come together in prayer, worship,
                biblical learning and spiritual fellowship.
              </p>

              <p>
                Through various prayer meetings, fasting programmes, Bible
                studies, worship gatherings, family prayer meetings and special
                spiritual events, we desire to encourage people to develop a
                closer relationship with God and grow in the knowledge of His
                Word.
              </p>

              <p>
                Our meetings are intended to bring people closer to Jesus
                Christ, strengthen families, encourage believers and share the
                message of God’s everlasting love.
              </p>

              <div className="events-intro-highlight">
                <HeartHandshake size={25} />
                <p>
                  Our heartfelt desire is to see people united in faith,
                  strengthened through prayer and transformed by the living Word
                  of God.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* VISION */}
        <section className="events-vision-section">
          <div className="events-container events-vision-layout">
            <div className="events-vision-content">
              <span className="events-eyebrow events-eyebrow-light">
                OUR HEART AND PURPOSE
              </span>
              <h2>OUR VISION</h2>
              <div className="events-title-decoration">
                <span />
                <Sparkles size={17} />
                <span />
              </div>

              <p>
                Our vision is to encourage a worldwide family of believers who
                regularly gather together to pray, worship God, study the Holy
                Bible, share testimonies, encourage one another and serve
                humanity in the love of Jesus Christ.
              </p>

              <p>
                We desire to create opportunities for people from different
                places, languages and backgrounds to experience spiritual
                fellowship and grow together as one family in Christ.
              </p>
            </div>

            <div className="events-vision-art">
              <div className="events-vision-circle">
                <Globe2 size={72} strokeWidth={1} />
                <div className="events-vision-circle-inner">
                  <HeartHandshake size={39} />
                </div>
              </div>
              <div className="events-vision-caption">
                <span>ONE WORLDWIDE FAMILY</span>
                <strong>UNITED IN CHRIST</strong>
              </div>
            </div>
          </div>
        </section>

        {/* PROGRAMME TYPES */}
        <section className="events-programmes-section events-section-space">
          <div className="events-container">
            <div className="events-section-heading">
              <span className="events-eyebrow">GATHERING IN HIS NAME</span>
              <h2>
                MEETINGS AND
                <span> PROGRAMMES</span>
              </h2>
              <p>
                Opportunities for prayer, worship, biblical learning and
                spiritual fellowship.
              </p>
              <div className="events-heading-decoration">
                <span />
                <CalendarDays size={19} />
                <span />
              </div>
            </div>

            <div className="events-programme-grid">
              {programmeTypes.map((programme) => {
                const Icon = programme.icon;

                return (
                  <article
                    className="events-programme-card"
                    key={programme.number}
                  >
                    <div className="events-programme-card-top">
                      <span className="events-programme-number">
                        {programme.number}
                      </span>
                      <div className="events-programme-icon">
                        <Icon size={27} strokeWidth={1.5} />
                      </div>
                    </div>

                    <h3>{programme.title}</h3>
                    <p>{programme.description}</p>
                    <div className="events-programme-card-line" />
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* MISSION */}
        <section className="events-mission-section events-section-space">
          <div className="events-container">
            <div className="events-mission-heading">
              <div>
                <span className="events-eyebrow">WHAT WE SEEK TO DO</span>
                <h2>OUR MISSION</h2>
              </div>
              <div className="events-mission-heading-icon">
                <Cross size={38} strokeWidth={1.2} />
              </div>
            </div>

            <p className="events-mission-intro">
              Through our meetings and programmes, we seek to:
            </p>

            <div className="events-mission-grid">
              {missionPoints.map((point, index) => (
                <div className="events-mission-item" key={index}>
                  <span className="events-mission-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <p>{point}</p>
                  <ArrowRight className="events-mission-arrow" size={17} />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* PRAYER SUPPORT */}
        <section className="events-prayer-section">
          <div className="events-container">
            <div className="events-prayer-layout">
              <div className="events-prayer-content">
                <span className="events-eyebrow events-eyebrow-light">
                  WE ARE HERE TO PRAY FOR YOU
                </span>
                <h2>EMERGENCY PRAYER SUPPORT</h2>
                <p>
                  If you or your family need prayer, you are welcome to contact
                  GOD’S FAMILY through any of the WhatsApp numbers below.
                </p>
                <div className="events-prayer-note">
                  <MessageCircle size={21} />
                  <span>Connect with us through WhatsApp prayer support.</span>
                </div>
              </div>

              <div className="events-prayer-contacts">
                {whatsappNumbers.map((contact) => (
                  <a
                    href={`https://wa.me/${contact.number}`}
                    target="_blank"
                    rel="noreferrer"
                    className="events-prayer-contact"
                    key={contact.number}
                  >
                    <span className="events-contact-icon">
                      <PhoneCall size={19} />
                    </span>
                    <span className="events-contact-details">
                      <small>{contact.label}</small>
                      <strong>{contact.display}</strong>
                    </span>
                    <ArrowRight size={19} className="events-contact-arrow" />
                  </a>
                ))}
              </div>
            </div>

            <div className="events-prayer-footer">
              <span>GOD’S FAMILY – THE UNIVERSAL FAMILY</span>
              <span>UNITED IN PRAYER • GROWING IN CHRIST</span>
            </div>
          </div>
        </section>

        {/* CLOSING */}
        <section className="events-closing-section">
          <div className="events-container events-closing-inner">
            <div className="events-closing-icon">
              <HeartHandshake size={39} strokeWidth={1.3} />
            </div>

            <span className="events-eyebrow">GATHER TOGETHER IN FAITH</span>
            <h2>
              GROWING TOGETHER
              <span> IN CHRIST</span>
            </h2>
            <p>
              May our gatherings strengthen faith, encourage families and bring
              glory to Almighty God.
            </p>

            <div className="events-closing-verse">
              “For where two or three are gathered together in my name, there am
              I in the midst of them.”
              <strong>MATTHEW 18:20 (KJV)</strong>
            </div>

            <div className="events-closing-signature">
              <span>GOD’S FAMILY</span>
              <i />
              <span>THE UNIVERSAL FAMILY</span>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}

export default EventsAndPrograms;
