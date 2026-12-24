import {
  BookOpen,
  Cross,
  Heart,
  ShieldCheck,
  Flame,
  HandHeart,
  Phone,
  MessageCircle,
  Sparkles,
  Crown,
  ArrowRight,
} from "lucide-react";

import "../../styles/pages/faith-and-belief.css";
import VideoContainer from "../../components/common/VideoContainer";
import requestedVideos from "../../data/youtubeVideos/requestedVideos";

const phoneNumbers = [
  "+918754054789",
  "+919677486631",
  "+918124013328",
  "+918754685724",
];

const beliefs = [
  {
    number: "01",
    title: "WE BELIEVE IN THE HOLY TRINITY",
    icon: ShieldCheck,
    paragraphs: [
      "We believe in one God, eternally existing as the Father, the Son and the Holy Spirit.",
      "We acknowledge the Father as the Creator and Almighty God, Jesus Christ as our Lord and Saviour, and the Holy Spirit as our divine Helper, Teacher and Comforter.",
    ],
  },
  {
    number: "02",
    title: "WE BELIEVE IN JESUS CHRIST",
    icon: Cross,
    paragraphs: [
      "We believe that Jesus Christ is the Son of the Almighty God, who came into this world, took human form, lived among humanity and revealed the love and truth of God.",
      "We believe that He willingly died on the cross for the sins of the world, was buried, rose again on the third day, ascended into heaven and lives forever.",
      "We believe that Jesus Christ is the Lord of lords and King of kings and that salvation and eternal life are received through Him.",
      "We also believe in His promised return and His righteous judgment.",
    ],
  },
  {
    number: "03",
    title: "WE BELIEVE IN THE HOLY SPIRIT",
    icon: Flame,
    paragraphs: [
      "We believe that the Holy Spirit is the Spirit of God who teaches us the truth, guides us in righteousness, strengthens us in our weaknesses and helps us grow in our relationship with God.",
      "We believe in the baptism and anointing of the Holy Spirit and in the spiritual gifts described in the Holy Bible.",
      "We believe that the Holy Spirit empowers believers to serve God, proclaim the Gospel, pray, encourage others and live a holy life.",
    ],
  },
  {
    number: "04",
    title: "WE BELIEVE IN PRAYER AND THE POWER OF GOD",
    icon: Heart,
    paragraphs: [
      "We believe that prayer is an essential part of Christian life and that we should approach God with faith, humility, thanksgiving and sincerity.",
      "We believe that Almighty God is able to help us in every circumstance and that nothing is impossible for Him.",
      "We pray for healing, comfort, deliverance, spiritual growth, wisdom, peace and strength according to God's will.",
    ],
  },
  {
    number: "05",
    title: "WE BELIEVE IN SPIRITUAL GIFTS",
    icon: Sparkles,
    paragraphs: [
      "We believe in the gifts of the Holy Spirit as described in the Holy Bible, including wisdom, knowledge, faith, healing, prophecy, discernment, tongues and the interpretation of tongues.",
      "We believe that all spiritual gifts should be exercised with love, humility, order and biblical understanding, for the glory of God and the strengthening of the Church.",
    ],
  },
  {
    number: "06",
    title: "WE BELIEVE IN ETERNAL LIFE",
    icon: Crown,
    paragraphs: [
      "We believe that Jesus Christ is the way, the truth and the life. We believe that salvation is God's gift through faith in Jesus Christ.",
      "We encourage every individual to repent, believe in Jesus Christ, follow His teachings and live a life of faith, holiness, love and righteousness.",
      "We also believe in the resurrection of the dead, the coming again of Jesus Christ and the eternal promises of God.",
    ],
  },
];

const scriptures = [
  {
    number: "01",
    reference: "Deuteronomy 6:4",
    text: "Hear, O Israel: The LORD our God is one LORD:",
  },
  {
    number: "02",
    reference: "Matthew 28:19",
    text: "Go ye therefore, and teach all nations, baptizing them in the name of the Father, and of the Son, and of the Holy Ghost:",
  },
  {
    number: "03",
    reference: "John 1:1",
    text: "In the beginning was the Word, and the Word was with God, and the Word was God.",
  },
  {
    number: "04",
    reference: "John 3:16",
    text: "For God so loved the world, that he gave his only begotten Son, that whosoever believeth in him should not perish, but have everlasting life.",
  },
  {
    number: "05",
    reference: "John 14:26",
    text: "But the Comforter, which is the Holy Ghost, whom the Father will send in my name, he shall teach you all things, and bring all things to your remembrance, whatsoever I have said unto you.",
  },
  {
    number: "06",
    reference: "Acts 1:8",
    text: "But ye shall receive power, after that the Holy Ghost is come upon you: and ye shall be witnesses unto me both in Jerusalem, and in all Judaea, and in Samaria, and unto the uttermost part of the earth.",
  },
];

function PrayerContactPanel({ type, title, description }) {
  const isWhatsApp = type === "whatsapp";
  const Icon = isWhatsApp ? MessageCircle : Phone;

  return (
    <div className={`fb-contact-panel ${type}`}>
      <div className="fb-contact-icon">
        <Icon size={25} />
      </div>

      <div className="fb-contact-content">
        <span className="fb-contact-label">
          {isWhatsApp ? "WHATSAPP PRAYER SUPPORT" : "PHONE PRAYER SUPPORT"}
        </span>

        <h3>{title}</h3>
        <p>{description}</p>

        <div className="fb-contact-numbers">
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

function FaithAndBelief() {
  return (
    <main className="faith-belief-page">
      {/* HERO */}
      <section className="fb-hero">
        <div className="fb-hero-overlay" />

        <div className="fb-hero-content">
          <span className="fb-eyebrow">
            ABOUT US <span /> OUR CHRISTIAN FOUNDATION
          </span>

          <h1>Our Faith and Belief</h1>

          <p>
            Founded upon the Holy Bible and centred upon the life, teachings,
            death, resurrection and coming again of our Lord and Saviour Jesus
            Christ.
          </p>

          <div className="fb-hero-tag">
            <BookOpen size={17} />
            ROOTED IN GOD'S WORD
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="fb-intro-section">
        <div className="fb-intro-side">
          <span className="fb-intro-number">OUR</span>
          <span className="fb-intro-number large">FAITH</span>
          <div className="fb-intro-decoration">
            <Cross size={55} />
          </div>
        </div>

        <div className="fb-intro-content">
          <span className="fb-section-label">
            <BookOpen size={17} />
            OUR CHRISTIAN FAITH AND BIBLICAL BELIEFS
          </span>

          <h2>Our Faith Is Firmly Founded Upon the Holy Bible</h2>

          <p>
            GOD’S FAMILY MINISTRY is firmly founded upon the Holy Bible and the
            Christian faith. We believe in the Almighty God, the Holy Trinity –
            God the Father, God the Son and God the Holy Spirit.
          </p>

          <p>
            Our faith is centred upon the life, teachings, death, resurrection
            and coming again of our Lord and Saviour Jesus Christ.
          </p>

          <p>
            We believe that the Holy Bible is the Word of God and that it
            provides divine guidance for our faith, spiritual growth, Christian
            conduct and eternal hope.
          </p>

          <div className="fb-intro-bottom">
            <span />
            <strong>FAITH • TRUTH • SALVATION • ETERNAL HOPE</strong>
          </div>
        </div>
      </section>

      {/* SIX BELIEFS */}
      <section className="fb-beliefs-section">
        <div className="fb-section-heading">
          <span className="fb-section-label">
            <ShieldCheck size={18} />
            WHAT WE BELIEVE
          </span>

          <h2>Our Six Foundations of Christian Faith</h2>

          <p>
            These biblical beliefs guide our ministry, our spiritual life and
            our service to people and families throughout the world.
          </p>
        </div>

        <div className="fb-beliefs-list">
          {beliefs.map((belief, index) => {
            const Icon = belief.icon;

            return (
              <article
                className={`fb-belief-row ${index % 2 === 1 ? "reverse" : ""}`}
                key={belief.number}
              >
                <div className="fb-belief-visual">
                  <span className="fb-belief-number">{belief.number}</span>

                  <div className="fb-belief-icon">
                    <Icon size={48} strokeWidth={1.5} />
                  </div>

                  <span className="fb-belief-watermark">{belief.number}</span>
                </div>

                <div className="fb-belief-copy">
                  <span className="fb-belief-kicker">
                    OUR CHRISTIAN BELIEF {belief.number}
                  </span>

                  <h3>{belief.title}</h3>

                  {belief.paragraphs.map((paragraph, paragraphIndex) => (
                    <p key={paragraphIndex}>{paragraph}</p>
                  ))}

                  <div className="fb-belief-line" />
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* DECLARATION */}
      <section className="fb-declaration-section">
        <div className="fb-declaration-inner">
          <div className="fb-declaration-symbol">
            <Cross size={38} />
          </div>

          <span className="fb-section-label">
            OUR STATEMENT OF CHRISTIAN FAITH
          </span>

          <h2>Our Declaration of Faith</h2>

          <div className="fb-declaration-copy">
            <p>
              We firmly believe in the Holy Trinity – God the Father, God the
              Son and God the Holy Spirit.
            </p>

            <p>
              We believe in the saving grace of Jesus Christ, the power and
              guidance of the Holy Spirit, the authority of God's Word, the
              importance of prayer and the promise of eternal life.
            </p>
          </div>

          <div className="fb-declaration-divider">
            <span />
            <Sparkles size={20} />
            <span />
          </div>

          <h3>
            TO GOD ALONE BE ALL THE GLORY, HONOUR, PRAISE AND WORSHIP. AMEN!
          </h3>
        </div>
      </section>

      {/* PRAYER TOWER CONTACT */}
      <section className="fb-prayer-section">
        <div className="fb-prayer-heading">
          <span className="fb-section-label">
            <Heart size={18} />
            24/7 HOURS PRAYER TOWER SUPPORT
          </span>

          <h2>We Are Here to Pray With You</h2>

          <p>
            Contact GOD’S FAMILY PRAYER TOWER for prayer support and
            encouragement.
          </p>
        </div>

        <div className="fb-contact-grid">
          <PrayerContactPanel
            type="phone"
            title="24/7 Hours Prayer Tower Phone Number"
            description="Call these mobile numbers to connect with our prayer tower."
          />

          <PrayerContactPanel
            type="whatsapp"
            title="24/7 Hours Prayer Tower WhatsApp Number"
            description="Send us a WhatsApp message for prayer support."
          />
        </div>
      </section>

      {/* BIBLE VERSES */}
      <section className="fb-scripture-section">
        <div className="fb-scripture-heading">
          <div>
            <span className="fb-section-label">
              <BookOpen size={18} />
              THE WORD OF GOD
            </span>

            <h2>Holy Bible Verses – Our Faith and Belief</h2>

            <p>
              The Holy Scriptures are the foundation of our Christian faith and
              the guide for our walk with God.
            </p>
          </div>

          <div className="fb-scripture-decoration">
            <BookOpen size={65} strokeWidth={1} />
          </div>
        </div>

        <div className="fb-scripture-list">
          {scriptures.map((verse) => (
            <article className="fb-scripture-item" key={verse.number}>
              <span className="fb-scripture-number">{verse.number}</span>

              <div className="fb-scripture-text">
                <h3>{verse.reference}</h3>
                <p>{verse.text}</p>
              </div>

              <BookOpen className="fb-scripture-watermark" size={24} />
            </article>
          ))}
        </div>
      </section>

      {/* JOIN US */}
      <section className="fb-join-section">
        <div className="fb-join-decoration">
          <HandHeart size={65} strokeWidth={1.2} />
        </div>

        <div className="fb-join-content">
          <span className="fb-section-label">
            <Heart size={18} />
            GROW TOGETHER IN CHRIST
          </span>

          <h2>Join Us in Faith and Fellowship</h2>

          <h3>Dear Beloved Friends,</h3>

          <p>
            If you desire to grow spiritually, understand the Holy Bible,
            develop a deeper prayer life and strengthen your relationship with
            Jesus Christ, we warmly invite you to join our prayer meetings and
            Christian fellowship.
          </p>

          <p>
            We also invite believers who share our commitment to prayer,
            evangelism and compassion to become prayer partners and ministry
            supporters.
          </p>

          <p>
            Your voluntary financial contributions will help us continue
            proclaiming the Gospel and serving people who are in need.
          </p>

          <div className="fb-join-blessing">
            May the grace of our Lord Jesus Christ, the love of God and the
            fellowship of the Holy Spirit be with you all.
          </div>
        </div>
      </section>
      <VideoContainer
        title="Ministry Videos"
        categories={[requestedVideos.missionFaithAndBelief]}
        columns={3}
      />

      {/* FOUNDER */}
      <section className="fb-founder-section">
        <div className="fb-founder-icon">
          <Cross size={32} />
        </div>

        <span className="fb-section-label">GOD'S FAMILY MINISTRY</span>

        <h2>Pastor P. R. Pani</h2>

        <p>Founder and President</p>

        <h3>GOD’S FAMILY – The universal Family</h3>

        <div className="fb-founder-line" />
      </section>
    </main>
  );
}

export default FaithAndBelief;
