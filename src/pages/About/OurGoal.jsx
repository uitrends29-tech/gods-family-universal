import {
  BookOpen,
  Cross,
  Heart,
  HeartHandshake,
  Globe,
  Users,
  HandHeart,
  ShieldCheck,
  Sparkles,
  Phone,
  MessageCircle,
  ArrowRight,
  Sun,
  Target,
} from "lucide-react";

import "../../styles/pages/our-goal.css";
import VideoContainer from "../../components/common/VideoContainer";
import requestedVideos from "../../data/youtubeVideos/requestedVideos";

const phoneNumbers = [
  "+918754054789",
  "+919677486631",
  "+918124013328",
  "+918754685724",
];

const goals = [
  {
    number: "01",
    title: "TO SHARE THE GOSPEL OF JESUS CHRIST",
    icon: Cross,
    description: [
      "We desire to proclaim the Gospel to people everywhere through personal evangelism, Christian meetings, online platforms, social media and other suitable methods.",
      "Our prayer is that people may come to know Jesus Christ and understand the gift of salvation and eternal life.",
    ],
  },
  {
    number: "02",
    title: "TO ENCOURAGE SPIRITUAL GROWTH",
    icon: BookOpen,
    description: [
      "We desire to help individuals grow in prayer, biblical knowledge, faith, holiness, righteousness and obedience to God's Word.",
      "We encourage people to develop a personal relationship with Jesus Christ and become faithful witnesses of His love.",
    ],
  },
  {
    number: "03",
    title: "TO PRAY FOR PEOPLE AND FAMILIES",
    icon: Heart,
    description: [
      "We desire to pray for families facing sickness, poverty, childlessness, financial problems, family disputes, loneliness, grief and other difficult circumstances.",
      "Through prayer, counselling and spiritual encouragement, we seek to strengthen people and remind them of God's love and promises.",
    ],
  },
  {
    number: "04",
    title: "TO PROMOTE LOVE, PEACE AND UNITY",
    icon: Users,
    description: [
      "We desire to encourage families and communities to practise love, forgiveness, patience, kindness, honesty and mutual respect.",
      "We believe that families strengthened through love and biblical values can become a blessing to society.",
    ],
  },
  {
    number: "05",
    title: "TO HELP THE POOR AND NEEDY",
    icon: HandHeart,
    description: [
      "We desire to extend our love and compassion to orphans, widows, persons with disabilities, blind people, people affected by leprosy, poor families and other disadvantaged individuals.",
      "We encourage our supporters to participate in charitable activities and help people according to their needs and available resources.",
    ],
  },
  {
    number: "06",
    title: "TO PREPARE PEOPLE FOR THE COMING OF JESUS CHRIST",
    icon: ShieldCheck,
    description: [
      "We desire to encourage people to live in faith, holiness, righteousness and spiritual readiness, remembering the biblical promise of the second coming of our Lord Jesus Christ.",
    ],
  },
];

const scriptures = [
  {
    number: "01",
    reference: "John 8:32",
    text: "And ye shall know the truth, and the truth shall make you free.",
  },
  {
    number: "02",
    reference: "Luke 19:10",
    text: "For the Son of man is come to seek and to save that which was lost.",
  },
  {
    number: "03",
    reference: "1 Timothy 2:4",
    text: "Who will have all men to be saved, and to come unto the knowledge of the truth.",
  },
  {
    number: "04",
    reference: "2 Peter 3:9",
    text: "The Lord is not slack concerning his promise, as some men count slackness; but is longsuffering to us-ward, not willing that any should perish, but that all should come to repentance.",
  },
  {
    number: "05",
    reference: "Revelation 22:12",
    text: "And, behold, I come quickly; and my reward is with me, to give every man according as his work shall be.",
  },
  {
    number: "06",
    reference: "Philippians 2:15",
    text: "That ye may be blameless and harmless, the sons of God, without rebuke, in the midst of a crooked and perverse nation, among whom ye shine as lights in the world;",
  },
];

function PrayerContactPanel({ type, title, description }) {
  const isWhatsApp = type === "whatsapp";
  const Icon = isWhatsApp ? MessageCircle : Phone;

  return (
    <div className={`og-contact-panel ${type}`}>
      <div className="og-contact-icon">
        <Icon size={25} />
      </div>

      <div className="og-contact-content">
        <span className="og-contact-label">
          {isWhatsApp ? "WHATSAPP PRAYER SUPPORT" : "PHONE PRAYER SUPPORT"}
        </span>

        <h3>{title}</h3>
        <p>{description}</p>

        <div className="og-contact-numbers">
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

function OurGoal() {
  return (
    <main className="our-goal-page">
      {/* HERO */}
      <section className="og-hero">
        <div className="og-hero-overlay" />

        <div className="og-hero-content">
          <span className="og-eyebrow">
            ABOUT US <span /> OUR PURPOSE AND DIRECTION
          </span>

          <h1>Our Goal</h1>

          <p>
            To Proclaim GOD’S TRUTH and the Salvation of Jesus Christ throughout
            the world.
          </p>

          <div className="og-hero-tag">
            <Target size={18} />
            OUR DIVINE PURPOSE
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="og-intro-section">
        <div className="og-intro-visual">
          <div className="og-intro-visual-inner">
            <Globe size={64} strokeWidth={1.2} />
            <span>OUR GOAL</span>
            <strong>FOR THE WORLD</strong>
          </div>
          <div className="og-intro-side-text">GOD'S FAMILY MINISTRY</div>
        </div>

        <div className="og-intro-content">
          <span className="og-section-label">
            <Sparkles size={18} />
            OUR PRIMARY GOAL
          </span>

          <h2>Proclaiming God's Truth, Love and Salvation to Every Family</h2>

          <p>
            The primary goal of GOD’S FAMILY MINISTRY is to proclaim the Truth,
            Power, Glory, Holiness, Righteousness, Love, Care and Compassion of
            Almighty God to every individual and family throughout the world.
          </p>

          <p>
            We desire to encourage people to turn away from sin, grow in faith,
            experience the transforming love of Jesus Christ and walk in the
            light of God's Word.
          </p>

          <p>
            Our goal is to help people understand the difference between
            darkness and light, unrighteousness and righteousness, hatred and
            love, despair and hope, and spiritual bondage and the freedom that
            comes through Christ.
          </p>
        </div>
      </section>

      {/* SIX GOALS */}
      <section className="og-goals-section">
        <div className="og-goals-heading">
          <span className="og-section-label">
            <Target size={18} />
            OUR MINISTRY OBJECTIVES
          </span>

          <h2>Six Goals That Guide Our Ministry</h2>

          <p>
            Every activity of our ministry is guided by these goals, with a
            desire to serve God and share His love with humanity.
          </p>
        </div>

        <div className="og-goals-layout">
          {goals.map((goal, index) => {
            const Icon = goal.icon;

            return (
              <article
                className={`og-goal-item ${index % 2 === 1 ? "alternate" : ""}`}
                key={goal.number}
              >
                <div className="og-goal-number-area">
                  <span className="og-goal-number">{goal.number}</span>
                  <div className="og-goal-icon">
                    <Icon size={34} strokeWidth={1.5} />
                  </div>
                </div>

                <div className="og-goal-content">
                  <span className="og-goal-kicker">GOAL {goal.number}</span>

                  <h3>{goal.title}</h3>

                  {goal.description.map((paragraph, paragraphIndex) => (
                    <p key={paragraphIndex}>{paragraph}</p>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* ULTIMATE GOAL */}
      <section className="og-ultimate-section">
        <div className="og-ultimate-decoration og-decoration-one">
          <Cross size={100} />
        </div>

        <div className="og-ultimate-decoration og-decoration-two">
          <Sun size={130} />
        </div>

        <div className="og-ultimate-content">
          <span className="og-section-label">
            <HeartHandshake size={18} />
            THE PURPOSE BEHIND EVERYTHING WE DO
          </span>

          <h2>Our Ultimate Goal</h2>

          <p>
            Our ultimate goal is to glorify Almighty God through prayer,
            evangelism, spiritual service, love, compassion and the proclamation
            of everlasting salvation through Jesus Christ.
          </p>

          <div className="og-ultimate-highlight">
            May every individual and family come to know the love of God, walk
            in His truth and become a blessing to others.
          </div>

          <div className="og-ultimate-divider">
            <span />
            <Cross size={19} />
            <span />
          </div>

          <strong>TO GOD BE ALL THE GLORY!</strong>
        </div>
      </section>

      {/* PRAYER SUPPORT */}
      <section className="og-prayer-section">
        <div className="og-prayer-heading">
          <span className="og-section-label">
            <Heart size={18} />
            24/7 HOURS ONLINE PRAYER SUPPORT
          </span>

          <h2>Let Us Pray Together</h2>

          <p>
            Contact GOD’S FAMILY PRAYER TOWER for prayer, encouragement and
            spiritual support.
          </p>
        </div>

        <div className="og-contact-grid">
          <PrayerContactPanel
            type="phone"
            title="24/7 Hours Online Prayer Phone Number"
            description="Call these mobile numbers to connect with our prayer tower."
          />

          <PrayerContactPanel
            type="whatsapp"
            title="24/7 Hours Online Prayer WhatsApp Number"
            description="Send us a WhatsApp message for prayer support."
          />
        </div>
      </section>

      {/* BIBLE VERSES */}
      <section className="og-scripture-section">
        <div className="og-scripture-heading">
          <div>
            <span className="og-section-label">
              <BookOpen size={18} />
              THE WORD THAT GUIDES OUR GOAL
            </span>

            <h2>Holy Bible Verses – Our Goal</h2>

            <p>
              These Bible verses reflect our commitment to proclaim God's truth,
              salvation and the hope found in Jesus Christ.
            </p>
          </div>

          <div className="og-scripture-symbol">
            <BookOpen size={58} strokeWidth={1.2} />
          </div>
        </div>

        <div className="og-scripture-grid">
          {scriptures.map((verse) => (
            <article className="og-scripture-card" key={verse.number}>
              <div className="og-scripture-card-top">
                <span>{verse.number}</span>
                <BookOpen size={20} />
              </div>

              <h3>{verse.reference}</h3>

              <p>{verse.text}</p>

              <div className="og-scripture-card-line" />
            </article>
          ))}
        </div>
      </section>

      {/* HELP US FULFIL THIS GOAL */}
      <section className="og-support-section">
        <div className="og-support-visual">
          <div className="og-support-visual-circle">
            <HandHeart size={66} strokeWidth={1.2} />
          </div>

          <span>TOGETHER</span>
          <strong>WE CAN MAKE A DIFFERENCE</strong>
        </div>

        <div className="og-support-content">
          <span className="og-section-label">
            <HeartHandshake size={18} />
            JOIN HANDS WITH OUR MINISTRY
          </span>

          <h2>Help Us Fulfil This Goal</h2>

          <h3>Dear Friends,</h3>

          <p>
            The work of sharing God's Word, praying for suffering families and
            serving the needy requires commitment, dedication, prayer and
            financial resources.
          </p>

          <p>
            We lovingly invite you to join hands with GOD’S FAMILY MINISTRY as a
            prayer partner, volunteer, member or financial supporter.
          </p>

          <p>
            Your voluntary donations will help us extend our outreach, conduct
            prayer and evangelistic programmes, support charitable activities
            and reach more people with the message of God's love.
          </p>

          <div className="og-support-points">
            <div>
              <Heart size={18} />
              Every prayer matters.
            </div>

            <div>
              <HandHeart size={18} />
              Every act of kindness matters.
            </div>

            <div>
              <Sparkles size={18} />
              Every cheerful contribution matters.
            </div>
          </div>

          <div className="og-support-blessing">
            Together, we can make a difference.
            <strong>May God bless your generous heart.</strong>
          </div>
        </div>
      </section>
      <VideoContainer
        title="Ministry Videos"
        categories={[requestedVideos.goal]}
        columns={3}
      />

      {/* FOUNDER */}
      <section className="og-founder-section">
        <div className="og-founder-symbol">
          <Cross size={32} />
        </div>

        <span className="og-section-label">GOD'S FAMILY MINISTRY</span>

        <h2>Pastor P. R. Pani</h2>

        <p>Founder and President</p>

        <h3>GOD’S FAMILY – The universal Family</h3>

        <div className="og-founder-line" />
      </section>
    </main>
  );
}

export default OurGoal;
