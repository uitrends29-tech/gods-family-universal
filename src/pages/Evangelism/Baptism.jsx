import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Droplets,
  Heart,
  Mail,
  MessageCircle,
  Phone,
  Quote,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import "../../styles/pages/evangelism/baptism-page.css";
import VideoContainer from "../../components/common/VideoContainer";
import requestedVideos from "../../data/youtubeVideos/requestedVideos";

const whatsappNumbers = [
  "918754054789",
  "919677486631",
  "918124013328",
  "918754685724",
];

const baptismMeanings = [
  {
    number: "01",
    title: "A Public Declaration of Faith",
    text: "Through baptism, a believer publicly declares faith in Jesus Christ and identifies as His follower.",
  },
  {
    number: "02",
    title: "Identification with the Death and Resurrection of Christ",
    text: "Baptism symbolises our identification with Christ's death, burial and resurrection, reminding us that we are called to walk in newness of life.",
  },
  {
    number: "03",
    title: "A Step of Obedience",
    text: "Jesus Christ commanded His disciples to make disciples and baptise them. Therefore, baptism is an important expression of obedience to His teachings.",
  },
  {
    number: "04",
    title: "A New Life in Christ",
    text: "Baptism reminds believers that their old way of life must give way to a new life of faith, holiness, love and obedience.",
  },
  {
    number: "05",
    title: "Becoming Part of the Fellowship of Believers",
    text: "Baptism is an important step in a believer's journey of Christian fellowship, spiritual growth and service to God.",
  },
];

const baptismSteps = [
  "Understand the Gospel of Jesus Christ.",
  "Believe in Jesus Christ as Lord and Saviour.",
  "Repent and turn towards God.",
  "Understand the biblical significance of baptism.",
  "Be willing to follow Jesus Christ and His teachings.",
  "Seek guidance from responsible Christian leaders and their local church.",
];

const scriptures = [
  {
    reference: "Matthew 28:19–20",
    text: "Go ye therefore, and teach all nations, baptizing them in the name of the Father, and of the Son, and of the Holy Ghost: Teaching them to observe all things whatsoever I have commanded you: and, lo, I am with you alway, even unto the end of the world. Amen.",
  },
  {
    reference: "Mark 16:16",
    text: "He that believeth and is baptized shall be saved; but he that believeth not shall be damned.",
  },
  {
    reference: "Acts 2:38",
    text: "Then Peter said unto them, Repent, and be baptized every one of you in the name of Jesus Christ for the remission of sins, and ye shall receive the gift of the Holy Ghost.",
  },
  {
    reference: "Acts 8:36–38",
    text: "And as they went on their way, they came unto a certain water: and the eunuch said, See, here is water; what doth hinder me to be baptized? And Philip said, If thou believest with all thine heart, thou mayest. And he answered and said, I believe that Jesus Christ is the Son of God. And he commanded the chariot to stand still: and they went down both into the water, both Philip and the eunuch; and he baptized him.",
  },
  {
    reference: "Romans 6:3–4",
    text: "Know ye not, that so many of us as were baptized into Jesus Christ were baptized into his death? Therefore we are buried with him by baptism into death: that like as Christ was raised up from the dead by the glory of the Father, even so we also should walk in newness of life.",
  },
  {
    reference: "Galatians 3:27",
    text: "For as many of you as have been baptized into Christ have put on Christ.",
  },
  {
    reference: "Colossians 2:12",
    text: "Buried with him in baptism, wherein also ye are risen with him through the faith of the operation of God, who hath raised him from the dead.",
  },
  {
    reference: "Acts 22:16",
    text: "And now why tarriest thou? arise, and be baptized, and wash away thy sins, calling on the name of the Lord.",
  },
];

const prayerLinks = [
  "Share Your Online Prayer Request",
  "Submit Your Online Prayer Request",
  "Healing Prayer Request",
  "Miracle Prayer Request",
];

const whatsappLink = (number, message) =>
  `https://wa.me/${number}?text=${encodeURIComponent(message)}`;

function BaptismContactLinks({ message }) {
  return (
    <div className="baptism-contact-links">
      {whatsappNumbers.map((number) => (
        <a
          href={whatsappLink(number, message)}
          target="_blank"
          rel="noreferrer"
          key={number}
        >
          <MessageCircle size={16} />+{number.slice(0, 2)} {number.slice(2, 6)}{" "}
          {number.slice(6)}
        </a>
      ))}
    </div>
  );
}

export default function Baptism() {
  return (
    <main className="baptism-page">
      {/* HERO */}
      <section className="baptism-hero">
        <div className="baptism-hero-decoration baptism-hero-decoration-one" />
        <div className="baptism-hero-decoration baptism-hero-decoration-two" />

        <div className="baptism-hero-content">
          <span className="baptism-eyebrow">
            GOD'S FAMILY · EVANGELISM MINISTRY
          </span>

          <div className="baptism-hero-icon">
            <Droplets size={34} strokeWidth={1.5} />
          </div>

          <h1>BAPTISM</h1>

          <p className="baptism-hero-subtitle">
            Baptism in the Name of the Father, and of the Son, and of the Holy
            Ghost
          </p>

          <div className="baptism-hero-verse">
            “HE THAT BELIEVETH AND IS BAPTIZED SHALL BE SAVED.”
            <span>MARK 16:16 (KJV)</span>
          </div>

          <a href="#baptism-introduction" className="baptism-hero-button">
            Explore Baptism <ArrowRight size={17} />
          </a>
        </div>

        <div className="baptism-hero-bottom">
          <span>FAITH</span>
          <span className="baptism-hero-bottom-line" />
          <span>OBEDIENCE</span>
          <span className="baptism-hero-bottom-line" />
          <span>NEW LIFE IN CHRIST</span>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section
        className="baptism-introduction baptism-section"
        id="baptism-introduction"
      >
        <div className="baptism-intro-label">
          <span>01</span>
          <span>UNDERSTANDING BAPTISM</span>
        </div>

        <div className="baptism-intro-content">
          <span className="baptism-kicker">A MEANINGFUL STEP OF FAITH</span>
          <h2>Beginning a New Life in Jesus Christ</h2>

          <p>
            Baptism is an important step in the Christian life and a public
            declaration of faith in our Lord and Saviour Jesus Christ. It is an
            outward expression of an inward commitment to follow Christ,
            identify with His death and resurrection, and begin a new life of
            obedience to God.
          </p>

          <p>
            At GOD’S FAMILY, we believe that every person who accepts Jesus
            Christ as Lord and Saviour should be encouraged to understand the
            biblical meaning and significance of baptism.
          </p>

          <p>
            Our Baptism Ministry seeks to guide believers through the teachings
            of the Holy Bible, help them understand the importance of baptism
            and encourage them to take this meaningful step in their Christian
            journey.
          </p>

          <p>
            We desire to see individuals and families grow in faith, become
            established in the Word of God and live as faithful followers of
            Jesus Christ.
          </p>

          <div className="baptism-intro-highlight">
            <Droplets size={25} />
            <p>
              Baptism is not merely a religious ceremony; it is a meaningful
              declaration that we belong to Jesus Christ and desire to walk in
              His ways.
            </p>
          </div>
        </div>
      </section>

      {/* WHAT IS BAPTISM */}
      <section className="baptism-definition">
        <div className="baptism-definition-inner">
          <div className="baptism-definition-heading">
            <span className="baptism-kicker">THE BIBLICAL FOUNDATION</span>
            <h2>What Is Baptism?</h2>
            <span className="baptism-heading-line" />
          </div>

          <div className="baptism-definition-grid">
            <div className="baptism-definition-symbol">
              <Droplets size={65} strokeWidth={1.2} />
              <span>BURIAL</span>
              <span>RESURRECTION</span>
              <span>NEW LIFE</span>
            </div>

            <div className="baptism-definition-text">
              <p>
                Christian baptism is a biblical ordinance in which a believer
                publicly identifies with Jesus Christ through water baptism.
              </p>

              <p>
                It represents the believer's identification with the death,
                burial and resurrection of Jesus Christ. It is a testimony of
                faith and a commitment to live a new life according to God's
                Word.
              </p>

              <p>
                The Bible teaches that those who receive the Gospel and believe
                in Jesus Christ should be baptised.
              </p>

              <p>
                Baptism is an important act of Christian obedience. It does not
                mean that a person earns salvation through a ceremony; salvation
                is God's gift of grace, received through faith in Jesus Christ.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SIGNIFICANCE */}
      <section className="baptism-significance baptism-section">
        <div className="baptism-section-heading">
          <span className="baptism-kicker">THE MEANING AND PURPOSE</span>
          <h2>The Biblical Significance of Baptism</h2>
          <p>
            Discover the important biblical meaning behind this step of
            Christian obedience.
          </p>
        </div>

        <div className="baptism-meaning-grid">
          {baptismMeanings.map((item) => (
            <article className="baptism-meaning-card" key={item.number}>
              <span className="baptism-meaning-number">{item.number}</span>
              <div className="baptism-meaning-icon">
                <CheckCircle2 size={23} />
              </div>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      {/* PRAYER REQUESTS */}
      <section className="baptism-prayer-strip">
        <div className="baptism-prayer-strip-heading">
          <MessageCircle size={28} />
          <div>
            <span>WE ARE HERE TO PRAY WITH YOU</span>
            <h2>Prayer and Spiritual Support</h2>
          </div>
        </div>

        <div className="baptism-prayer-options">
          {prayerLinks.map((item, index) => (
            <a
              key={item}
              href={whatsappLink(
                whatsappNumbers[0],
                `Hello GOD'S FAMILY, I would like to ${item.toLowerCase()}. Please guide me.`,
              )}
              target="_blank"
              rel="noreferrer"
              className="baptism-prayer-option"
            >
              <span>0{index + 1}</span>
              <strong>{item}</strong>
              <ArrowRight size={17} />
            </a>
          ))}
        </div>

        <p className="baptism-prayer-note">
          WhatsApp prayer support is available through our ministry contact
          numbers.
        </p>
        <BaptismContactLinks message="Hello GOD'S FAMILY, I would like to share a prayer request. Please pray for me." />
      </section>

      {/* WHO CAN RECEIVE BAPTISM */}
      <section className="baptism-who baptism-section">
        <div className="baptism-who-heading">
          <span className="baptism-kicker">A JOURNEY OF FAITH</span>
          <h2>Who Can Receive Baptism?</h2>
          <p>
            The New Testament teaches that baptism follows the hearing and
            receiving of the Gospel and faith in Jesus Christ.
          </p>
        </div>

        <div className="baptism-who-layout">
          <div className="baptism-who-intro">
            <Users size={39} />
            <h3>We Encourage Individuals Who Desire Baptism To:</h3>
            <p>
              Understand the Gospel, believe in Jesus Christ and prepare to
              follow Him in faith and obedience.
            </p>
          </div>

          <div className="baptism-checklist">
            {baptismSteps.map((step, index) => (
              <div className="baptism-check-item" key={step}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <CheckCircle2 size={19} />
                <p>{step}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="baptism-guidance-note">
          <ShieldCheck size={24} />
          <p>
            Baptism arrangements should be made with appropriate pastoral
            guidance and according to the biblical understanding and practices
            of the church conducting the baptism.
          </p>
        </div>
      </section>

      {/* SCRIPTURES */}
      <section className="baptism-scriptures">
        <div className="baptism-scriptures-heading">
          <BookOpen size={31} />
          <span className="baptism-kicker">GOD'S WORD IS OUR FOUNDATION</span>
          <h2>Holy Bible Verses About Baptism</h2>
          <p>Selected Scriptures from the King James Version (KJV)</p>
        </div>

        <div className="baptism-scripture-grid">
          {scriptures.map((verse, index) => (
            <article className="baptism-scripture-card" key={verse.reference}>
              <span className="baptism-scripture-number">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3>{verse.reference}</h3>
              <p>“{verse.text}”</p>
              <span className="baptism-scripture-kjv">KING JAMES VERSION</span>
            </article>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section className="baptism-contact-section">
        <div className="baptism-contact-heading">
          <span className="baptism-kicker">WE WOULD LOVE TO HEAR FROM YOU</span>
          <h2>Connect With Our Ministry</h2>
          <p>
            Please contact us for baptism-related Bible teaching, prayer and
            guidance. Programme arrangements will depend on the availability of
            the ministry team and the participating church.
          </p>
        </div>

        <div className="baptism-contact-card">
          <div className="baptism-contact-card-heading">
            <MessageCircle size={25} />
            <h3>WhatsApp / Mobile Numbers</h3>
          </div>
          <BaptismContactLinks message="Hello GOD'S FAMILY, I would like to enquire about baptism-related Bible teaching, prayer and guidance." />

          <div className="baptism-email-heading">
            <Mail size={22} />
            <h3>Email Addresses</h3>
          </div>

          <div className="baptism-email-list">
            <a href="mailto:godsfamily2000@gmail.com">
              godsfamily2000@gmail.com
            </a>
            <a href="mailto:godsfamily2001@gmail.com">
              godsfamily2001@gmail.com
            </a>
          </div>
        </div>
      </section>

      {/* SUPPORT */}
      <section className="baptism-support">
        <div className="baptism-support-icon">
          <Heart size={35} />
        </div>
        <div className="baptism-support-content">
          <span className="baptism-kicker">PARTNER WITH THE MINISTRY</span>
          <h2>Support Our Ministry</h2>

          <p>
            GOD’S FAMILY is committed to sharing the Gospel, guiding new
            believers, encouraging spiritual growth and reaching individuals and
            families with the love of Jesus Christ.
          </p>

          <p>
            If you wish to support these ministry activities, you are warmly
            invited to make a voluntary contribution according to your
            willingness and ability.
          </p>

          <p>
            Your cheerful support helps us continue evangelism, baptism
            guidance, follow-up, discipleship and compassionate service.
          </p>

          <blockquote>
            “For we are his workmanship, created in Christ Jesus unto good
            works, which God hath before ordained that we should walk in them.”
            <span>EPHESIANS 2:10 (KJV)</span>
          </blockquote>
        </div>
      </section>

      <VideoContainer
        title="Ministry Videos"
        categories={[requestedVideos.baptism]}
        columns={3}
      />
      {/* MOTTO AND CLOSING */}
      <section className="baptism-closing">
        <Sparkles size={25} />
        <span className="baptism-kicker">OUR MOTTO</span>

        <h2>
          WE LOVE, WE CARE, WE SHARE AND WE PRAY FOR THE FAMILIES OF THE WORLD.
        </h2>

        <p className="baptism-closing-tagline">
          GOD’S FAMILY – SERVING GOD BY SERVING HIS PEOPLE.
        </p>

        <div className="baptism-closing-divider">
          <span />
          <Droplets size={20} />
          <span />
        </div>

        <p>
          May Almighty God strengthen your faith, guide your spiritual journey
          and help you live a life that brings honour and glory to Jesus Christ.
        </p>

        <p>
          May you walk in newness of life, grow in His grace and become a
          faithful witness of His everlasting love. Amen.
        </p>

        <div className="baptism-founder">
          <strong>Pastor P. R. Pani</strong>
          <span>Founder Cum President</span>
          <span>GOD’S FAMILY – The universal Family</span>
        </div>

        <span className="baptism-amen">AMEN</span>
      </section>
    </main>
  );
}
