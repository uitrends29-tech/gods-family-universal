
import {
  ArrowRight,
  Baby,
  BookOpen,
  Heart,
  HeartHandshake,
  Home,
  Mail,
  MessageCircle,
  Phone,
  ShieldCheck,
  Sparkles,
  Users,
  HandHeart,
  Cross,
  Quote,
} from "lucide-react";

import "../../styles/pages/blessings/blessings-page.css";
import SEO from "../../components/common/SEO";

const whatsappNumbers = [
  { label: "+91 8754 054789", number: "918754054789" },
  { label: "+91 9677 486631", number: "919677486631" },
  { label: "+91 8124 013328", number: "918124013328" },
  { label: "+91 8754 685724", number: "918754685724" },
];

const blessings = [
  {
    number: "01",
    title: "BABY BLESSING",
    subtitle: "THE PRECIOUS GIFT OF A CHILD",
    icon: Baby,
    description:
      "We specially pray for married couples who are longing to become parents and are waiting for the precious gift of a child. We understand that childlessness can bring emotional pain, disappointment, social pressure and many unanswered questions. We lovingly invite such couples to share their prayer requests with us. Through personal prayer, intercession and fasting prayers, we seek God’s mercy, comfort, strength and blessing upon their lives.",
  },
  {
    number: "02",
    title: "CHILDREN BLESSING",
    subtitle: "PRAYING FOR OUR CHILDREN'S PRESENT AND FUTURE",
    icon: Users,
    description:
      "Children are precious gifts entrusted to parents by God. We pray for their good health, protection, wisdom, understanding, education, talents, spiritual growth, good character and bright future. We also pray for children facing sickness, emotional difficulties, fear, harmful influences, educational challenges and other struggles. Our desire is to see every child grow in the knowledge, love and grace of God.",
  },
  {
    number: "03",
    title: "FAMILY BLESSINGS",
    subtitle: "PRAYING FOR PEACE, UNITY AND PROSPERITY",
    icon: Home,
    description:
      "Families are precious gifts from God, but many households face difficult seasons. Misunderstandings, quarrels, financial struggles, sickness, addictions, separation, fear and other problems can disturb family peace. We pray for God’s guidance, healing, forgiveness, reconciliation, provision, protection, unity and spiritual growth in every family.",
  },
];

const scriptures = [
  {
    reference: "Genesis 1:28",
    text: "And God blessed them, and God said unto them, Be fruitful, and multiply, and replenish the earth, and subdue it: and have dominion over the fish of the sea, and over the fowl of the air, and over every living thing that moveth upon the earth.",
  },
  {
    reference: "Psalm 23:1",
    text: "The LORD is my shepherd; I shall not want.",
  },
  {
    reference: "Psalm 34:17",
    text: "The righteous cry, and the LORD heareth, and delivereth them out of all their troubles.",
  },
  {
    reference: "Jeremiah 29:11",
    text: "For I know the thoughts that I think toward you, saith the LORD, thoughts of peace, and not of evil, to give you an expected end.",
  },
  {
    reference: "Philippians 4:6–7",
    text: "Be careful for nothing; but in every thing by prayer and supplication with thanksgiving let your requests be made known unto God. And the peace of God, which passeth all understanding, shall keep your hearts and minds through Christ Jesus.",
  },
  {
    reference: "James 1:5",
    text: "If any of you lack wisdom, let him ask of God, that giveth to all men liberally, and upbraideth not; and it shall be given him.",
  },
  {
    reference: "Numbers 6:24–26",
    text: "The LORD bless thee, and keep thee: The LORD make his face shine upon thee, and be gracious unto thee: The LORD lift up his countenance upon thee, and give thee peace.",
  },
  {
    reference: "Matthew 19:26",
    text: "But Jesus beheld them, and said unto them, With men this is impossible; but with God all things are possible.",
  },
  {
    reference: "Psalm 128:1–2",
    text: "Blessed is every one that feareth the LORD; that walketh in his ways. For thou shalt eat the labour of thine hands: happy shalt thou be, and it shall be well with thee.",
  },
];

function BlessingsWhatsAppLinks() {
  return (
    <div className="blessing-whatsapp-links">
      {whatsappNumbers.map((item) => (
        <a
          key={item.number}
          href={`https://wa.me/${item.number}?text=${encodeURIComponent(
            "Greetings GOD’S FAMILY MINISTRY, I would like to request prayers and blessings for my family."
          )}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          <MessageCircle size={17} />
          <span>{item.label}</span>
          <ArrowRight size={15} />
        </a>
      ))}
    </div>
  );
}

function BlessingsPrayerContact({ light = false }) {
  return (
    <section
      className={`blessing-prayer-contact ${
        light ? "blessing-prayer-contact-light" : ""
      }`}
    >
      <div className="blessing-prayer-contact-inner">
        <div className="blessing-prayer-contact-heading">
          <span className="blessing-eyebrow">WE ARE HERE TO PRAY WITH YOU</span>
          <h2>Prayer and Blessings Contact</h2>
          <p>
            Share your prayer requests with us. We warmly welcome you to
            contact GOD’S FAMILY MINISTRY.
          </p>
        </div>

        <div className="blessing-contact-columns">
          <div className="blessing-contact-column">
            <div className="blessing-contact-icon">
              <MessageCircle />
            </div>
            <div>
              <h3>Prayer and Blessings WhatsApp Number</h3>
              <BlessingsWhatsAppLinks />
            </div>
          </div>

          <div className="blessing-contact-column">
            <div className="blessing-contact-icon">
              <Phone />
            </div>
            <div>
              <h3>Prayer and Blessings Phone Number</h3>
              <BlessingsWhatsAppLinks />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Blessings() {
  return (
    <>
    <SEO
  title="Blessings Ministry"
  description="Explore the blessings ministry of GOD'S FAMILY INDIA, offering prayer support and spiritual encouragement for individuals and families."
  path="/blessings"
/>
    <main className="blessings-page">
      {/* HERO SECTION */}
      <section className="blessings-hero">
        <div className="blessings-hero-decoration blessings-hero-decoration-one" />
        <div className="blessings-hero-decoration blessings-hero-decoration-two" />

        <div className="blessings-hero-content">
          <span className="blessings-hero-label">
            <Sparkles size={16} />
            GOD’S FAMILY MINISTRY
          </span>

          <div className="blessings-hero-icon">
            <HeartHandshake />
          </div>

          <h1>BLESSINGS</h1>

          <h2>
            Experience the Love, Grace, Mercy and Abundant Blessings of
            Almighty God
          </h2>

          <div className="blessings-hero-verse">
            <Quote size={22} />
            <p>
              “The LORD bless thee, and keep thee: The LORD make his face shine
              upon thee, and be gracious unto thee.”
            </p>
            <span>NUMBERS 6:24–25 (KJV)</span>
          </div>

          <a href="#three-blessings" className="blessings-hero-button">
            Explore Our Blessings Ministry <ArrowRight size={18} />
          </a>
        </div>

        <div className="blessings-hero-bottom">
          LOVE <span>•</span> GRACE <span>•</span> MERCY <span>•</span> BLESSINGS
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="blessings-introduction">
        <div className="blessings-intro-visual">
          <div className="blessings-intro-circle">
            <HandHeart size={76} />
          </div>
          <div className="blessings-intro-small-icon">
            <Cross size={30} />
          </div>
          <span>GOD'S GRACE IS SUFFICIENT</span>
        </div>

        <div className="blessings-intro-content">
          <span className="blessing-eyebrow">WELCOME TO OUR MINISTRY</span>
          <h2>YOU ARE WELCOME TO THE BLESSINGS MINISTRY</h2>

          <p>
            Life is filled with different seasons. There are moments of
            happiness and celebration, but there are also seasons of tears,
            struggles, sickness, disappointment, family difficulties and
            unanswered prayers. Some couples are longing for the precious gift
            of a child. Some parents are deeply concerned about their children's
            health, education, behaviour and future. Some families are passing
            through painful situations, financial difficulties,
            misunderstandings, broken relationships and spiritual struggles.
          </p>

          <p>
            In these difficult moments, we need the love, mercy, wisdom,
            strength and guidance of Almighty God.
          </p>

          <p>
            At GOD’S FAMILY MINISTRY, we warmly welcome individuals, couples,
            children and families to our BLESSINGS MINISTRY. Through prayer,
            intercession, fasting prayers, Biblical encouragement and spiritual
            counselling, we seek God's presence and pray for His grace and
            blessings upon every person and family who contacts us.
          </p>

          <p>
            Our heartfelt desire is to see sorrowful hearts comforted, troubled
            families strengthened, discouraged people encouraged, children
            guided in the ways of the Lord and couples experiencing hope as
            they place their trust in God.
          </p>

          <p>
            We believe that nothing is impossible with God. He is able to
            strengthen the weak, comfort the sorrowful, give wisdom to those
            who lack understanding, provide guidance to those who are confused
            and sustain those who are passing through difficult circumstances.
          </p>
        </div>
      </section>

      {/* THREE BLESSINGS */}
      <section className="blessings-three-section" id="three-blessings">
        <div className="blessings-section-heading">
          <span className="blessing-eyebrow">OUR MINISTRY</span>
          <h2>OUR THREE IMPORTANT BLESSINGS MINISTRIES</h2>
          <p>
            We prayerfully seek God's grace and guidance for children, couples
            and families.
          </p>
          <div className="blessings-heading-line" />
        </div>

        <div className="blessings-three-grid">
          {blessings.map((item) => {
            const Icon = item.icon;

            return (
              <article className="blessings-ministry-card" key={item.number}>
                <div className="blessings-card-top">
                  <span className="blessings-card-number">{item.number}</span>
                  <div className="blessings-card-icon">
                    <Icon size={35} />
                  </div>
                </div>

                <h3>{item.title}</h3>
                <h4>{item.subtitle}</h4>
                <p>{item.description}</p>

                <div className="blessings-card-bottom">
                  <Heart size={17} />
                  <span>PRAYING WITH FAITH AND LOVE</span>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* FIRST CONTACT SECTION */}
      <BlessingsPrayerContact />

      {/* BIBLE VERSES */}
      <section className="blessings-scriptures">
        <div className="blessings-section-heading">
          <span className="blessing-eyebrow">THE PROMISES OF GOD</span>
          <h2>GOD’S WORD CONCERNING HIS BLESSINGS</h2>
          <p>
            Let the Word of God strengthen your faith and fill your heart with
            hope.
          </p>
          <div className="blessings-heading-line" />
        </div>

        <div className="blessings-scriptures-grid">
          {scriptures.map((verse, index) => (
            <article className="blessings-scripture-card" key={verse.reference}>
              <div className="blessings-scripture-top">
                <span className="blessings-scripture-number">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <BookOpen size={23} />
              </div>

              <h3>{verse.reference}</h3>
              <p>“{verse.text}”</p>
              <span className="blessings-scripture-version">HOLY BIBLE · KJV</span>
            </article>
          ))}
        </div>
      </section>

      {/* SECOND CONTACT SECTION */}
      <BlessingsPrayerContact light />

      {/* PERSONAL INVITATION */}
      <section className="blessings-invitation">
        <div className="blessings-invitation-symbol">
          <HeartHandshake size={58} />
        </div>

        <div className="blessings-invitation-content">
          <span className="blessing-eyebrow">A MESSAGE OF HOPE</span>
          <h2>YOU ARE NOT ALONE – WE ARE READY TO PRAY WITH YOU!</h2>

          <p>
            Dear brothers, sisters, couples, parents and families, whatever
            situation you may be facing today, do not lose heart. Bring your
            burdens, tears, fears and prayer requests before Almighty God. He
            knows your struggles, understands your pain and invites you to seek
            Him in prayer.
          </p>

          <p>
            Every day, many individuals and families contact GOD’S FAMILY
            requesting prayer for a child, healing, deliverance, children's
            blessings, family peace and other needs. We are grateful for the
            testimonies and encouragement shared by people who believe they
            have experienced God's grace and help through prayer.
          </p>

          <p>
            We warmly invite you to contact us and become part of our prayer
            fellowship. Our ministry will lovingly pray with you through
            personal intercession, family prayers and fasting prayer
            programmes.
          </p>

          <div className="blessings-invitation-highlight">
            <Heart size={21} />
            <strong>Do not give up. Keep praying. Keep trusting God.</strong>
          </div>

          <p>
            Your situation is not beyond His power, and His grace is sufficient
            to sustain you. May the Lord bless you and your family!
          </p>

          <a href="#blessings-contact" className="blessings-invitation-button">
            Contact Us for Prayer <ArrowRight size={18} />
          </a>
        </div>
      </section>

      {/* CONTACT DETAILS */}
      <section className="blessings-contact-section" id="blessings-contact">
        <div className="blessings-contact-heading">
          <span className="blessing-eyebrow">WE WELCOME YOUR CONNECTION</span>
          <h2>CONTACT GOD’S FAMILY MINISTRY</h2>
          <p>Serving God by Serving His People</p>
        </div>

        <div className="blessings-contact-card">
          <div className="blessings-contact-founder-icon">
            <Users size={34} />
          </div>

          <span>FOUNDER CUM PRESIDENT</span>
          <h3>Pastor P. R. Pani</h3>
          <p>GOD’S FAMILY – The universal Family</p>

          <div className="blessings-contact-divider" />

          <div className="blessings-contact-details">
            <div className="blessings-contact-detail">
              <MessageCircle size={21} />
              <div>
                <h4>WhatsApp / Mobile Numbers</h4>
                <BlessingsWhatsAppLinks />
              </div>
            </div>

            <div className="blessings-contact-detail">
              <Mail size={21} />
              <div>
                <h4>Email Addresses</h4>
                <a href="mailto:godsfamily2000@gmail.com">
                  godsfamily2000@gmail.com
                </a>
                <a href="mailto:godsfamily2001@gmail.com">
                  godsfamily2001@gmail.com
                </a>
              </div>
            </div>
          </div>

          <p className="blessings-contact-note">
            You are welcome to contact us for prayer requests, baby blessings,
            children's blessings, family blessings and spiritual encouragement.
          </p>
        </div>
      </section>

      {/* CLOSING */}
      <section className="blessings-closing">
        <div className="blessings-closing-icon">
          <Sparkles size={34} />
        </div>

        <h2>GOD’S FAMILY MINISTRY</h2>
        <h3>Serving God by Serving His People</h3>

        <div className="blessings-closing-divider" />

        <p className="blessings-closing-motto">
          We Love, We Care, We Share and We Pray for the Families of the World.
        </p>

        <p className="blessings-closing-blessing">
          May the Lord bless you and your family!
        </p>
      </section>
    </main>
    </>
  );
}
