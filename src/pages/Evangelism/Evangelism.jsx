
import {
  ArrowRight,
  BookOpen,
  Globe2,
  Heart,
  HeartHandshake,
  MapPin,
  MessageCircle,
  Megaphone,
  Radio,
  Send,
  ShieldCheck,
  Users,
  Cross,
  HandHeart,
  Phone,
  Quote,
  Sprout,
  Church,
  BookMarked,
  Share2,
} from "lucide-react";

import { Link } from "react-router-dom";
import "../../styles/pages/evangelism/evangelism-main.css";

const prayerNumbers = [
  "+918754054789",
  "+919677486631",
  "+918124013328",
  "+918754685724",
];

const activities = [
  {
    number: "01",
    icon: MapPin,
    title: "Village Ministry",
    subtitle: "Outreach Ministries",
    description:
      "We reach villages and rural communities to share the Gospel of Jesus Christ, conduct prayer gatherings, encourage families and bring spiritual hope to people who have limited opportunities to hear the Word of God.",
  },
  {
    number: "02",
    icon: BookMarked,
    title: "Gospel Literature Ministry",
    subtitle: "Gospel Tracts Distribution on Streets",
    description:
      "We distribute Gospel tracts and Christian literature in streets, public places, villages and communities to introduce people to the saving love of Jesus Christ and encourage them to read and understand the Word of God.",
  },
  {
    number: "03",
    icon: Radio,
    title: "Social Media Ministry",
    subtitle: "Sharing the Gospel Across the World",
    description:
      "We use digital platforms such as YouTube, Facebook, Instagram, WhatsApp and email to share Bible teachings, Gospel messages, testimonies, prayers and spiritual encouragement with people across the world.",
  },
];

const commitments = [
  "Proclaiming the Gospel of Jesus Christ with love, humility and sincerity.",
  "Reaching unreached villages and communities.",
  "Sharing the message of salvation and eternal life.",
  "Distributing Gospel literature and Christian messages.",
  "Using digital media to spread the Word of God.",
  "Praying for people and families who need spiritual guidance.",
  "Encouraging believers to grow in faith and become witnesses for Christ.",
  "Serving every person with love, compassion and respect.",
];

const scriptures = [
  {
    reference: "MARK 16:15 (KJV)",
    verse:
      "And he said unto them, Go ye into all the world, and preach the gospel to every creature.",
  },
  {
    reference: "MATTHEW 28:19–20 (KJV)",
    verse:
      "Go ye therefore, and teach all nations, baptizing them in the name of the Father, and of the Son, and of the Holy Ghost: Teaching them to observe all things whatsoever I have commanded you: and, lo, I am with you alway, even unto the end of the world. Amen.",
  },
  {
    reference: "ACTS 1:8 (KJV)",
    verse:
      "But ye shall receive power, after that the Holy Ghost is come upon you: and ye shall be witnesses unto me both in Jerusalem, and in all Judaea, and in Samaria, and unto the uttermost part of the earth.",
  },
  {
    reference: "ROMANS 1:16 (KJV)",
    verse:
      "For I am not ashamed of the gospel of Christ: for it is the power of God unto salvation to every one that believeth; to the Jew first, and also to the Greek.",
  },
  {
    reference: "ROMANS 10:14–15 (KJV)",
    verse:
      "How then shall they call on him in whom they have not believed? and how shall they believe in him of whom they have not heard? and how shall they hear without a preacher? And how shall they preach, except they be sent? as it is written, How beautiful are the feet of them that preach the gospel of peace, and bring glad tidings of good things!",
  },
  {
    reference: "MATTHEW 5:16 (KJV)",
    verse:
      "Let your light so shine before men, that they may see your good works, and glorify your Father which is in heaven.",
  },
  {
    reference: "ISAIAH 52:7 (KJV)",
    verse:
      "How beautiful upon the mountains are the feet of him that bringeth good tidings, that publisheth peace; that bringeth good tidings of good, that publisheth salvation; that saith unto Zion, Thy God reigneth!",
  },
  {
    reference: "2 TIMOTHY 4:2 (KJV)",
    verse:
      "Preach the word; be instant in season, out of season; reprove, rebuke, exhort with all longsuffering and doctrine.",
  },
];

const subMinistries = [
  {
    title: "Follow Up",
    path: "/evangelism/follow-up",
    icon: HeartHandshake,
    text: "Caring for people and encouraging them in their journey of faith.",
  },
  {
    title: "Baptism",
    path: "/evangelism/baptism",
    icon: Cross,
    text: "Guiding believers in understanding and taking the step of baptism.",
  },
  {
    title: "Soul Winning",
    path: "/evangelism/soul-winning",
    icon: Users,
    text: "Sharing the message of salvation and reaching people for Christ.",
  },
  {
    title: "Discipleship",
    path: "/evangelism/discipleship",
    icon: BookOpen,
    text: "Encouraging believers to grow in the Word and follow Jesus.",
  },
  {
    title: "Church Planting",
    path: "/evangelism/church-planting",
    icon: Church,
    text: "Building communities of faith where people can worship and grow.",
  },
];

function Evangelism() {
  return (
    <main className="evangelism-page">
      {/* HERO */}
      <section className="evangelism-hero">
        <div className="evangelism-hero-pattern"></div>

        <div className="evangelism-hero-content">
          <span className="evangelism-eyebrow">
            <Globe2 size={17} />
            GOD’S FAMILY – THE UNIVERSAL FAMILY
          </span>

          <h1>
            Sharing the Love of
            <span> Jesus Christ</span>
            with the World
          </h1>

          <div className="evangelism-hero-divider">
            <span></span>
            <Cross size={21} />
            <span></span>
          </div>

          <blockquote>
            “GO YE INTO ALL THE WORLD, AND PREACH THE GOSPEL TO EVERY
            CREATURE.”
          </blockquote>

          <p className="evangelism-hero-reference">MARK 16:15 (KJV)</p>

          <a href="#evangelism-introduction" className="evangelism-hero-link">
            Discover Our Ministry <ArrowRight size={18} />
          </a>
        </div>

        {/* <div className="evangelism-hero-side-text">
          PROCLAIMING CHRIST · SHARING HOPE · WINNING SOULS
        </div> */}
      </section>

      {/* INTRODUCTION */}
      <section
        className="evangelism-introduction evangelism-section"
        id="evangelism-introduction"
      >
        <div className="evangelism-intro-label">
          <span>OUR CALLING</span>
          <div></div>
        </div>

        <div className="evangelism-intro-grid">
          <div className="evangelism-intro-heading">
            <span className="evangelism-small-heading">THE EVANGELISM MINISTRY</span>
            <h2>
              Carrying the
              <em> Good News</em>
              to Every Heart
            </h2>
            <div className="evangelism-heading-line"></div>
            <p className="evangelism-intro-highlight">
              Every person deserves an opportunity to hear about the
              unconditional love, saving grace, mercy and forgiveness of Jesus
              Christ.
            </p>
          </div>

          <div className="evangelism-intro-copy">
            <p>
              The Evangelism Ministry of GOD’S FAMILY – The universal Family is
              dedicated to sharing the Good News of our Lord and Saviour Jesus
              Christ with people everywhere. We believe that the Gospel is the
              power of God unto salvation and that every person deserves an
              opportunity to hear about the unconditional love, saving grace,
              mercy and forgiveness of Jesus Christ.
            </p>

            <p>
              Our heartfelt desire is to reach unreached villages, forgotten
              communities, poor and needy families, children, youth and people
              from every walk of life with the message of salvation. We desire
              to bring hope to the hopeless, comfort to the broken-hearted,
              encouragement to the discouraged and the light of Christ to those
              living in spiritual darkness.
            </p>

            <p>
              Evangelism is not merely an activity; it is a divine calling and
              a responsibility entrusted to every believer. We are committed to
              proclaiming the Gospel through personal outreach, village
              evangelism, Gospel literature distribution, social media and
              other available opportunities.
            </p>
          </div>
        </div>
      </section>

      {/* VISION */}
      <section className="evangelism-vision-section">
        <div className="evangelism-vision-inner">
          <div className="evangelism-vision-icon">
            <Globe2 size={39} strokeWidth={1.4} />
          </div>

          <div className="evangelism-vision-content">
            <span>OUR VISION FOR EVANGELISM</span>
            <h2>A Message of Hope for Every Family and Community</h2>
            <p>
              Our vision is to make the love and message of Jesus Christ known
              to every family, village, town and community. We earnestly desire
              to see people experience salvation, receive forgiveness of sins,
              grow in faith and become faithful followers of Jesus Christ.
            </p>

            <div className="evangelism-vision-belief">
              <Heart size={19} />
              <strong>
                No person is too poor to be loved, no village is too distant to
                be reached, and no soul is beyond the saving grace of God.
              </strong>
            </div>
          </div>
        </div>
      </section>

      {/* ACTIVITIES */}
      <section className="evangelism-activities evangelism-section">
        <div className="evangelism-section-heading">
          <span>WHAT WE DO</span>
          <h2>Our Main Evangelism Activities</h2>
          <p>
            Sharing the Gospel through outreach, Christian literature and
            digital communication.
          </p>
        </div>

        <div className="evangelism-activity-grid">
          {activities.map((activity) => {
            const Icon = activity.icon;

            return (
              <article className="evangelism-activity-card" key={activity.number}>
                <div className="evangelism-activity-top">
                  <span>{activity.number}</span>
                  <div className="evangelism-activity-icon">
                    <Icon size={27} strokeWidth={1.6} />
                  </div>
                </div>

                <h3>{activity.title}</h3>
                <span className="evangelism-activity-subtitle">
                  {activity.subtitle}
                </span>
                <p>{activity.description}</p>
                <div className="evangelism-card-bottom-line"></div>
              </article>
            );
          })}
        </div>
      </section>

      {/* COMMITMENT */}
      <section className="evangelism-commitment-section">
        <div className="evangelism-commitment-inner">
          <div className="evangelism-commitment-heading">
            <span>OUR PROMISE AND PURPOSE</span>
            <h2>Our Commitment</h2>
            <p>
              We are committed to serving people and sharing the message of
              Christ with sincerity, compassion and faithfulness.
            </p>
            <div className="evangelism-commitment-symbol">
              <HandHeart size={47} strokeWidth={1.2} />
            </div>
          </div>

          <div className="evangelism-commitment-list">
            {commitments.map((item, index) => (
              <div className="evangelism-commitment-item" key={item}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <p>{item}</p>
                <ShieldCheck size={19} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRAYER SUPPORT */}
      <section className="evangelism-prayer-support">
        <div className="evangelism-prayer-support-inner">
          <div className="evangelism-prayer-support-icon">
            <Phone size={30} />
          </div>

          <div className="evangelism-prayer-support-copy">
            <span>WE ARE HERE TO PRAY WITH YOU</span>
            <h2>Phone Call Prayer Support</h2>
            <p>
              If you need prayer, encouragement or spiritual guidance, please
              contact us through the following numbers.
            </p>
          </div>

          <div className="evangelism-prayer-numbers">
            {prayerNumbers.map((number) => (
              <a href={`tel:${number}`} key={number}>
                <Phone size={15} />
                {number}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* BIBLE FOUNDATION */}
      <section className="evangelism-scripture-section evangelism-section">
        <div className="evangelism-scripture-heading">
          <div className="evangelism-scripture-icon">
            <BookOpen size={30} />
          </div>
          <span>GOD’S WORD IS OUR FOUNDATION</span>
          <h2>The Holy Bible – Our Foundation for Evangelism</h2>
          <p>
            The Word of God guides our calling, strengthens our faith and
            reminds us of the Great Commission entrusted to believers.
          </p>
        </div>

        <div className="evangelism-scripture-grid">
          {scriptures.map((scripture, index) => (
            <article
              className={`evangelism-scripture-card ${
                index === 1 || index === 4 ? "evangelism-scripture-wide" : ""
              }`}
              key={scripture.reference}
            >
              <span className="evangelism-scripture-number">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3>{scripture.reference}</h3>
              <p>“{scripture.verse}”</p>
            </article>
          ))}
        </div>
      </section>

      {/* SUB MINISTRIES */}
      <section className="evangelism-subministries">
        <div className="evangelism-subministries-heading">
          <span>GROWING AND REACHING TOGETHER</span>
          <h2>Evangelism Ministry Areas</h2>
          <p>
            Explore the different areas through which we seek to guide, serve
            and strengthen people in their walk with Christ.
          </p>
        </div>

        <div className="evangelism-subministries-grid">
          {subMinistries.map((item) => {
            const Icon = item.icon;

            return (
              <Link
                to={item.path}
                className="evangelism-subministry-card"
                key={item.path}
              >
                <div className="evangelism-subministry-icon">
                  <Icon size={25} />
                </div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
                <span className="evangelism-subministry-link">
                  Explore Ministry <ArrowRight size={16} />
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* GREAT COMMISSION INVITATION */}
      <section className="evangelism-invitation-section">
        <div className="evangelism-invitation-decoration evangelism-invitation-decoration-one"></div>
        <div className="evangelism-invitation-decoration evangelism-invitation-decoration-two"></div>

        <div className="evangelism-invitation-content">
          <span className="evangelism-invitation-label">
            <Megaphone size={17} />
            THE GREAT COMMISSION
          </span>

          <h2>Become a Part of This Great Commission</h2>

          <p>
            Dear friends in Christ, the harvest truly is plentiful, and there
            are countless people who need to hear the message of God&apos;s love
            and salvation. You can become a part of this blessed mission through
            your prayers, encouragement, participation and voluntary financial
            support.
          </p>

          <p>
            We warmly invite churches, pastors, evangelists, prayer partners,
            Christian organizations and all believers to join hands with
            GOD’S FAMILY MINISTRY in reaching people with the Gospel of Jesus
            Christ.
          </p>

          <div className="evangelism-invitation-points">
            <div>
              <HeartHandshake size={22} />
              <p>
                Your prayers can strengthen this ministry. Your participation
                can help reach another village.
              </p>
            </div>
            <div>
              <BookOpen size={22} />
              <p>
                Your support can help us distribute Gospel literature and share
                the Word of God with more people.
              </p>
            </div>
          </div>

          <p>
            If God places this ministry in your heart, kindly stand with us and
            support this mission according to your willingness and ability.
            Every prayer, every act of kindness and every contribution made
            with a cheerful heart is deeply appreciated.
          </p>

          <div className="evangelism-invitation-motto">
            “SERVING GOD BY SERVING HIS PEOPLE.”
          </div>

          <h3>
            WE LOVE, WE CARE, WE SHARE AND WE PRAY FOR THE FAMILIES OF THE
            WORLD.
          </h3>

          <p className="evangelism-closing-prayer">
            May the name of our Lord Jesus Christ be glorified through every
            soul reached, every heart touched and every life transformed by the
            power of the Gospel.
          </p>

          <div className="evangelism-founder-signature">
            <span>With prayers and blessings,</span>
            <strong>Pastor P. R. Pani</strong>
            <span>Founder Cum President</span>
            <span>GOD’S FAMILY – The universal Family</span>
          </div>

          <div className="evangelism-final-line">
            <Send size={18} />
            Proclaiming Christ, Sharing Hope and Winning Souls for His Kingdom.
          </div>
        </div>
      </section>
    </main>
  );
}

export default Evangelism;
