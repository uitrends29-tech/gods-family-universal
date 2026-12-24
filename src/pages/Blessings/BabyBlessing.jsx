import {
  ArrowRight,
  Baby,
  BookOpen,
  Heart,
  HeartHandshake,
  MessageCircle,
  Phone,
  ShieldCheck,
  Sparkles,
  Users,
  HandHeart,
  Mail,
  Quote,
  Cross,
} from "lucide-react";

import "../../styles/pages/blessings/baby-blessing-page.css";
import BabyBlessingImages from "../Gallery/BabyBlessingImages";
import VideoContainer from "../../components/common/VideoContainer";
import requestedVideos from "../../data/youtubeVideos/requestedVideos";

const babyPrayerNumbers = [
  { label: "+91 8754 054789", number: "918754054789" },
  { label: "+91 9677 486631", number: "919677486631" },
  { label: "+91 8124 013328", number: "918124013328" },
  { label: "+91 8754 685724", number: "918754685724" },
];

const babyScriptures = [
  {
    reference: "Genesis 21:1–2",
    text: "And the LORD visited Sarah as he had said, and the LORD did unto Sarah as he had spoken. For Sarah conceived, and bare Abraham a son in his old age, at the set time of which God had spoken to him.",
  },
  {
    reference: "1 Samuel 1:27",
    text: "For this child I prayed; and the LORD hath given me my petition which I asked of him:",
  },
  {
    reference: "Psalm 113:9",
    text: "He maketh the barren woman to keep house, and to be a joyful mother of children. Praise ye the LORD.",
  },
  {
    reference: "Psalm 127:3",
    text: "Lo, children are an heritage of the LORD: and the fruit of the womb is his reward.",
  },
  {
    reference: "Luke 1:37",
    text: "For with God nothing shall be impossible.",
  },
  {
    reference: "Luke 1:45",
    text: "And blessed is she that believed: for there shall be a performance of those things which were told her from the Lord.",
  },
  {
    reference: "Jeremiah 33:3",
    text: "Call unto me, and I will answer thee, and shew thee great and mighty things, which thou knowest not.",
  },
  {
    reference: "Matthew 19:26",
    text: "But Jesus beheld them, and said unto them, With men this is impossible; but with God all things are possible.",
  },
  {
    reference: "Philippians 4:6–7",
    text: "Be careful for nothing; but in every thing by prayer and supplication with thanksgiving let your requests be made known unto God. And the peace of God, which passeth all understanding, shall keep your hearts and minds through Christ Jesus.",
  },
  {
    reference: "1 Peter 5:7",
    text: "Casting all your care upon him; for he careth for you.",
  },
];

const couplesPrayerNeeds = [
  "Married couples waiting for the gift of their first child.",
  "Couples who have been married for many years without children.",
  "Couples facing difficulties in conceiving.",
  "Couples who have experienced repeated pregnancy loss.",
  "Couples undergoing medical treatment for fertility-related difficulties.",
  "Couples longing for another child.",
  "Husbands and wives experiencing emotional pain and family pressure because of childlessness.",
  "Couples who need God's peace, strength, comfort and guidance during their waiting period.",
];

const prayerSupport = [
  "Personal Baby Blessing Prayer.",
  "Special Couple Prayer.",
  "Family Intercessory Prayer.",
  "Fasting Prayer Support.",
  "Spiritual Encouragement and Biblical Counselling.",
];

function BabyWhatsAppLinks() {
  return (
    <div className="baby-whatsapp-list">
      {babyPrayerNumbers.map((item) => (
        <a
          key={item.number}
          href={`https://wa.me/${item.number}?text=${encodeURIComponent(
            "Greetings GOD’S FAMILY MINISTRY, we would like to request a special Baby Blessing prayer. Please pray for us.",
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

function BabyPrayerContact({ light = false }) {
  return (
    <section
      className={`baby-prayer-band ${light ? "baby-prayer-band-light" : ""}`}
    >
      <div className="baby-prayer-band-inner">
        <div className="baby-prayer-band-heading">
          <span className="baby-kicker">WE ARE READY TO PRAY WITH YOU</span>
          <h2>Baby Blessings Prayer Contact</h2>
          <p>
            Couples longing for the precious gift of a child are warmly welcome
            to share their prayer requests with us.
          </p>
        </div>

        <div className="baby-prayer-contact-grid">
          <div className="baby-prayer-contact-card">
            <div className="baby-prayer-contact-icon">
              <MessageCircle />
            </div>
            <div className="baby-prayer-contact-content">
              <h3>Baby Blessings Prayer WhatsApp Number</h3>
              <BabyWhatsAppLinks />
            </div>
          </div>

          <div className="baby-prayer-contact-card">
            <div className="baby-prayer-contact-icon">
              <Phone />
            </div>
            <div className="baby-prayer-contact-content">
              <h3>Baby Blessings Prayer Phone Number</h3>
              <BabyWhatsAppLinks />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function BabyBlessing() {
  return (
    <main className="baby-blessing-page">
      {/* HERO */}
      <section className="baby-hero">
        <div className="baby-hero-orbit baby-hero-orbit-one" />
        <div className="baby-hero-orbit baby-hero-orbit-two" />

        <div className="baby-hero-content">
          <span className="baby-hero-label">
            <Sparkles size={15} />
            GOD’S FAMILY MINISTRY
          </span>

          <div className="baby-hero-icon">
            <Baby size={46} />
          </div>

          <h1>BABY BLESSING</h1>

          <h2>THE PRECIOUS GIFT OF A CHILD</h2>

          <p className="baby-hero-subtitle">
            Special Prayer Ministry for Couples Longing for the Gift of
            Parenthood
          </p>

          <div className="baby-hero-verse">
            <Quote size={22} />
            <p>
              “Lo, children are an heritage of the LORD: and the fruit of the
              womb is his reward.”
            </p>
            <span>PSALM 127:3 (KJV)</span>
          </div>

          <a href="#baby-prayer-ministry" className="baby-hero-button">
            Explore Our Prayer Ministry <ArrowRight size={18} />
          </a>
        </div>

        <div className="baby-hero-bottom">
          FAITH <span>•</span> PRAYER <span>•</span> HOPE <span>•</span> LOVE
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="baby-introduction">
        <div className="baby-intro-visual">
          <div className="baby-intro-circle">
            <HeartHandshake size={75} />
          </div>
          <div className="baby-intro-small-icon">
            <Cross size={29} />
          </div>
          <span>YOU ARE PRECIOUS IN GOD'S SIGHT</span>
        </div>

        <div className="baby-intro-content">
          <span className="baby-kicker">A MESSAGE OF LOVE AND HOPE</span>
          <h2>ARE YOU LONGING FOR THE PRECIOUS GIFT OF A CHILD?</h2>

          <p>
            A child is one of the most precious gifts that a family can receive.
            The joy of holding a baby, hearing a child's first cry, watching
            little footsteps and experiencing the love of parenthood are among
            life's most beautiful experiences.
          </p>

          <p>
            However, for many married couples, the journey towards parenthood
            can be filled with tears, waiting, disappointment, medical
            challenges, emotional struggles and unanswered questions. Every
            month may bring new expectations, and every disappointment may leave
            a deeper wound in their hearts.
          </p>

          <p>
            Some couples have been married for many years but are still waiting
            for a child. Some have undergone medical examinations and
            treatments. Some have experienced repeated disappointments or
            pregnancy loss. Others are facing pressure from relatives and
            society. Many silently carry their pain without sharing it with
            anyone.
          </p>

          <p>
            Dear beloved couples, please do not lose hope or feel that you are
            forgotten. Your pain matters, your prayers matter, and your lives
            are precious in the sight of God.
          </p>

          <div className="baby-intro-highlight">
            <Heart size={21} />
            <strong>
              At GOD’S FAMILY MINISTRY, we have a special BABY BLESSING – GIFT
              OF CHILD PRAYER MINISTRY dedicated to praying for married couples
              who are longing for the blessing of parenthood.
            </strong>
          </div>
        </div>
      </section>

      {/* SPECIAL PRAYER MINISTRY */}
      <section className="baby-ministry-section" id="baby-prayer-ministry">
        <div className="baby-section-heading">
          <span className="baby-kicker">OUR SPECIAL PRAYER MINISTRY</span>
          <h2>OUR SPECIAL PRAYER MINISTRY FOR CHILDLESS COUPLES</h2>
          <p>
            Through personal prayer, intercessory prayer, family prayer and
            fasting prayer programmes, we lovingly bring the needs of couples
            before Almighty God.
          </p>
          <div className="baby-heading-line" />
        </div>

        <div className="baby-ministry-layout">
          <div className="baby-ministry-visual">
            <div className="baby-ministry-visual-icon">
              <HandHeart size={70} />
            </div>
            <span>LET US PRAY TOGETHER</span>
            <h3>Every Prayer Request Matters</h3>
            <p>
              You are welcome to share your concerns and receive prayerful
              encouragement.
            </p>
          </div>

          <div className="baby-prayer-needs">
            <h3>WE PRAY FOR:</h3>

            <div className="baby-prayer-needs-list">
              {couplesPrayerNeeds.map((need, index) => (
                <div className="baby-prayer-need" key={index}>
                  <span className="baby-prayer-need-check">
                    <Heart size={15} />
                  </span>
                  <p>{need}</p>
                </div>
              ))}
            </div>

            <div className="baby-prayer-note">
              <ShieldCheck size={23} />
              <p>
                We pray for the health and well-being of husbands and wives,
                wisdom for medical professionals, strength during treatment,
                emotional healing and God's gracious help according to His
                perfect will.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIES */}
      <section className="baby-testimonies">
        <div className="baby-testimonies-icon">
          <HeartHandshake size={48} />
        </div>

        <div className="baby-testimonies-content">
          <span className="baby-kicker">FAITH AND ENCOURAGEMENT</span>
          <h2>OUR MINISTRY'S TESTIMONIES AND ENCOURAGEMENT</h2>

          <p>
            Every day, many couples and families contact GOD’S FAMILY seeking
            prayer for the precious gift of a child. We are thankful for the
            testimonies shared by couples who believe they have experienced
            God's mercy and blessing after prayer and fasting.
          </p>

          <p>
            These testimonies encourage us to continue praying for families who
            are waiting and trusting in the Lord.
          </p>

          <p>
            We do not claim that every couple will receive the same answer or
            that prayer guarantees pregnancy. Every person's circumstances are
            different. Nevertheless, we believe that God hears sincere prayers,
            understands every tear and gives grace, comfort and strength through
            every season of life.
          </p>
          <BabyBlessingImages />
        </div>
      </section>

      {/* FIRST PRAYER CONTACT */}
      <BabyPrayerContact />
      {/* SCRIPTURES */}
      <section className="baby-scriptures">
        <div className="baby-section-heading">
          <span className="baby-kicker">THE PROMISES OF GOD</span>
          <h2>BIBLE VERSES ABOUT CHILDREN AND THE BLESSING OF PARENTHOOD</h2>
          <p>
            Be encouraged through the promises and comforting words of the Holy
            Bible.
          </p>
          <div className="baby-heading-line" />
        </div>

        <div className="baby-scriptures-grid">
          {babyScriptures.map((verse, index) => (
            <article className="baby-scripture-card" key={verse.reference}>
              <div className="baby-scripture-top">
                <span>{String(index + 1).padStart(2, "0")}</span>
                <BookOpen size={22} />
              </div>

              <h3>{verse.reference}</h3>
              <p>“{verse.text}”</p>
              <span className="baby-scripture-version">HOLY BIBLE · KJV</span>
            </article>
          ))}
        </div>
      </section>

      {/* SECOND PRAYER CONTACT */}
      <BabyPrayerContact light />

      {/* INVITATION */}
      <section className="baby-invitation">
        <div className="baby-invitation-symbol">
          <HeartHandshake size={58} />
        </div>

        <div className="baby-invitation-content">
          <span className="baby-kicker">WE ARE READY TO STAND WITH YOU</span>
          <h2>DEAR COUPLES, BRING YOUR PRAYER REQUEST TO GOD!</h2>

          <p>
            If you are longing for a child, please do not suffer in silence.
            Share your prayer request with us. We would be privileged to stand
            with you in prayer and encourage you through this journey.
          </p>

          <h3>YOU MAY CONTACT GOD’S FAMILY FOR:</h3>

          <div className="baby-support-list">
            {prayerSupport.map((item, index) => (
              <div className="baby-support-item" key={index}>
                <span>
                  <Heart size={15} />
                </span>
                <p>{item}</p>
              </div>
            ))}
          </div>

          <div className="baby-privacy-note">
            <ShieldCheck size={24} />
            <p>
              Share only the personal information you are comfortable providing.
              Your prayer request will be treated with care and respect.
            </p>
          </div>

          <a href="#baby-contact" className="baby-invitation-button">
            Send Your Prayer Request <ArrowRight size={18} />
          </a>
        </div>
      </section>

      {/* CONTACT GOD'S FAMILY */}
      <section className="baby-contact-section" id="baby-contact">
        <div className="baby-contact-heading">
          <span className="baby-kicker">WE WELCOME YOUR CONNECTION</span>
          <h2>CONTACT GOD’S FAMILY – BABY BLESSING PRAYER SUPPORT</h2>
          <p>
            We warmly welcome you to connect with us for personal prayer and
            spiritual encouragement.
          </p>
        </div>

        <div className="baby-contact-card">
          <div className="baby-contact-founder-icon">
            <Users size={34} />
          </div>

          <span>GOD’S FAMILY MINISTRY</span>
          <h3>Serving God by Serving His People</h3>

          <div className="baby-contact-divider" />

          <div className="baby-contact-number-heading">
            <MessageCircle size={22} />
            <h4>WhatsApp Prayer Numbers</h4>
          </div>

          <BabyWhatsAppLinks />

          <div className="baby-contact-divider" />

          <div className="baby-contact-email">
            <Mail size={21} />
            <a href="mailto:godsfamily2000@gmail.com">
              godsfamily2000@gmail.com
            </a>
            <a href="mailto:godsfamily2001@gmail.com">
              godsfamily2001@gmail.com
            </a>
          </div>

          <p className="baby-contact-note">
            Your prayer request is welcome. We will be privileged to pray with
            you.
          </p>
        </div>
      </section>
      <VideoContainer
        title="Baby Blessing – Ministry Videos"
        categories={[requestedVideos.babyBlessing]}
        columns={3}
      />

      {/* CLOSING */}
      <section className="baby-closing">
        <div className="baby-closing-icon">
          <Sparkles size={34} />
        </div>

        <h2>GOD’S FAMILY MINISTRY</h2>
        <h3>Serving God by Serving His People</h3>

        <div className="baby-closing-divider" />

        <p className="baby-closing-message">
          Beloved couples, continue to trust in the Lord. Let your waiting
          season not take away your faith, love or peace. May God comfort your
          hearts, guide your steps and grant you grace for every day.
        </p>

        <p className="baby-closing-final">
          Let us pray together, believe together and hope together. May the
          Lord's mercy and peace be upon you and your family!
        </p>
      </section>
    </main>
  );
}
