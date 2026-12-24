import {
  Heart,
  HeartHandshake,
  Globe,
  BookOpen,
  Cross,
  Phone,
  MessageCircle,
  Play,
  Sparkles,
  ArrowRight,
} from "lucide-react";
import "../../styles/pages/mission-statement.css";
import VideoContainer from "../../components/common/VideoContainer";
import requestedVideos from "../../data/youtubeVideos/requestedVideos";

const phoneNumbers = [
  "+918754054789",
  "+919677486631",
  "+918124013328",
  "+918754685724",
];

const scriptures = [
  {
    reference: "1 John 4:8",
    text: "But anyone who does not love does not know GOD, for GOD is love.",
  },
  {
    reference: "1 John 4:16",
    text: "And we have known and believed the love that God has for us. God is love, and he who abides in love abides in God, and God in him.",
  },
  {
    reference: "1 John 4:7",
    text: "Beloved, let us love one another, for love is of God; and everyone who loves is born of God and knows God.",
  },
  {
    reference: "John 15:12",
    text: "This is My commandment, that you love one another as I have loved you.",
  },
  {
    reference: "John 13:34",
    text: "A new commandment I give to you, that you love one another; as I have loved you, that you also love one another.",
  },
  {
    reference: "1 John 4:21",
    text: "And this commandment we have from Him: that he who loves God must love his brother also.",
  },
  {
    reference: "1 John 3:23",
    text: "And this is His commandment: that we should believe on the name of His Son Jesus Christ and love one another, as He gave us commandment.",
  },
  {
    reference: "Psalm 86:15",
    text: "But You, O Lord, are a God full of compassion, and gracious, Longsuffering and abundant in mercy and truth.",
  },
  {
    reference: "Romans 12:10",
    text: "Be kindly affectionate to one another with brotherly love, in honor giving preference to one another.",
  },
  {
    reference: "1 Peter 4:8",
    text: "And above all things have fervent love for one another, for “love will cover a multitude of sins.”",
  },
  {
    reference: "1 Peter 3:8",
    text: "Finally, all of you be of one mind, having compassion for one another; love as brothers, be tender-hearted, be courteous.",
  },
];

function PrayerContactPanel({ type, title, description }) {
  const isWhatsApp = type === "whatsapp";
  const Icon = isWhatsApp ? MessageCircle : Phone;

  return (
    <div className={`ms-contact-panel ${isWhatsApp ? "whatsapp" : "phone"}`}>
      <div className="ms-contact-icon">
        <Icon size={25} />
      </div>

      <div className="ms-contact-content">
        <span className="ms-contact-label">
          {isWhatsApp ? "WHATSAPP PRAYER SUPPORT" : "CALL FOR PRAYER SUPPORT"}
        </span>
        <h3>{title}</h3>
        <p>{description}</p>

        <div className="ms-contact-numbers">
          {phoneNumbers.map((number) => (
            <a
              key={number}
              href={
                isWhatsApp
                  ? `https://wa.me/${number.replace("+", "")}`
                  : `tel:${number}`
              }
              target={isWhatsApp ? "_blank" : undefined}
              rel={isWhatsApp ? "noreferrer" : undefined}
            >
              {number}
              <ArrowRight size={15} />
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}

function MissionStatement() {
  return (
    <main className="mission-statement-page">
      {/* PAGE HERO */}
      <section className="ms-hero">
        <div className="ms-hero-overlay" />
        <div className="ms-hero-content">
          <span className="ms-eyebrow">
            ABOUT US <span />
            OUR DIVINE CALLING
          </span>
          <h1>Our Mission Statement</h1>
          <p>
            A worldwide expression of GOD’S LOVE, CARE AND COMPASSION to each
            and every individual PERSON and FAMILY of the WORLD.
          </p>
          <div className="ms-hero-reference">
            <BookOpen size={17} />
            Matthew 9:36
          </div>
        </div>
      </section>

      {/* MAIN MISSION STATEMENT */}
      <section className="ms-main-section">
        <div className="ms-section-kicker">
          <HeartHandshake size={18} />
          THE HEART OF OUR MINISTRY
        </div>

        <div className="ms-main-heading">
          <h2>
            A Worldwide Expression of
            <span> GOD’S LOVE, CARE AND COMPASSION</span>
          </h2>
          <div className="ms-heading-line" />
        </div>

        <div className="ms-compassion-layout">
          <div className="ms-compassion-quote">
            <span className="ms-quote-mark">“</span>
            <p>
              But when He (Jesus) saw the multitudes, He (Jesus) was moved with
              compassion for them, because they were weary and scattered, like
              sheep having no shepherd.
            </p>
            <span className="ms-quote-reference">MATTHEW 9:36</span>
            <div className="ms-quote-decoration">
              <Heart size={38} />
            </div>
          </div>

          <div className="ms-compassion-text">
            <span className="ms-small-label">OUR MISSION STATEMENT</span>
            <h3>
              Love one another. Pray for one another. Care for one another.
            </h3>
            <p>
              Our mission is to express GOD’S LOVE, CARE AND COMPASSION to each
              and every individual person and family of the world. We believe
              that love, prayer and care should reach every person, without
              discrimination or distinction.
            </p>
            <p>
              Guided by the compassion of our Lord Jesus Christ, we desire to
              stand with people and families throughout the world and share
              God's love with everyone.
            </p>
          </div>
        </div>
      </section>

      {/* UNIVERSAL FAMILY */}
      <section className="ms-universal-section">
        <div className="ms-universal-intro">
          <div className="ms-universal-icon">
            <Globe size={32} />
          </div>
          <span className="ms-small-label">
            ONE WORLD • ONE UNIVERSAL FAMILY
          </span>
          <h2>The World Is a Universal Family</h2>
          <p>
            The Almighty GOD is the Creator, Master, Father, Savior, Redeemer,
            Giver of Life, and Ruler of the whole UNIVERSE — the one who
            controls all the creations.
          </p>
        </div>

        <div className="ms-universal-content">
          <div className="ms-universal-statement">
            <span className="ms-universal-number">01</span>
            <div>
              <h3>GOD IS THE LORD OF ALL CREATION</h3>
              <p>
                HE is the Alfa and Omega and the Beginning and the End of all
                the creation and HE is the LORD of all. And HE is the Head of
                the Universal FAMILY.
              </p>
            </div>
          </div>

          <div className="ms-universal-statement">
            <span className="ms-universal-number">02</span>
            <div>
              <h3>ALL MANKIND ARE HIS CREATION AND HIS CHILDREN</h3>
              <p>
                All are equal before HIM and there is no any different in Caste,
                Creed, Colour and Religion in HIS sight, for GOD created all
                human being in HIS own image and likeness.
              </p>
            </div>
          </div>

          <div className="ms-universal-statement">
            <span className="ms-universal-number">03</span>
            <div>
              <h3>GOD LOVES EVERY INDIVIDUAL PERSON AND FAMILY</h3>
              <p>
                Therefore, love one another, pray for one another and care for
                one another is our mission statement.
              </p>
            </div>
          </div>
        </div>

        <div className="ms-universal-highlight">
          <HeartHandshake size={30} />
          <p>
            “Love one another, pray for one another and care for one another.”
          </p>
        </div>
      </section>

      {/* BIBLICAL FOUNDATION */}
      <section className="ms-scripture-section">
        <div className="ms-scripture-heading">
          <span className="ms-section-kicker">
            <BookOpen size={18} />
            OUR BIBLICAL FOUNDATION
          </span>
          <h2>God’s Word Teaches Us to Love One Another</h2>
          <p>
            Our mission is founded upon the Holy Bible. These scriptures remind
            us of God's love and our responsibility to love, care for and show
            compassion to one another.
          </p>
        </div>

        <div className="ms-scripture-grid">
          {scriptures.map((verse, index) => (
            <article className="ms-scripture-card" key={verse.reference}>
              <span className="ms-scripture-index">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div className="ms-scripture-icon">
                <BookOpen size={20} />
              </div>
              <h3>{verse.reference}</h3>
              <p>{verse.text}</p>
              <div className="ms-scripture-bottom-line" />
            </article>
          ))}
        </div>
      </section>

      {/* PRAYER SUPPORT */}
      <section className="ms-prayer-section">
        <div className="ms-prayer-heading">
          <span className="ms-section-kicker">
            <Heart size={18} />
            WE ARE HERE TO PRAY WITH YOU
          </span>
          <h2>24/7 Hours Online Healing Prayer Support</h2>
          <p>
            Contact GOD’S FAMILY PRAYER TOWER, Vellore, Tamilnadu State of India
            and receive DIVINE HEALING, DELIVERANCE, ANOINTING, PROPHESY,
            MIRACLE, DIVINE COMFORT IN SOUL AND HEAVENLY BLESSINGS!
          </p>
        </div>

        <div className="ms-contact-grid">
          <PrayerContactPanel
            type="phone"
            title="24/7 Hours Online Healing Prayer Number"
            description="Call to these mobile numbers for prayer support."
          />
          <PrayerContactPanel
            type="whatsapp"
            title="24/7 Hours Online Healing Prayer Support"
            description="Connect with us through WhatsApp for prayer support."
          />
        </div>
      </section>

      {/* YOUTUBE CHANNELS */}
      <section className="ms-youtube-section">
        <div className="ms-youtube-icon">
          <Play size={35} />
        </div>

        <div className="ms-youtube-content">
          <span className="ms-small-label">
            STAY CONNECTED WITH OUR MINISTRY
          </span>
          <h2>Kindly Go Through Our YouTube Channels</h2>
          <p>
            Subscribe, like and share our YouTube channels and stay connected
            with the ministry.
          </p>

          <div className="ms-youtube-list">
            {[
              "GOD’S FAMILY INDIA",
              "Pastor P. R. Pani",
              "ONLINE PRAYER TOWER INDIA",
              "BABY BLESSING",
            ].map((channel, index) => (
              <div className="ms-youtube-item" key={channel}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <strong>{channel}</strong>
                <Sparkles size={16} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <VideoContainer
        title="Ministry Videos"
        categories={[requestedVideos.missionStatement]}
        columns={3}
      />
      {/* FOUNDER */}
      <section className="ms-founder-section">
        <div className="ms-founder-symbol">
          <Cross size={34} />
        </div>
        <span className="ms-small-label">
          SERVING GOD BY SERVING HIS PEOPLE
        </span>
        <h2>Pastor P. R. Pani</h2>
        <p>Founder and President</p>
        <h3>GOD’S FAMILY – The universal Family</h3>
        <div className="ms-founder-line" />
        <span className="ms-founder-caption">
          LOVE • CARE • COMPASSION • PRAYER
        </span>
      </section>
    </main>
  );
}

export default MissionStatement;
