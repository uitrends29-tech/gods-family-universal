import {
  ArrowRight,
  BookOpen,
  Heart,
  HandHeart,
  Church,
  Globe,
  Users,
  Baby,
  HeartPulse,
  MessageCircle,
  Home,
  HelpingHand,
  ShieldCheck,
  Cross,
  BookMarked,
  Video,
  Hospital,
  Sprout,
  Handshake,
  HeartHandshake,
  Flower2,
  Send,
  Sparkles,
} from "lucide-react";
import { Link } from "react-router-dom";
import "../../styles/pages/multiple-ministries/multiple-ministries-page.css";
import SEO from "../../components/common/SEO";

const ministries = [
  {
    number: "01",
    title: "24/7 PRAYER MINISTRY",
    description:
      "Continuous prayer, intercession and spiritual support for individuals, families and nations.",
    icon: MessageCircle,
    category: "PRAYER & SPIRITUAL SUPPORT",
  },
  {
    number: "02",
    title: "FASTING PRAYER MINISTRY",
    description:
      "Special fasting prayers for Divine Healing, Family Blessings, Deliverance, Peace and Spiritual Growth.",
    icon: Heart,
    category: "PRAYER & SPIRITUAL SUPPORT",
  },
  {
    number: "03",
    title: "ONLINE PRAYER TOWER",
    description:
      "Online prayer meetings, personal prayer requests, telephone prayer support and counselling through digital platforms.",
    icon: Video,
    category: "PRAYER & SPIRITUAL SUPPORT",
  },
  {
    number: "04",
    title: "HEALING AND DELIVERANCE MINISTRY",
    description:
      "Praying for the sick, suffering, broken-hearted and spiritually troubled, seeking God's healing grace, comfort and freedom.",
    icon: HeartPulse,
    category: "PRAYER & SPIRITUAL SUPPORT",
  },
  {
    number: "05",
    title: "BABY BLESSING MINISTRY",
    description:
      "Special prayers and spiritual encouragement for childless couples longing for the gift of a child.",
    icon: Baby,
    category: "FAMILY & CHILDREN",
  },
  {
    number: "06",
    title: "EVANGELISM MINISTRY",
    description:
      "Spreading the Gospel of Jesus Christ through personal witnessing, village outreach, street evangelism and Gospel literature.",
    icon: Cross,
    category: "GOSPEL & DISCIPLESHIP",
  },
  {
    number: "07",
    title: "LOVE AND COMPASSION MINISTRY",
    description:
      "Extending love, care and practical assistance to blind people, physically challenged individuals, leprosy-affected people, beggars, widows, orphans and destitute families.",
    icon: HandHeart,
    category: "LOVE & HUMANITARIAN SERVICE",
  },
  {
    number: "08",
    title: "CHILDREN AND ORPHAN CARE MINISTRY",
    description:
      "Supporting orphaned, fatherless, motherless and underprivileged children through love, encouragement, education-related assistance and care.",
    icon: Users,
    category: "FAMILY & CHILDREN",
  },
  {
    number: "09",
    title: "PRAYER AND COUNSELLING MINISTRY",
    description:
      "Providing Biblical encouragement, spiritual guidance, family prayer and counselling for individuals and families facing difficult circumstances.",
    icon: HeartHandshake,
    category: "PRAYER & SPIRITUAL SUPPORT",
  },
  {
    number: "10",
    title: "FOLLOW-UP MINISTRY",
    description:
      "House visits, cottage prayer meetings, personal encouragement, WhatsApp follow-up and Bible study.",
    icon: Home,
    category: "GOSPEL & DISCIPLESHIP",
  },
  {
    number: "11",
    title: "SOUL-WINNING MINISTRY",
    description:
      "Sharing the message of salvation, encouraging repentance and faith in Jesus Christ, and conducting baptism programmes.",
    icon: Sprout,
    category: "GOSPEL & DISCIPLESHIP",
  },
  {
    number: "12",
    title: "DISCIPLESHIP MINISTRY",
    description:
      "Teaching God's Word, strengthening believers and encouraging spiritual maturity and Christian living.",
    icon: BookOpen,
    category: "GOSPEL & DISCIPLESHIP",
  },
  {
    number: "13",
    title: "CHURCH PLANTING MINISTRY",
    description:
      "Establishing and strengthening local fellowships, building churches and conducting Sunday School programmes.",
    icon: Church,
    category: "GOSPEL & DISCIPLESHIP",
  },
  {
    number: "14",
    title: "VILLAGE AND RURAL MINISTRY",
    description:
      "Reaching unreached villages, poor communities and neglected people with the Gospel, prayer and humanitarian compassion.",
    icon: Globe,
    category: "LOVE & HUMANITARIAN SERVICE",
  },
  {
    number: "15",
    title: "HOSPITAL AND PRISON MINISTRY",
    description:
      "Visiting and praying for patients, prisoners and suffering people, offering encouragement and hope.",
    icon: Hospital,
    category: "LOVE & HUMANITARIAN SERVICE",
  },
  {
    number: "16",
    title: "WOMEN AND FAMILY MINISTRY",
    description:
      "Encouraging women, married couples and families through prayer, fellowship, Biblical teaching and spiritual guidance.",
    icon: HeartHandshake,
    category: "FAMILY & CHILDREN",
  },
  {
    number: "17",
    title: "MEDIA AND INTERNET MINISTRY",
    description:
      "Sharing Gospel messages, Bible teachings, testimonies, prayer programmes and spiritual encouragement through YouTube, Facebook, Instagram, websites and other digital platforms.",
    icon: Video,
    category: "MEDIA & COMMUNICATION",
  },
  {
    number: "18",
    title: "GOSPEL LITERATURE MINISTRY",
    description:
      "Distributing Christian books, Bible literature, Gospel tracts and spiritual materials.",
    icon: BookMarked,
    category: "GOSPEL & DISCIPLESHIP",
  },
  {
    number: "19",
    title: "ONLINE FELLOWSHIP MINISTRY",
    description:
      "Conducting online prayer meetings, Bible studies, spiritual gatherings and fellowship programmes through Zoom and Google Meet.",
    icon: Users,
    category: "MEDIA & COMMUNICATION",
  },
  {
    number: "20",
    title: "SPECIAL CHARITABLE AND SOCIAL SERVICE MINISTRY",
    description:
      "Reaching the poor, needy, helpless, neglected and downtrodden through charitable assistance and humanitarian service.",
    icon: HelpingHand,
    category: "LOVE & HUMANITARIAN SERVICE",
  },
];

const ministryCategories = [
  "ALL MINISTRIES",
  "PRAYER & SPIRITUAL SUPPORT",
  "FAMILY & CHILDREN",
  "GOSPEL & DISCIPLESHIP",
  "LOVE & HUMANITARIAN SERVICE",
  "MEDIA & COMMUNICATION",
];

const participationRoles = [
  {
    icon: MessageCircle,
    title: "PRAYER PARTNER",
    description:
      "Stand with us in prayer for individuals, families and nations.",
  },
  {
    icon: HandHeart,
    title: "VOLUNTEER",
    description: "Offer your time and service to support ministry activities.",
  },
  {
    icon: Users,
    title: "MEMBER",
    description: "Become part of our ministry fellowship and activities.",
  },
  {
    icon: Heart,
    title: "SPONSOR",
    description: "Help support ministry activities and humanitarian needs.",
  },
  {
    icon: Handshake,
    title: "SUPPORTER",
    description: "Encourage and strengthen the work through your support.",
  },
];

function MinistryCard({ ministry }) {
  const Icon = ministry.icon;

  return (
    <article className="mm-card">
      <div className="mm-card-top">
        <span className="mm-card-number">{ministry.number}</span>
        <span className="mm-card-icon">
          <Icon size={25} strokeWidth={1.7} />
        </span>
      </div>

      <span className="mm-card-category">{ministry.category}</span>
      <h3>{ministry.title}</h3>
      <p>{ministry.description}</p>

      <div className="mm-card-bottom">
        <span>GOD’S FAMILY MINISTRY</span>
        <span className="mm-card-line" />
      </div>
    </article>
  );
}

export default function MultipleMinistries() {
  return (
    <>
      <SEO
        title="Our Ministries"
        description="Explore the various Christian ministries of GOD'S FAMILY INDIA, serving communities through prayer, evangelism, compassion and God's love."
        path="/ministries"
      />
      <main className="multiple-ministries-page">
        {/* Hero */}
        <section className="mm-hero">
          <div className="mm-hero-pattern" />
          <div className="mm-hero-content">
            <span className="mm-hero-eyebrow">
              GOD’S FAMILY – THE UNIVERSAL FAMILY
            </span>

            <div className="mm-hero-emblem">
              <HandHeart size={39} strokeWidth={1.5} />
              <span />
            </div>

            <h1>MULTIPLE MINISTRIES</h1>

            <div className="mm-hero-divider">
              <span />
              <Sparkles size={16} />
              <span />
            </div>

            <p>
              Serving Almighty God by Serving His People Through Love, Care,
              Compassion and the Gospel of Jesus Christ.
            </p>

            <a href="#mm-ministries" className="mm-hero-button">
              Explore Our Ministries <ArrowRight size={17} />
            </a>
          </div>

          <div className="mm-hero-bottom">
            <span>20 MINISTRY ACTIVITIES</span>
            <span className="mm-hero-bottom-dot" />
            <span>ONE VISION</span>
            <span className="mm-hero-bottom-dot" />
            <span>ONE FAMILY</span>
          </div>
        </section>

        {/* Introduction */}
        <section className="mm-introduction">
          <div className="mm-intro-container">
            <div className="mm-intro-accent">
              <span>OUR CALLING</span>
              <div className="mm-intro-accent-line" />
              <HeartHandshake size={48} strokeWidth={1.4} />
              <strong>LOVE · CARE · COMPASSION</strong>
            </div>

            <div className="mm-intro-content">
              <span className="mm-kicker">A MINISTRY OF SERVICE</span>
              <h2>GOD’S FAMILY – The Universal Family</h2>

              <p className="mm-intro-greeting">
                Respected and Beloved in Christ,
                <br />
                Warm greetings in the Wonderful Name of our Lord Jesus Christ!
              </p>

              <p>
                GOD’S FAMILY MINISTRY is committed to serving Almighty God by
                serving His people through various spiritual, humanitarian,
                social and charitable ministries. With a vision to proclaim the
                Gospel of Jesus Christ and extend God's Love, Care and
                Compassion to suffering individuals and families throughout the
                world, we undertake multiple ministry activities according to
                God's calling and guidance.
              </p>

              <p>
                Our mission is to bring <strong>HOPE</strong> to the hopeless,
                <strong> COMFORT</strong> to the broken-hearted,
                <strong> LOVE</strong> to the neglected,
                <strong> HELP</strong> to the needy and the
                <strong> MESSAGE OF SALVATION</strong> to all people.
              </p>
            </div>
          </div>
        </section>

        {/* Mission statement strip */}
        <section className="mm-mission-strip">
          <div className="mm-mission-inner">
            <div>
              <span>OUR PURPOSE</span>
              <h2>One Ministry, Many Ways to Serve</h2>
            </div>
            <div className="mm-mission-words">
              <span>HOPE</span>
              <span>COMFORT</span>
              <span>LOVE</span>
              <span>HELP</span>
              <span>SALVATION</span>
            </div>
          </div>
        </section>

        {/* Ministries directory */}
        <section className="mm-ministries-section" id="mm-ministries">
          <div className="mm-container">
            <div className="mm-section-heading">
              <span className="mm-kicker">OUR CALLING IN ACTION</span>
              <h2>OUR MULTIPLE MINISTRIES AND ACTIVITIES</h2>
              <p>
                Through these ministries, we seek to share the love of Jesus
                Christ and serve people from every walk of life.
              </p>
              <div className="mm-heading-decoration">
                <span />
                <Heart size={15} fill="currentColor" />
                <span />
              </div>
            </div>

            <div className="mm-category-label">
              <span>OUR MINISTRY DIRECTORY</span>
              <span>20 MINISTRIES</span>
            </div>

            <div className="mm-ministry-grid">
              {ministries.map((ministry) => (
                <MinistryCard key={ministry.number} ministry={ministry} />
              ))}
            </div>
          </div>
        </section>

        {/* Invitation */}
        <section className="mm-invitation">
          <div className="mm-invitation-decoration mm-invitation-decoration-one" />
          <div className="mm-invitation-decoration mm-invitation-decoration-two" />

          <div className="mm-invitation-inner">
            <div className="mm-invitation-icon">
              <Handshake size={39} />
            </div>

            <span className="mm-invitation-kicker">
              YOUR PARTICIPATION MATTERS
            </span>
            <h2>JOIN HANDS WITH US – BECOME A BLESSING!</h2>

            <p className="mm-invitation-greeting">
              Dear Beloved Friends, Brothers and Sisters in Christ,
            </p>

            <p>
              We warmly invite you to become a part of these wonderful
              ministries. Your prayers, participation, voluntary service,
              encouragement and generous support can help us reach more
              suffering people and families.
            </p>

            <p>
              Kindly join us as a Prayer Partner, Volunteer, Member, Sponsor or
              Supporter. Together, let us serve humanity with the love of Jesus
              Christ and bring hope to those who desperately need it.
            </p>

            <div className="mm-service-quote">
              <span>“</span>
              <strong>SERVICE TO MANKIND IS SERVICE TO GOD.</strong>
              <span>”</span>
            </div>

            <p className="mm-invitation-closing">
              Let us pray together, serve together, love together and become a
              blessing to the whole world!
            </p>
          </div>
        </section>

        {/* Participation roles */}
        <section className="mm-participation">
          <div className="mm-container">
            <div className="mm-section-heading">
              <span className="mm-kicker">BE A PART OF THE MISSION</span>
              <h2>HOW YOU CAN JOIN HANDS WITH US</h2>
              <p>
                Your prayers, time, encouragement and support can make a
                meaningful difference.
              </p>
            </div>

            <div className="mm-participation-grid">
              {participationRoles.map((role) => {
                const Icon = role.icon;

                return (
                  <article className="mm-participation-card" key={role.title}>
                    <div className="mm-participation-icon">
                      <Icon size={27} />
                    </div>
                    <h3>{role.title}</h3>
                    <p>{role.description}</p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Contact */}
        <section className="mm-contact">
          <div className="mm-container mm-contact-inner">
            <div className="mm-contact-icon">
              <MessageCircle size={31} />
            </div>

            <div className="mm-contact-content">
              <span>WE WELCOME YOUR CONNECTION</span>
              <h2>CONNECT WITH GOD’S FAMILY MINISTRY</h2>
              <p>
                For Prayer Requests, Ministry Participation and Support, kindly
                contact GOD’S FAMILY MINISTRY, Vellore, Tamil Nadu, India.
              </p>
            </div>

            <Link to="/contact" className="mm-contact-button">
              Contact Us <ArrowRight size={17} />
            </Link>
          </div>
        </section>

        {/* Founder closing */}
        <section className="mm-closing">
          <div className="mm-closing-inner">
            <div className="mm-closing-symbol">
              <Cross size={30} />
            </div>

            <h2>MAY ALMIGHTY GOD BLESS YOU AND YOUR FAMILY ABUNDANTLY!</h2>

            <span className="mm-closing-amen">AMEN.</span>

            <div className="mm-closing-divider" />

            <p className="mm-founder-name">Pastor P. R. Pani</p>
            <p className="mm-founder-role">Founder Cum President</p>
            <p className="mm-founder-ministry">
              GOD’S FAMILY – The Universal Family
            </p>

            <div className="mm-closing-tagline">
              <Heart size={16} fill="currentColor" />
              <span>Serving God by Serving His People.</span>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
