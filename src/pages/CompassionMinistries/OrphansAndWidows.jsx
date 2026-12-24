import React from "react";
import {
  Heart,
  HeartHandshake,
  Baby,
  Users,
  GraduationCap,
  BookOpen,
  Utensils,
  Shirt,
  Handshake,
  Gift,
  MessageCircle,
  ArrowUpRight,
  CheckCircle2,
  Church,
  HelpingHand,
} from "lucide-react";

import "../../styles/pages/compassion-ministries/orphans-and-widows-page.css";
import WidowImages from "../Gallery/WidowImages";
import SEO from "../../components/common/SEO";
import VideoContainer from "../../components/common/VideoContainer";
import requestedVideos from "../../data/youtubeVideos/requestedVideos";

const whatsappNumbers = [
  "918754054789",
  "919677486631",
  "918124013328",
  "918754685724",
];

const childrenSupport = [
  {
    icon: Utensils,
    title: "Food and Daily Needs",
    description: "Food, clothing and essential daily necessities.",
  },
  {
    icon: GraduationCap,
    title: "Education Support",
    description: "Educational materials, school supplies and learning support.",
  },
  {
    icon: BookOpen,
    title: "Personal Development",
    description: "Encouragement for school education and personal development.",
  },
  {
    icon: Church,
    title: "Spiritual Guidance",
    description: "Prayer, Bible teaching and spiritual guidance.",
  },
  {
    icon: Gift,
    title: "Special Celebrations",
    description: "Christmas celebrations and special programmes for children.",
  },
  {
    icon: Heart,
    title: "Emotional Encouragement",
    description: "Love, friendship, counselling and emotional encouragement.",
  },
  {
    icon: Handshake,
    title: "Family Assistance",
    description:
      "Assistance to deserving children from poor and needy families.",
  },
];

const widowSupport = [
  "Visiting and comforting lonely and distressed widows.",
  "Providing food, clothing and essential necessities wherever possible.",
  "Offering prayer, Biblical counselling and spiritual encouragement.",
  "Extending assistance to widows facing financial difficulties.",
  "Encouraging them to participate in prayer meetings and Christian fellowship.",
  "Supporting needy widows with compassion, dignity and respect.",
  "Bringing hope, friendship and reassurance into their lives.",
];

const participation = [
  "Becoming a prayer partner or volunteer.",
  "Sponsoring the education and essential needs of deserving children.",
  "Supporting food, clothing and other relief programmes.",
  "Helping needy widows with essential necessities.",
  "Supporting Christmas celebrations and special programmes for children.",
  "Making a voluntary financial contribution towards compassionate outreach activities.",
  "Introducing our ministry to friends, churches, organisations and generous well-wishers.",
];

const ContactNumbers = () => (
  <div className="ow-contact-numbers">
    {whatsappNumbers.map((number) => (
      <a
        key={number}
        href={`https://wa.me/${number}`}
        target="_blank"
        rel="noreferrer"
        className="ow-contact-number"
      >
        <MessageCircle size={17} />
        <span>+{number}</span>
        <ArrowUpRight size={15} />
      </a>
    ))}
  </div>
);

const SectionHeading = ({ eyebrow, title, description }) => (
  <div className="ow-section-heading">
    <span className="ow-eyebrow">{eyebrow}</span>
    <h2>{title}</h2>
    {description && <p>{description}</p>}
    <span className="ow-heading-line" />
  </div>
);

const OrphansAndWidows = () => {
  return (
    <>
      <SEO
        title="Ministry Among Widows"
        description="Learn about our ministry supporting widows with compassion, prayer, encouragement and practical care."
        path="/ministry-among-widows"
      />
      <main className="ow-page">
        {/* HERO */}
        <section className="ow-hero">
          <div className="ow-hero-pattern" />

          <div className="ow-hero-inner">
            <div className="ow-hero-content">
              <span className="ow-hero-kicker">
                GOD’S FAMILY – THE UNIVERSAL FAMILY
              </span>

              <div className="ow-hero-label">
                <HeartHandshake size={17} />
                COMPASSION MINISTRIES
              </div>

              <h1>
                ORPHANS
                <span>AND WIDOWS</span>
              </h1>

              <h2>
                Sharing God’s Love with the Needy, the Helpless and the
                Forgotten
              </h2>

              <div className="ow-hero-verse">
                <span className="ow-quote-mark">“</span>
                <p>
                  Pure religion and undefiled before God and the Father is this,
                  To visit the fatherless and widows in their affliction...
                </p>
                <strong>JAMES 1:27 (KJV)</strong>
              </div>

              <a href="#ow-our-ministry" className="ow-hero-button">
                Explore Our Ministry <ArrowUpRight size={17} />
              </a>
            </div>

            <div className="ow-hero-art">
              <div className="ow-art-circle ow-art-circle-one" />
              <div className="ow-art-circle ow-art-circle-two" />

              <div className="ow-art-main">
                <div className="ow-art-icon ow-art-child">
                  <Baby size={43} />
                </div>
                <div className="ow-art-heart">
                  <Heart size={33} fill="currentColor" />
                </div>
                <div className="ow-art-icon ow-art-widow">
                  <Users size={43} />
                </div>
              </div>

              <div className="ow-art-caption">
                <HeartHandshake size={18} />
                <span>LOVE • DIGNITY • HOPE</span>
              </div>

              <div className="ow-art-note ow-art-note-top">
                <Heart size={15} />
                Every Child Matters
              </div>

              <div className="ow-art-note ow-art-note-bottom">
                <HandHelpingIcon />
                Every Life Has Value
              </div>
            </div>
          </div>

          <div className="ow-hero-bottom">
            <span>LOVE</span>
            <span>CARE</span>
            <span>PROTECTION</span>
            <span>COMPASSION</span>
          </div>
        </section>

        {/* INTRODUCTION */}
        <section className="ow-introduction" id="ow-our-ministry">
          <div className="ow-intro-visual">
            <div className="ow-intro-visual-top">
              <span>OUR HEART FOR THE NEEDY</span>
              <HeartHandshake size={42} />
            </div>
            <div className="ow-intro-visual-center">
              <Heart size={68} />
            </div>
            <div className="ow-intro-visual-bottom">
              <span>NO ONE SHOULD BE FORGOTTEN</span>
            </div>
          </div>

          <div className="ow-intro-content">
            <span className="ow-eyebrow">A MINISTRY OF LOVE AND CARE</span>
            <h2>Every Life Is Precious in God’s Sight</h2>

            <p>
              At GOD’S FAMILY MINISTRY, we believe that every child deserves
              love, protection, education, care and a bright future, and every
              widow deserves dignity, respect, encouragement and compassionate
              support. No child should have to face life feeling abandoned, and
              no widow should have to struggle alone without someone to care.
            </p>

            <p>
              Many orphaned and underprivileged children grow up facing poverty,
              hunger, lack of education, loneliness and uncertainty about their
              future. Many widows experience deep sorrow, emotional pain,
              financial difficulties, family neglect and social insecurity.
              Their silent tears and struggles often go unnoticed by the world.
              But we believe that they are precious in God’s sight and deserve
              our love, attention and care.
            </p>

            <p>
              Through our Compassion Ministry, we desire to reach such children
              and widows with the love of Jesus Christ, bringing hope to the
              hopeless, comfort to the sorrowful, encouragement to the
              discouraged and practical assistance to those in need.
            </p>

            <div className="ow-intro-highlight">
              <Heart size={21} />
              <strong>
                Our desire is to serve every person with love, dignity and
                compassion.
              </strong>
            </div>
          </div>
        </section>

        {/* CONTACT STRIP */}
        <section className="ow-quick-contact">
          <div className="ow-quick-contact-inner">
            <div>
              <span>NEED PRAYER OR WANT TO SUPPORT?</span>
              <h2>Connect with Our Compassion Ministry</h2>
            </div>
            <div className="ow-quick-contact-links">
              <a
                href="https://wa.me/918754054789"
                target="_blank"
                rel="noreferrer"
              >
                <MessageCircle size={18} />
                WhatsApp Us
              </a>
              <a href="#ow-contact">
                Contact Details <ArrowUpRight size={16} />
              </a>
            </div>
          </div>
        </section>

        {/* CHILDREN'S MINISTRY */}
        <section className="ow-children-section ow-section-space">
          <div className="ow-container">
            <div className="ow-number-heading">
              <span className="ow-section-number">01</span>
              <div>
                <span className="ow-eyebrow">CARE FOR THE NEXT GENERATION</span>
                <h2>Ministry Among Orphans and Underprivileged Children</h2>
              </div>
            </div>

            <div className="ow-children-layout">
              <div className="ow-children-content">
                <p>
                  We visit orphanages, children's homes, villages, slum areas
                  and other places where underprivileged children live. We meet
                  orphaned, abandoned, neglected and economically disadvantaged
                  children, listen to their needs and offer loving
                  encouragement.
                </p>

                <p>
                  Our desire is to help them experience the warmth of love, the
                  joy of friendship and the assurance that they are not
                  forgotten. According to our available resources and the needs
                  of the children, we seek opportunities to provide:
                </p>

                <div className="ow-child-hope">
                  <Baby size={27} />
                  <div>
                    <strong>A Brighter Future for Every Child</strong>
                    <p>
                      We long to see every child grow with confidence, wisdom,
                      faith and hope, and to have opportunities to build a
                      better future.
                    </p>
                  </div>
                </div>
              </div>

              <div className="ow-children-support">
                <div className="ow-support-card-heading">
                  <span>OUR CHILDREN'S CARE</span>
                  <h3>Ways We Seek to Help</h3>
                </div>

                <div className="ow-child-support-grid">
                  {childrenSupport.map((item, index) => {
                    const Icon = item.icon;
                    return (
                      <div className="ow-child-support-item" key={item.title}>
                        <div className="ow-child-support-icon">
                          <Icon size={22} />
                        </div>
                        <div>
                          <span>0{index + 1}</span>
                          <h4>{item.title}</h4>
                          <p>{item.description}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* WIDOWS' MINISTRY */}
        <section className="ow-widows-section ow-section-space">
          <div className="ow-container">
            <div className="ow-widows-heading">
              <div className="ow-widows-heading-icon">
                <HeartHandshake size={39} />
              </div>
              <div>
                <span className="ow-eyebrow">
                  STANDING BESIDE THOSE IN SORROW
                </span>
                <h2>Ministry Among Widows</h2>
              </div>
            </div>

            <div className="ow-widows-layout">
              <div className="ow-widows-message">
                <p>
                  Widows often face painful challenges after losing their life
                  partners. Along with grief and loneliness, many struggle with
                  financial hardship, family responsibilities, social neglect
                  and uncertainty about their future.
                </p>

                <p>
                  At GOD’S FAMILY MINISTRY, we desire to stand beside them with
                  genuine love and compassion. We visit widows in villages,
                  towns and cities, listen to their concerns, pray with them and
                  offer encouragement and appropriate assistance according to
                  our available resources.
                </p>

                <div className="ow-widows-quote">
                  <span>“</span>
                  <p>
                    We want every widow to know that she is precious, valued and
                    worthy of love and respect.
                  </p>
                </div>
              </div>

              <div className="ow-widows-list-card">
                <span className="ow-eyebrow">OUR MINISTRY ACTIVITIES</span>
                <h3>How We Stand with Widows</h3>

                <div className="ow-widows-list">
                  {widowSupport.map((item, index) => (
                    <div className="ow-widow-list-item" key={item}>
                      <span>0{index + 1}</span>
                      <CheckCircle2 size={19} />
                      <p>{item}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* BIBLICAL COMMITMENT */}
        <section className="ow-bible-section ow-section-space">
          <div className="ow-container">
            <SectionHeading
              eyebrow="ROOTED IN THE WORD OF GOD"
              title="Our Biblical Commitment"
              description="The Word of God teaches us to care for the vulnerable, protect the helpless and show kindness to those who are in need."
            />

            <div className="ow-bible-grid">
              <article className="ow-bible-card">
                <div className="ow-bible-card-top">
                  <BookOpen size={27} />
                  <span>ISAIAH 1:17</span>
                </div>
                <p>
                  “Learn to do well; seek judgment, relieve the oppressed, judge
                  the fatherless, plead for the widow.”
                </p>
                <strong>ISAIAH 1:17 (KJV)</strong>
              </article>

              <article className="ow-bible-card ow-bible-card-featured">
                <div className="ow-bible-card-top">
                  <Heart size={27} />
                  <span>PSALM 68:5</span>
                </div>
                <p>
                  “A father of the fatherless, and a judge of the widows, is God
                  in his holy habitation.”
                </p>
                <strong>PSALM 68:5 (KJV)</strong>
              </article>
            </div>

            <div className="ow-bible-commitment-note">
              <Church size={25} />
              <p>
                These Scriptures inspire us to serve with sincere love, humility
                and compassion, not merely through words but also through
                practical acts of kindness.
              </p>
            </div>
          </div>
        </section>

        {/* SUPPORT AND INVITATION */}
        <section className="ow-support-section ow-section-space">
          <div className="ow-container">
            <div className="ow-support-intro">
              <span className="ow-eyebrow">
                YOUR KINDNESS CAN MAKE A DIFFERENCE
              </span>
              <h2>Your Love and Support Can Change Lives</h2>
              <p>Dear friends, brothers and sisters in Christ,</p>
              <p>
                There are children waiting for someone to care, widows longing
                for someone to listen, and struggling families hoping for a
                helping hand. Together, we can bring smiles to their faces, hope
                to their hearts and encouragement to their lives.
              </p>
              <p>
                We warmly invite you to join hands with GOD’S FAMILY MINISTRY
                and become a blessing to orphaned children, underprivileged
                families and widows.
              </p>
            </div>

            <div className="ow-participation-layout">
              <div className="ow-participation-heading">
                <div className="ow-participation-icon">
                  <HelpingHand size={38} />
                </div>
                <span>BE PART OF THE CHANGE</span>
                <h3>You Can Participate in This Ministry By</h3>
                <p>
                  Every helping hand, every prayer and every act of kindness
                  matters.
                </p>
              </div>

              <div className="ow-participation-list">
                {participation.map((item, index) => (
                  <div className="ow-participation-item" key={item}>
                    <span>{String(index + 1).padStart(2, "0")}</span>
                    <CheckCircle2 size={19} />
                    <p>{item}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="ow-support-note">
              <Heart size={25} />
              <p>
                Your contribution, whether small or large, can make a meaningful
                difference when offered with love and a willing heart. Every act
                of kindness, every prayer and every helping hand can become a
                source of hope in someone's life.
              </p>
            </div>

            <div className="ow-matthew-verse">
              <span>“</span>
              <p>
                And whosoever shall give to drink unto one of these little ones
                a cup of cold water only in the name of a disciple, verily I say
                unto you, he shall in no wise lose his reward.
              </p>
              <strong>MATTHEW 10:42 (KJV)</strong>
            </div>
            <WidowImages />
          </div>
        </section>

        {/* JOIN HANDS */}
        <section className="ow-join-section">
          <div className="ow-join-pattern" />
          <div className="ow-container ow-join-inner">
            <div className="ow-join-icon">
              <HeartHandshake size={43} />
            </div>
            <span className="ow-eyebrow">A CALL TO LOVE AND COMPASSION</span>
            <h2>Join Hands with Us – Be a Blessing!</h2>

            <p>
              Let us not close our eyes to the tears of orphaned children and
              struggling widows. Let us reach out with open hearts and helping
              hands. Let us share what God has entrusted to us and become
              instruments of His love, mercy and compassion.
            </p>

            <p>
              Together, we can bring hope to children, comfort to widows and
              dignity to the lives of the underprivileged.
            </p>

            <div className="ow-join-ministry">
              <strong>GOD’S FAMILY MINISTRY</strong>
              <span>Serving God by Serving His People</span>
            </div>

            <div className="ow-join-motto">
              We Love, We Care, We Share and We Pray for the Families of the
              World.
            </div>

            <a href="#ow-contact" className="ow-join-button">
              Connect With Our Ministry <ArrowUpRight size={17} />
            </a>
          </div>
        </section>

        {/* CONTACT */}
        <section
          className="ow-contact-section ow-section-space"
          id="ow-contact"
        >
          <div className="ow-container">
            <SectionHeading
              eyebrow="WE ARE HERE TO CONNECT WITH YOU"
              title="Love and Compassion Contact"
              description="For prayer support, volunteering and compassionate outreach enquiries, connect with GOD’S FAMILY MINISTRY through WhatsApp."
            />

            <div className="ow-contact-panel">
              <div className="ow-contact-panel-heading">
                <div className="ow-contact-panel-icon">
                  <MessageCircle size={29} />
                </div>
                <div>
                  <span>WHATSAPP PRAYER AND SUPPORT</span>
                  <h3>Connect with Our Team</h3>
                  <p>Reach us through any of the following WhatsApp numbers.</p>
                </div>
              </div>

              <ContactNumbers />
            </div>

            <div className="ow-contact-reminder">
              <Heart size={21} />
              <p>
                Your prayers, voluntary service and generous support will help
                us reach more needy lives.
              </p>
            </div>
          </div>
        </section>
        <VideoContainer
          title="Ministry Videos"
          categories={[requestedVideos.orphanAndWidows]}
          columns={3}
        />

        {/* CLOSING */}
        <section className="ow-closing">
          <div className="ow-closing-heart">
            <Heart size={33} fill="currentColor" />
          </div>

          <h2>May God Bless You and Your Family Abundantly!</h2>

          <p>
            May the love of Jesus Christ fill your heart and guide you to be a
            blessing to children, widows and every person in need.
          </p>

          <div className="ow-closing-line" />

          <strong>GOD’S FAMILY MINISTRY</strong>
          <span>Serving God by Serving His People</span>
          <p className="ow-closing-motto">
            WE LOVE, WE CARE, WE SHARE AND WE PRAY FOR THE FAMILIES OF THE
            WORLD.
          </p>
        </section>
      </main>
    </>
  );
};

const HandHelpingIcon = () => <HelpingHand size={16} />;

export default OrphansAndWidows;
