import {
  Heart,
  HeartHandshake,
  HandHeart,
  Users,
  Stethoscope,
  Accessibility,
  Baby,
  Home,
  ShieldCheck,
  BookOpen,
  Church,
  Globe,
  MessageCircle,
  Phone,
  Cross,
  GraduationCap,
  HelpingHand,
  HeartPulse,
  ArrowRight,
  Sparkles,
} from "lucide-react";

import pastorImage from "../../assets/images/founder/pastor-pr-pani.png";
import aboutUsHero from "../../assets/images/banners/about-us-hero.png";

import "../../styles/pages/our-activities.css";
import CombinedMinistryImages from "../Gallery/CombinedMinistryImages";
import VideoContainer from "../../components/common/VideoContainer";
import requestedVideos from "../../data/youtubeVideos/requestedVideos";

const peopleWeServe = [
  {
    icon: Stethoscope,
    title: "Sick and Suffering",
    description:
      "People suffering from chronic diseases, physical infirmities and health challenges.",
  },
  {
    icon: Accessibility,
    title: "Blind and Disabled",
    description: "Blind people and persons living with physical disabilities.",
  },
  {
    icon: HeartPulse,
    title: "People Affected by Leprosy",
    description: "People affected by leprosy and other challenging conditions.",
  },
  {
    icon: Baby,
    title: "Orphans and Children",
    description: "Fatherless, motherless and orphaned children.",
  },
  {
    icon: Home,
    title: "Widows and Homeless Families",
    description: "Widows, destitute people and families without shelter.",
  },
  {
    icon: HandHeart,
    title: "Poor and Needy",
    description: "Poor, helpless, disadvantaged and needy people.",
  },
  {
    icon: Users,
    title: "Childless Couples",
    description:
      "Couples and families facing difficulties and longing for a child.",
  },
  {
    icon: Heart,
    title: "Broken-hearted People",
    description:
      "Those experiencing loneliness, grief and broken relationships.",
  },
  {
    icon: HeartHandshake,
    title: "Families in Difficulties",
    description: "Families facing disputes, separation and domestic problems.",
  },
  {
    icon: ShieldCheck,
    title: "Prisoners and Persecuted",
    description: "People facing persecution, rejection, neglect and injustice.",
  },
  {
    icon: Cross,
    title: "Spiritual Struggles",
    description:
      "Individuals struggling with sinful habits and spiritual difficulties.",
  },
  {
    icon: HelpingHand,
    title: "Financially Struggling",
    description:
      "Families facing financial hardship, unemployment and business difficulties.",
  },
];

const activities = [
  {
    number: "01",
    icon: Heart,
    title: "Prayer and Intercession",
    description:
      "Regular prayer for individuals, families, communities and nations.",
  },
  {
    number: "02",
    icon: Phone,
    title: "Prayer Tower Ministry",
    description:
      "Providing prayer support through personal contact, mobile calls, WhatsApp and online meetings.",
  },
  {
    number: "03",
    icon: BookOpen,
    title: "Spiritual Counselling",
    description:
      "Encouraging people through biblical teachings, prayer and spiritual guidance.",
  },
  {
    number: "04",
    icon: Cross,
    title: "Evangelism",
    description:
      "Sharing the Gospel of Jesus Christ and the message of salvation.",
  },
  {
    number: "05",
    icon: HeartPulse,
    title: "Healing and Deliverance Prayer",
    description:
      "Praying for those experiencing sickness, suffering and spiritual struggles.",
  },
  {
    number: "06",
    icon: Baby,
    title: "Baby Blessing Prayer",
    description:
      "Offering special prayer and encouragement to families longing for the gift of a child.",
  },
  {
    number: "07",
    icon: Users,
    title: "Follow-Up Ministry",
    description:
      "Maintaining spiritual fellowship through house visits, cottage prayer meetings, WhatsApp and Bible study.",
  },
  {
    number: "08",
    icon: GraduationCap,
    title: "Soul Winning and Discipleship",
    description:
      "Encouraging people to follow Jesus Christ and grow in Christian faith.",
  },
  {
    number: "09",
    icon: Church,
    title: "Church Planting",
    description:
      "Encouraging Christian fellowship, building churches and conducting Sunday School programmes.",
  },
  {
    number: "10",
    icon: HandHeart,
    title: "Love and Compassion Ministry",
    description:
      "Extending assistance, care and encouragement to poor, needy and disadvantaged people.",
  },
  {
    number: "11",
    icon: Globe,
    title: "Online Ministry",
    description:
      "Sharing God's Word through YouTube, Facebook, Instagram, WhatsApp and online prayer meetings.",
  },
];

const bibleVerses = [
  {
    reference: "MATTHEW 25:35–36",
    text: "For I was an hungred, and ye gave me meat: I was thirsty, and ye gave me drink: I was a stranger, and ye took me in: Naked, and ye clothed me: I was sick, and ye visited me: I was in prison, and ye came unto me.",
  },
  {
    reference: "ISAIAH 61:1",
    text: "The Spirit of the Lord GOD is upon me; because the LORD hath anointed me to preach good tidings unto the meek; he hath sent me to bind up the brokenhearted, to proclaim liberty to the captives, and the opening of the prison to them that are bound;",
  },
  {
    reference: "LUKE 4:18",
    text: "The Spirit of the Lord is upon me, because he hath anointed me to preach the gospel to the poor; he hath sent me to heal the brokenhearted, to preach deliverance to the captives, and recovering of sight to the blind, to set at liberty them that are bruised,",
  },
  {
    reference: "PSALM 147:3",
    text: "He healeth the broken in heart, and bindeth up their wounds.",
  },
  {
    reference: "PROVERBS 19:17",
    text: "He that hath pity upon the poor lendeth unto the LORD; and that which he hath given will he pay him again.",
  },
  {
    reference: "JAMES 1:27",
    text: "Pure religion and undefiled before God and the Father is this, To visit the fatherless and widows in their affliction, and to keep himself unspotted from the world.",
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
    <div className={`oa-heading ${light ? "oa-heading-light" : ""}`}>
      <span className="oa-eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
      <span className="oa-heading-line" />
    </div>
  );
}

function PhonePanel({ type, title, description, Icon }) {
  return (
    <div className={`oa-phone-panel ${type}`}>
      <div className="oa-phone-icon">
        <Icon size={27} />
      </div>

      <span className="oa-phone-label">AVAILABLE 24/7</span>
      <h3>{title}</h3>
      <p>{description}</p>

      <div className="oa-number-list">
        {prayerNumbers.map((number) => (
          <a
            href={
              type === "whatsapp"
                ? `https://wa.me/${number.replace("+", "")}`
                : `tel:${number}`
            }
            key={number}
          >
            <span>{number}</span>
            <ArrowRight size={16} />
          </a>
        ))}
      </div>
    </div>
  );
}

function OurActivities() {
  return (
    <main className="our-activities-page">
      {/* PAGE HERO */}
      <section className="oa-hero">
        <div className="oa-hero-overlay" />
        <div className="oa-hero-content">
          <span className="oa-hero-kicker">
            GOD'S FAMILY – THE UNIVERSAL FAMILY
          </span>
          <h1>Our Activities</h1>
          <p>Serving God by Serving His People</p>
          <div className="oa-hero-divider">
            <span />
            <Cross size={19} />
            <span />
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="oa-introduction section-padding">
        <div className="oa-intro-visual">
          <div className="oa-intro-image">
            <img src={aboutUsHero} alt="Pastor P. R. Pani" />
          </div>
          <div className="oa-intro-caption">
            <Cross size={22} />
            <span>Faith • Love • Care • Compassion</span>
          </div>
        </div>

        <div className="oa-intro-content">
          <span className="oa-eyebrow">WHO WE ARE</span>
          <h2>Introduction to God's Family Ministry</h2>

          <p>
            GOD’S FAMILY – The universal Family is a Christian ministry
            established with the desire to proclaim the love, truth, holiness,
            righteousness, compassion and salvation of Almighty God to the
            people and families of the world.
          </p>

          <p>
            Our ministry is founded upon the teachings of the Holy Bible and the
            example of love and compassion demonstrated by our Lord and Saviour
            Jesus Christ.
          </p>

          <p>
            We believe that every individual is precious before God and that we
            are called to love, pray for, care for and encourage one another.
          </p>

          <p>
            The Almighty God created humanity in His own image and likeness.
            Therefore, we desire to serve people without discrimination based on
            caste, creed, colour, nationality or social background.
          </p>

          <div className="oa-intro-highlight">
            <HeartHandshake size={25} />
            <span>
              Sharing God's love and compassion with people and families
              throughout the world.
            </span>
          </div>
        </div>
      </section>

      {/* HEART FOR SUFFERING PEOPLE */}
      <section className="oa-people-section section-padding">
        <div className="oa-container">
          <SectionHeading
            eyebrow="OUR HEART OF COMPASSION"
            title="Our Heart for the Suffering People"
            description="We desire to reach and encourage people and families who are suffering physically, emotionally, socially, financially and spiritually."
          />

          <div className="oa-people-grid">
            {peopleWeServe.map((person, index) => {
              const Icon = person.icon;

              return (
                <article className="oa-person-item" key={person.title}>
                  <div className="oa-person-number">
                    {String(index + 1).padStart(2, "0")}
                  </div>
                  <div className="oa-person-icon">
                    <Icon size={25} strokeWidth={1.7} />
                  </div>
                  <h3>{person.title}</h3>
                  <p>{person.description}</p>
                </article>
              );
            })}
          </div>

          <div className="oa-compassion-statement">
            <Heart size={25} />
            <p>
              Our desire is to bring encouragement, comfort and hope to those
              who feel forgotten or abandoned.
            </p>
          </div>
        </div>
      </section>

      {/* MINISTRY ACTIVITIES */}
      <section className="oa-activities-section section-padding">
        <div className="oa-container">
          <SectionHeading
            eyebrow="WHAT WE DO"
            title="Our Ministry Activities"
            description="Through the grace of God, we seek to carry out the following activities."
          />

          <div className="oa-activities-layout">
            <div className="oa-activities-feature">
              <div className="oa-feature-cross">
                <Cross size={48} />
              </div>
              <span>OUR DIVINE CALLING</span>
              <h3>Faith in Action. Love in Service.</h3>
              <p>
                Through prayer, evangelism, spiritual guidance and compassionate
                service, we desire to share the love of Jesus Christ with
                individuals and families.
              </p>
              <div className="oa-feature-verse">
                "SERVICE TO MANKIND IS SERVICE TO GOD."
              </div>
            </div>

            <div className="oa-activity-list">
              {activities.map((activity) => {
                const Icon = activity.icon;

                return (
                  <article className="oa-activity-row" key={activity.number}>
                    <span className="oa-activity-number">
                      {activity.number}
                    </span>
                    <div className="oa-activity-icon">
                      <Icon size={23} />
                    </div>
                    <div className="oa-activity-info">
                      <h3>{activity.title}</h3>
                      <p>{activity.description}</p>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* FOUNDER */}
      <section className="oa-founder-section section-padding">
        <div className="oa-founder-inner">
          <div className="oa-founder-image">
            <img
              src={pastorImage}
              alt="Pastor P. R. Pani, Founder and President"
            />
          </div>

          <div className="oa-founder-content">
            <span className="oa-eyebrow">OUR FOUNDER AND PRESIDENT</span>
            <h2>Pastor P. R. Pani</h2>
            <h3>Founder and President</h3>
            <span className="oa-founder-line" />
            <p>GOD’S FAMILY – The universal Family</p>
            <p>
              Through this ministry, we desire to serve God by serving His
              people and to share the love of Jesus Christ with individuals and
              families throughout the world.
            </p>
          </div>
        </div>
      </section>

      {/* OUR PURPOSE */}
      <section className="oa-purpose-section section-padding">
        <div className="oa-purpose-inner">
          <div className="oa-purpose-symbol">
            <Sparkles size={36} />
          </div>
          <span className="oa-eyebrow">WHY WE SERVE</span>
          <h2>Our Purpose</h2>
          <p>
            Our purpose is not merely to conduct prayer meetings or religious
            programmes. Our deeper desire is to encourage people to know the
            living God, experience the love of Jesus Christ, grow in holiness
            and righteousness, love one another and become a blessing to
            society.
          </p>
        </div>
      </section>

      {/* BIBLE VERSES */}
      <section className="oa-scripture-section section-padding">
        <div className="oa-container">
          <SectionHeading
            eyebrow="ROOTED IN THE WORD OF GOD"
            title="Holy Bible Verses – Serving the Needy"
            description="Our calling to serve others is founded upon the teachings of the Holy Bible."
          />

          <div className="oa-scripture-grid">
            {bibleVerses.map((verse, index) => (
              <article
                className={`oa-scripture-card ${
                  index === 0 || index === 5 ? "oa-scripture-featured" : ""
                }`}
                key={verse.reference}
              >
                <span className="oa-scripture-mark">“</span>
                <span className="oa-scripture-reference">
                  {verse.reference}
                </span>
                <p>{verse.text}</p>
                <span className="oa-scripture-number">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CombinedMinistryImages />

      {/* PRAYER SUPPORT */}
      <section className="oa-prayer-section section-padding">
        <div className="oa-container">
          <SectionHeading
            eyebrow="WE ARE HERE TO PRAY WITH YOU"
            title="24/7 Hours Prayer Help"
            description="You are welcome to contact us for prayer, encouragement and spiritual support."
          />

          <div className="oa-prayer-panels">
            <PhonePanel
              type="phone"
              title="Prayer Help Phone Number"
              description="Call us for personal prayer support and encouragement."
              Icon={Phone}
            />
            <PhonePanel
              type="whatsapp"
              title="Prayer Help WhatsApp Number"
              description="Connect with us through WhatsApp for prayer support."
              Icon={MessageCircle}
            />
          </div>
        </div>
      </section>

      {/* JOIN HANDS */}
      <section className="oa-join-section section-padding">
        <div className="oa-join-content">
          <span className="oa-eyebrow">BE A BLESSING</span>
          <h2>Join Hands with God's Family</h2>
          <p className="oa-join-greeting">Beloved Friends,</p>
          <p>
            We warmly invite you to become part of this ministry and participate
            in our mission of love, prayer, evangelism and compassion.
          </p>
          <p>
            Your prayers, encouragement, time, talents and voluntary financial
            contributions can help us reach more people and extend our ministry
            activities to needy families.
          </p>
          <p>
            Let us stand together for those who are suffering. Let us bring hope
            to the hopeless, encouragement to the discouraged and love to those
            who feel neglected.
          </p>

          <div className="oa-join-highlight">
            <HeartHandshake size={28} />
            <span>
              Your partnership can make a meaningful difference in the lives of
              many people.
            </span>
          </div>

          <p className="oa-join-blessing">
            May the Lord bless you for every act of kindness and generosity.
          </p>
        </div>
      </section>
      <VideoContainer
        title="Ministry Videos"
        categories={[requestedVideos.activities]}
        columns={3}
      />

      {/* FINAL CONTACT */}
      <section className="oa-final-contact">
        <div className="oa-final-contact-content">
          <Cross size={35} />
          <h2>Let Us Serve Together</h2>
          <p>
            Sharing the love of Jesus Christ through prayer, faith and
            compassionate service.
          </p>
          <div className="oa-final-founder">
            <strong>Pastor P. R. Pani</strong>
            <span>Founder and President</span>
            <span>GOD’S FAMILY – The universal Family</span>
          </div>
        </div>
      </section>
    </main>
  );
}

export default OurActivities;
