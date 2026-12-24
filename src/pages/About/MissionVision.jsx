import {
  Heart,
  HeartHandshake,
  HandHeart,
  Globe,
  Cross,
  Users,
  Church,
  BookOpen,
  ShieldCheck,
  MessageCircle,
  Phone,
  ArrowRight,
  Sparkles,
  Target,
  Eye,
  HelpingHand,
  Home,
  Baby,
  GraduationCap,
  HeartPulse,
} from "lucide-react";

import "../../styles/pages/mission-vision.css";
import PoorChildrenImages from "../Gallery/PoorChildrenImages";

const missionPillars = [
  {
    number: "01",
    icon: HeartHandshake,
    title: "Pray for the Suffering People and Families",
    description:
      "We desire to pray for individuals and families who are experiencing difficulties, suffering and challenging circumstances.",
    situations: [
      "Poverty, hunger, hardship and financial difficulties.",
      "Sickness, chronic diseases, disabilities and physical infirmities.",
      "Childlessness, family disputes, divorce and separation.",
      "Loneliness, grief, depression and emotional suffering.",
      "Unemployment, business losses, debts and property disputes.",
      "Accidents, disasters, persecution, oppression and injustice.",
      "Violence, harassment, threats, exploitation and other difficult situations.",
      "Spiritual struggles, sinful bondage and separation from God.",
      "Lack of proper food, clothing, shelter and other basic necessities.",
    ],
  },
  {
    number: "02",
    icon: Cross,
    title: "Proclaim the Gospel of Jesus Christ",
    description:
      "Our second mission is to proclaim the Truth, Power, Glory, Majesty, Love, Holiness, Righteousness and Salvation of Jesus Christ throughout the world.",
    detail:
      "We desire that every individual should have the opportunity to hear the Gospel, understand the love of God, receive the message of salvation and grow in faith.",
  },
  {
    number: "03",
    icon: Heart,
    title: "Establish Love, Peace and Unity",
    description:
      "We desire to encourage every individual and family to love one another, pray for one another, care for one another, forgive one another and live peacefully together.",
    detail:
      "Our prayer is that love, compassion, unity, mutual respect and harmony may increase among families, communities and societies throughout the world.",
  },
];

const visionPoints = [
  {
    icon: Globe,
    title: "A Worldwide Family",
    description:
      "A worldwide family united through love, prayer and compassion.",
  },
  {
    icon: Home,
    title: "Stronger Families",
    description: "Families strengthened through biblical teachings and prayer.",
  },
  {
    icon: Cross,
    title: "Knowing Jesus Christ",
    description:
      "People encouraged to know Jesus Christ and receive salvation.",
  },
  {
    icon: HeartHandshake,
    title: "Care for the Suffering",
    description:
      "Suffering individuals receiving prayer, comfort and practical support.",
  },
  {
    icon: Baby,
    title: "Loving Care for the Needy",
    description:
      "Children, widows, orphans and disadvantaged people receiving loving care.",
  },
  {
    icon: GraduationCap,
    title: "Spiritual Growth",
    description:
      "Christian believers growing in faith, holiness and spiritual maturity.",
  },
  {
    icon: MessageCircle,
    title: "Gospel Through Modern Media",
    description:
      "The Gospel reaching people through personal evangelism and modern media.",
  },
  {
    icon: Church,
    title: "Christian Fellowship",
    description:
      "Prayer fellowships and Christian communities established in different places.",
  },
];

const bibleVerses = [
  {
    reference: "JOHN 15:12",
    text: "This is my commandment, that ye love one another, as I have loved you.",
  },
  {
    reference: "1 JOHN 4:7",
    text: "Beloved, let us love one another: for love is of God; and every one that loveth is born of God, and knoweth God.",
  },
  {
    reference: "MATTHEW 28:19–20",
    text: "Go ye therefore, and teach all nations, baptizing them in the name of the Father, and of the Son, and of the Holy Ghost: Teaching them to observe all things whatsoever I have commanded you: and, lo, I am with you alway, even unto the end of the world. Amen.",
  },
  {
    reference: "MARK 16:15",
    text: "And he said unto them, Go ye into all the world, and preach the gospel to every creature.",
  },
  {
    reference: "ACTS 1:8",
    text: "But ye shall receive power, after that the Holy Ghost is come upon you: and ye shall be witnesses unto me both in Jerusalem, and in all Judaea, and in Samaria, and unto the uttermost part of the earth.",
  },
  {
    reference: "MICAH 6:8",
    text: "He hath shewed thee, O man, what is good; and what doth the LORD require of thee, but to do justly, and to love mercy, and to walk humbly with thy God?",
  },
];

const prayerNumbers = [
  "+918754054789",
  "+919677486631",
  "+918124013328",
  "+918754685724",
];

function SectionHeading({ eyebrow, title, description, light = false }) {
  return (
    <div className={`mv-heading ${light ? "mv-heading-light" : ""}`}>
      <span className="mv-eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
      <span className="mv-heading-line" />
    </div>
  );
}

function PrayerContactPanel({ type, title, description, Icon }) {
  return (
    <div className={`mv-contact-panel ${type}`}>
      <div className="mv-contact-icon">
        <Icon size={27} />
      </div>

      <span className="mv-contact-label">24/7 PRAYER HELPLINE</span>
      <h3>{title}</h3>
      <p>{description}</p>

      <div className="mv-contact-numbers">
        {prayerNumbers.map((number) => (
          <a
            key={number}
            href={
              type === "whatsapp"
                ? `https://wa.me/${number.replace("+", "")}`
                : `tel:${number}`
            }
          >
            <span>{number}</span>
            <ArrowRight size={16} />
          </a>
        ))}
      </div>
    </div>
  );
}

function MissionVision() {
  return (
    <main className="mission-vision-page">
      {/* HERO */}
      <section className="mv-hero">
        <div className="mv-hero-frame" />
        <div className="mv-hero-content">
          <span>GOD’S FAMILY – THE UNIVERSAL FAMILY</span>
          <h1>Our Mission &amp; Vision</h1>
          <p>United in Love. Strengthened by Prayer. Serving Humanity.</p>

          <div className="mv-hero-divider">
            <span />
            <Cross size={19} />
            <span />
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="mv-introduction">
        <div className="mv-intro-symbol">
          <Target size={42} strokeWidth={1.3} />
        </div>

        <div className="mv-intro-content">
          <span className="mv-eyebrow">OUR DIVINE DIRECTION</span>
          <h2>The Mission and Vision of GOD’S FAMILY</h2>

          <p>
            The mission and vision of GOD’S FAMILY are founded upon the love of
            Almighty God, the teachings of the Holy Bible and the life-changing
            message of our Lord Jesus Christ.
          </p>

          <p>
            Our primary desire is to pray for, encourage, serve and spiritually
            strengthen the people and families of the world who are passing
            through various kinds of difficulties, suffering and challenging
            circumstances.
          </p>
        </div>
      </section>

      {/* MISSION */}
      <section className="mv-mission-section">
        <div className="mv-container">
          <SectionHeading
            eyebrow="OUR CALLING"
            title="Our Mission"
            description="Our mission is expressed through prayer, the Gospel of Jesus Christ and the establishment of love, peace and unity."
          />

          <div className="mv-mission-list">
            {missionPillars.map((pillar) => {
              const Icon = pillar.icon;

              return (
                <article className="mv-mission-pillar" key={pillar.number}>
                  <div className="mv-pillar-top">
                    <span className="mv-pillar-number">{pillar.number}</span>
                    <div className="mv-pillar-icon">
                      <Icon size={29} strokeWidth={1.6} />
                    </div>
                    <span className="mv-pillar-rule" />
                  </div>

                  <div className="mv-pillar-content">
                    <h3>{pillar.title}</h3>
                    <p>{pillar.description}</p>

                    {pillar.situations && (
                      <div className="mv-situation-list">
                        <h4>
                          We desire to pray for individuals and families
                          experiencing:
                        </h4>
                        <ul>
                          {pillar.situations.map((situation) => (
                            <li key={situation}>{situation}</li>
                          ))}
                        </ul>
                        <p className="mv-pillar-closing">
                          We desire to remember these people in our prayers and
                          extend encouragement, spiritual support and practical
                          assistance wherever possible.
                        </p>
                      </div>
                    )}

                    {pillar.detail && (
                      <div className="mv-pillar-detail">
                        <Heart size={18} />
                        <p>{pillar.detail}</p>
                      </div>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* PRAYER HELPLINE */}
      <section className="mv-contact-section">
        <div className="mv-container">
          <div className="mv-contact-heading">
            <span className="mv-eyebrow">WE ARE HERE FOR YOU</span>
            <h2>24/7 Hours Prayer Helpline</h2>
            <p>
              Whatever you are going through, you are welcome to reach out to us
              for prayer and encouragement.
            </p>
          </div>

          <div className="mv-contact-grid">
            <PrayerContactPanel
              type="phone"
              title="Prayer Helpline Phone Number"
              description="Call us for prayer, encouragement and spiritual support."
              Icon={Phone}
            />

            <PrayerContactPanel
              type="whatsapp"
              title="Prayer Helpline WhatsApp Number"
              description="Send us a WhatsApp message to connect with our prayer ministry."
              Icon={MessageCircle}
            />
          </div>
        </div>
      </section>

      {/* VISION */}
      <section className="mv-vision-section">
        <div className="mv-container">
          <div className="mv-vision-intro">
            <div className="mv-vision-icon">
              <Eye size={38} strokeWidth={1.5} />
            </div>
            <div>
              <span className="mv-eyebrow">OUR HOPE FOR THE WORLD</span>
              <h2>Our Vision</h2>
              <p>
                Our vision is to see a world in which people and families
                experience the love of God, grow in spiritual understanding,
                support one another and live in peace and righteousness.
              </p>
            </div>
          </div>

          <div className="mv-vision-grid">
            {visionPoints.map((point, index) => {
              const Icon = point.icon;

              return (
                <article className="mv-vision-item" key={point.title}>
                  <span className="mv-vision-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <div className="mv-vision-item-icon">
                    <Icon size={24} strokeWidth={1.7} />
                  </div>

                  <h3>{point.title}</h3>
                  <p>{point.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* COMMITMENT */}
      <section className="mv-commitment-section">
        <div className="mv-commitment-decoration">
          <HeartHandshake size={100} strokeWidth={0.7} />
        </div>

        <div className="mv-commitment-content">
          <span className="mv-eyebrow">OUR PROMISE AND RESPONSIBILITY</span>
          <h2>Our Commitment</h2>

          <p>
            We desire to fulfil this mission through prayer and intercession,
            evangelism, counselling, follow-up, discipleship, church planting,
            online ministry, charitable outreach and Christian fellowship.
          </p>

          <p>
            We understand that this is a great responsibility. Therefore, we
            seek God's wisdom, guidance and strength in every activity.
          </p>

          <div className="mv-motto">
            <Sparkles size={25} />
            <span>
              WE LOVE, WE CARE, WE SHARE AND WE PRAY FOR THE FAMILIES OF THE
              WORLD.
            </span>
          </div>
        </div>
      </section>

      {/* SCRIPTURES */}
      <section className="mv-scripture-section">
        <div className="mv-container">
          <SectionHeading
            eyebrow="OUR BIBLICAL FOUNDATION"
            title="Holy Bible Verses – Mission and Vision"
            description="The Word of God guides our mission to love, serve and share the Gospel with the world."
          />

          <div className="mv-scripture-grid">
            {bibleVerses.map((verse, index) => (
              <article
                className={`mv-scripture-card ${index === 2 ? "mv-scripture-featured" : ""}`}
                key={verse.reference}
              >
                <div className="mv-scripture-top">
                  <BookOpen size={21} />
                  <span>{verse.reference}</span>
                </div>

                <p>{verse.text}</p>

                <span className="mv-scripture-index">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </article>
            ))}
          </div>
        </div>
      </section>

      <PoorChildrenImages />

      {/* PARTNERSHIP */}
      <section className="mv-partner-section">
        <div className="mv-partner-inner">
          <div className="mv-partner-symbol">
            <HelpingHand size={43} strokeWidth={1.4} />
          </div>

          <span className="mv-eyebrow">TOGETHER IN GOD'S SERVICE</span>
          <h2>Become a Partner in Our Mission</h2>

          <p className="mv-partner-greeting">Dear Beloved Friends,</p>

          <p>
            A worldwide mission requires worldwide prayer, participation and
            partnership.
          </p>

          <p>
            We lovingly invite churches, Christian fellowships, prayer partners,
            individuals and families to join hands with GOD’S FAMILY MINISTRY.
          </p>

          <p>
            Your prayers and voluntary financial support will help us extend our
            ministry activities, reach more people with the Gospel and assist
            those who are poor, needy and suffering.
          </p>

          <p>
            Let us unite our hearts and resources to serve humanity and glorify
            the name of our Lord Jesus Christ.
          </p>

          <div className="mv-partner-signature">
            <strong>Pastor P. R. Pani</strong>
            <span>Founder and President</span>
            <span>GOD’S FAMILY – The universal Family</span>
          </div>
        </div>
      </section>
      <VideoContainer
        title="Ministry Videos"
        categories={[requestedVideos.missionAndVision]}
        columns={3}
      />

      {/* FINAL BANNER */}
      <section className="mv-final-banner">
        <div className="mv-final-content">
          <Cross size={33} />
          <h2>United in Love, Prayer and Compassion</h2>
          <p>Together, let us serve God by serving His people.</p>
        </div>
      </section>
    </main>
  );
}

export default MissionVision;
