import {
  Heart,
  Eye,
  Accessibility,
  HandHeart,
  BookOpen,
  Users,
  HandHelping,
  MessageCircle,
  Church,
  GraduationCap,
  HeartHandshake,
  Phone,
  ArrowRight,
  CheckCircle,
  Gift,
  Ear,
  BookMarked,
} from "lucide-react";

import "../../styles/pages/compassion-ministries/blind-and-disabled-page.css";
import BlindPeopleImages from "../Gallery/BlindPeopleImages";
import SEO from "../../components/common/SEO";
import VideoContainer from "../../components/common/VideoContainer";
import requestedVideos from "../../data/youtubeVideos/requestedVideos";

const whatsappNumbers = [
  { display: "+91 8754054789", number: "918754054789" },
  { display: "+91 9677486631", number: "919677486631" },
  { display: "+91 8124013328", number: "918124013328" },
  { display: "+91 8754685724", number: "918754685724" },
];

const fellowshipPrograms = [
  {
    icon: Heart,
    title: "Special Prayer Meetings",
    description: "Special Prayer Meetings and Intercessory Prayer.",
  },
  {
    icon: BookOpen,
    title: "Bible Study",
    description: "Bible Study and Spiritual Teaching.",
  },
  {
    icon: HandHelping,
    title: "Evening Prayer",
    description: "Evening Prayer Meetings.",
  },
  {
    icon: Users,
    title: "Prayer Retreats",
    description: "Prayer Retreats and Fasting Prayer Programmes.",
  },
  {
    icon: GraduationCap,
    title: "Christian Seminars",
    description: "Christian Seminars and Spiritual Camps.",
  },
  {
    icon: Gift,
    title: "Christmas Celebrations",
    description: "Christmas Celebrations and Special Fellowship Programmes.",
  },
  {
    icon: HeartHandshake,
    title: "Family Counselling",
    description: "Family Counselling Seminars.",
  },
  {
    icon: Church,
    title: "Church Services",
    description: "Sunday Church Services and Worship Meetings.",
  },
];

const supportWays = [
  "Becoming a prayer partner or volunteer.",
  "Visiting and encouraging blind and physically challenged people.",
  "Supporting prayer meetings, fellowship programmes and spiritual camps.",
  "Helping provide Braille literature and accessible Christian materials.",
  "Contributing voluntarily towards travel, outreach and other ministry expenses.",
  "Introducing this ministry to friends, churches and well-wishers who may wish to participate.",
];

function ContactLinks({ compact = false }) {
  return (
    <div className={`blind-contact-links ${compact ? "compact" : ""}`}>
      {whatsappNumbers.map((contact) => (
        <a
          href={`https://wa.me/${contact.number}`}
          target="_blank"
          rel="noreferrer"
          key={contact.number}
          className="blind-contact-link"
        >
          <MessageCircle size={16} />
          <span>{contact.display}</span>
          <ArrowRight size={14} />
        </a>
      ))}
    </div>
  );
}

function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="blind-section-heading">
      <span className="blind-eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
      <span className="blind-heading-decoration" />
    </div>
  );
}

export default function BlindAndDisabled() {
  return (
    <>
      <SEO
        title="Ministry Among Blind People"
        description="Learn about the GOD'S FAMILY INDIA ministry supporting blind people through compassion, care and Christian fellowship."
        path="/blind-people"
      />
      <main className="blind-page">
        {/* HERO */}
        <section className="blind-hero">
          <div className="blind-hero-background" />

          <div className="blind-hero-inner">
            <div className="blind-hero-content">
              <span className="blind-hero-kicker">
                GOD'S FAMILY · COMPASSION MINISTRIES
              </span>

              <h1>BLIND AND DISABLED</h1>

              <h2>
                Ministry Among Differently-Abled and Physically Challenged
                People
              </h2>

              <p className="blind-hero-description">
                SPIRITUAL AND COMPASSIONATE ACTIVITIES AMONG BLIND AND
                PHYSICALLY CHALLENGED PEOPLE
              </p>

              <div className="blind-hero-verse">
                <span>“</span>
                <p>
                  But when thou makest a feast, call the poor, the maimed, the
                  lame, the blind: And thou shalt be blessed.
                </p>
                <strong>LUKE 14:13–14 (KJV)</strong>
              </div>

              <a href="#blind-introduction" className="blind-hero-button">
                Explore Our Ministry <ArrowRight size={17} />
              </a>
            </div>

            <div className="blind-hero-visual">
              <div className="blind-hero-ring ring-one" />
              <div className="blind-hero-ring ring-two" />

              <div className="blind-hero-emblem">
                <Eye size={66} strokeWidth={1.2} />
                <Heart size={43} strokeWidth={1.4} />
              </div>

              <div className="blind-hero-floating floating-one">
                <HandHeart size={24} />
                <span>Love</span>
              </div>

              <div className="blind-hero-floating floating-two">
                <Users size={24} />
                <span>Fellowship</span>
              </div>

              <div className="blind-hero-visual-caption">
                EVERY LIFE IS PRECIOUS
              </div>
            </div>
          </div>

          <div className="blind-hero-footer">
            <span>LOVE</span>
            <span>DIGNITY</span>
            <span>RESPECT</span>
            <span>COMPASSION</span>
          </div>
        </section>

        {/* INTRODUCTION */}
        <section className="blind-introduction" id="blind-introduction">
          <div className="blind-intro-left">
            <span className="blind-intro-number">01</span>

            <div className="blind-intro-symbol">
              <Accessibility size={64} strokeWidth={1.3} />
            </div>

            <h3>Every Person Deserves Love, Dignity and Respect</h3>

            <span className="blind-intro-line" />
          </div>

          <div className="blind-intro-content">
            <span className="blind-eyebrow">OUR HEART FOR EVERY PERSON</span>

            <h2>You Are Precious, Valued and Never Forgotten by God</h2>

            <p>
              At GOD’S FAMILY MINISTRY, we firmly believe that every human life
              is precious in the sight of God. Every person deserves love,
              dignity, respect, care and an opportunity to experience the joy of
              life.
            </p>

            <p>
              Physical challenges or visual disabilities should never become
              reasons for anyone to feel neglected, rejected, lonely or
              forgotten.
            </p>

            <p>
              Our Compassion Ministry reaches out to blind and physically
              challenged people with the love of Christ, offering friendship,
              prayer, encouragement, spiritual guidance and compassionate
              support.
            </p>

            <p className="blind-intro-highlight">
              Our heartfelt desire is to remind them that they are precious,
              valued and never forgotten by God.
            </p>
          </div>
        </section>

        {/* OUTREACH */}
        <section className="blind-outreach section-padding">
          <div className="blind-container">
            <div className="blind-outreach-layout">
              <div className="blind-outreach-heading">
                <span className="blind-eyebrow">01 · PERSONAL OUTREACH</span>
                <h2>Reaching Out With Love and Compassion</h2>

                <div className="blind-outreach-icon">
                  <HandHeart size={57} strokeWidth={1.3} />
                </div>

                <p>
                  A loving visit, a listening ear and a sincere prayer can bring
                  encouragement to someone's life.
                </p>
              </div>

              <div className="blind-outreach-content">
                <p>
                  We visit different villages, towns, cities and public places,
                  including schools and institutions for the blind, homes for
                  visually challenged people, bus stands, railway stations,
                  marketplaces and streets.
                </p>

                <p>
                  During these visits, we meet blind and physically challenged
                  individuals, listen to their concerns, understand their
                  difficulties and build caring relationships with them.
                </p>

                <p>
                  We seek to understand their individual needs, recognize their
                  abilities and strengths, respect their dignity and stand
                  beside them during difficult moments. Through personal visits,
                  prayer, counselling and comforting words from the Holy Bible,
                  we strive to bring hope to their hearts, encouragement to
                  their lives and reassurance that they are not alone.
                </p>

                <p>
                  We offer spiritual guidance, emotional encouragement,
                  appropriate assistance and loving cooperation, according to
                  our available resources and their individual needs. Our prayer
                  is that they may experience God's comfort, peace, strength and
                  joy.
                </p>

                <div className="blind-jesus-teaching">
                  <span className="blind-quote-mark">“</span>
                  <p>
                    Go out quickly into the streets and lanes of the city, and
                    bring in hither the poor, and the maimed, and the halt, and
                    the blind.
                  </p>
                  <strong>LUKE 14:21 (KJV)</strong>
                </div>

                <p>
                  Jesus Himself taught us to remember and welcome those who are
                  often overlooked by society.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* FELLOWSHIP PROGRAMMES */}
        <section className="blind-fellowship section-padding">
          <div className="blind-container">
            <SectionHeading
              eyebrow="02 · SPIRITUAL FELLOWSHIP"
              title="Prayer and Fellowship Programmes"
              description="We warmly invite blind and physically challenged people to participate in our spiritual fellowship and special programmes, where they can experience Christian love, friendship, prayer and encouragement."
            />

            <div className="blind-program-grid">
              {fellowshipPrograms.map((program, index) => {
                const Icon = program.icon;

                return (
                  <article className="blind-program-card" key={program.title}>
                    <div className="blind-program-number">
                      {String(index + 1).padStart(2, "0")}
                    </div>

                    <div className="blind-program-icon">
                      <Icon size={29} strokeWidth={1.5} />
                    </div>

                    <h3>{program.title}</h3>
                    <p>{program.description}</p>

                    <span className="blind-program-line" />
                  </article>
                );
              })}
            </div>

            <div className="blind-fellowship-message">
              <HeartHandshake size={35} />
              <p>
                Through these activities, we desire to strengthen their faith,
                encourage their spiritual growth and help them experience the
                love and fellowship of God's people.
              </p>
            </div>
          </div>
        </section>

        {/* BRAILLE AND SPIRITUAL MEDIA */}
        <section className="blind-braille section-padding">
          <div className="blind-container blind-braille-layout">
            <div className="blind-braille-visual">
              <div className="blind-braille-card">
                <BookMarked size={60} strokeWidth={1.2} />
                <div className="blind-braille-dots">
                  {Array.from({ length: 24 }).map((_, index) => (
                    <span key={index} />
                  ))}
                </div>
                <strong>ACCESSIBLE CHRISTIAN LITERATURE</strong>
              </div>
              <div className="blind-braille-label">
                KNOWLEDGE · FAITH · INCLUSION
              </div>
            </div>

            <div className="blind-braille-content">
              <span className="blind-eyebrow">
                03 · ACCESSIBLE SPIRITUAL RESOURCES
              </span>

              <h2>Braille Literature and Spiritual Media</h2>

              <p>
                We also seek to reach millions of blind and visually challenged
                people through accessible Christian literature and media. We
                encourage the preparation, promotion and distribution of Braille
                publications and suitable educational and spiritual materials,
                so that visually challenged individuals can access knowledge,
                learn God's Word and grow in their faith.
              </p>

              <p className="blind-braille-highlight">
                Our desire is to make the message of God's love accessible to
                everyone, regardless of physical limitations.
              </p>

              <div className="blind-braille-features">
                <div>
                  <BookOpen size={21} />
                  <span>Christian Literature</span>
                </div>
                <div>
                  <Ear size={21} />
                  <span>Accessible Spiritual Media</span>
                </div>
                <div>
                  <Heart size={21} />
                  <span>Inclusive Fellowship</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* YOUR SUPPORT */}
        <section className="blind-support section-padding">
          <div className="blind-container">
            <div className="blind-support-heading">
              <span className="blind-eyebrow">
                04 · YOUR LOVE CAN MAKE A DIFFERENCE
              </span>
              <h2>Your Love and Support Can Make a Difference</h2>

              <p>Dear friends, brothers and sisters in Christ,</p>

              <p>
                There are many blind and physically challenged people around us
                who need more than sympathy. They need someone who will listen
                to them, encourage them, pray with them, respect them and stand
                beside them with genuine love and compassion.
              </p>

              <p>
                A kind word can restore someone's hope. A loving visit can
                remove loneliness. A sincere prayer can strengthen a discouraged
                heart. A small act of kindness can bring a beautiful smile to
                someone's face.
              </p>

              <p>
                We lovingly invite you to become a part of this Compassion
                Ministry. Your prayers, encouragement, voluntary service and
                generous financial support can help us reach more blind and
                physically challenged people and extend Christ's love to those
                who need it most.
              </p>
            </div>

            <div className="blind-support-layout">
              <div className="blind-support-list">
                <h3>You Can Support This Ministry By</h3>

                {supportWays.map((item, index) => (
                  <div className="blind-support-item" key={item}>
                    <span>{String(index + 1).padStart(2, "0")}</span>
                    <CheckCircle size={19} />
                    <p>{item}</p>
                  </div>
                ))}
              </div>

              <div className="blind-support-quote">
                <div className="blind-support-quote-icon">
                  <Heart size={46} />
                </div>

                <p>
                  No contribution is too small when it is offered with a loving
                  and willing heart.
                </p>

                <span>
                  We sincerely welcome your prayers and support according to
                  your ability and willingness.
                </span>

                <div className="blind-support-quote-line" />
              </div>
            </div>

            <div className="blind-galatians-verse">
              <span className="blind-eyebrow">THE WORD OF GOD</span>
              <p>
                “And let us not be weary in well doing: for in due season we
                shall reap, if we faint not.”
              </p>
              <strong>GALATIANS 6:9 (KJV)</strong>
            </div>

            <p className="blind-support-closing">
              Let us join hands to bring hope to the discouraged, companionship
              to the lonely, encouragement to the struggling and the love of
              Christ to those who are often forgotten.
            </p>
          </div>
        </section>

        {/* JOIN HANDS */}
        <section className="blind-join">
          <div className="blind-join-inner">
            <div className="blind-join-icon">
              <HandHeart size={65} strokeWidth={1.2} />
            </div>

            <span className="blind-eyebrow">TOGETHER IN LOVE AND SERVICE</span>

            <h2>Join Hands With GOD'S FAMILY MINISTRY</h2>

            <p>
              Come, let us serve God by serving His people. Let us become
              instruments of His love, mercy and compassion. Together, we can
              make a meaningful difference in the lives of blind and physically
              challenged people.
            </p>

            <strong>GOD'S FAMILY MINISTRY</strong>
            <span>Serving God by Serving His People</span>

            <div className="blind-join-motto">
              We Love, We Care, We Share and We Pray for the Families of the
              World.
            </div>
          </div>
        </section>
        <BlindPeopleImages />

        {/* CONTACT */}
        <section className="blind-contact section-padding">
          <div className="blind-container">
            <SectionHeading
              eyebrow="WE ARE HERE TO PRAY WITH YOU"
              title="Contact Us for Prayer and Support"
              description="Connect with GOD'S FAMILY MINISTRY for deliverance prayer, healing prayer and spiritual counselling support."
            />

            <div className="blind-contact-grid">
              <article className="blind-contact-card">
                <div className="blind-contact-card-icon">
                  <Heart size={28} />
                </div>
                <h3>Deliverance Prayer Support</h3>
                <p>WhatsApp Prayer Support</p>
                <ContactLinks />
              </article>

              <article className="blind-contact-card">
                <div className="blind-contact-card-icon">
                  <HandHeart size={28} />
                </div>
                <h3>Prayer and Counselling</h3>
                <p>WhatsApp Prayer Support</p>
                <ContactLinks />
              </article>

              <article className="blind-contact-card">
                <div className="blind-contact-card-icon">
                  <HeartHandshake size={28} />
                </div>
                <h3>Healing Prayer Support</h3>
                <p>WhatsApp Prayer Support</p>
                <ContactLinks />
              </article>
            </div>

            <div className="blind-contact-footer">
              <Heart size={25} />
              <p>
                Your prayers, love and support can help us touch many more lives
                with compassion. May God bless you abundantly!
              </p>
            </div>
          </div>
        </section>

        <VideoContainer
          title="Blind and Disabled – Compassion Ministry Videos"
          categories={[requestedVideos.blindAndDisabled]}
          columns={3}
        />

        {/* CLOSING */}
        <section className="blind-closing">
          <div className="blind-closing-heart">
            <Heart size={40} />
          </div>

          <h2>
            EVERY LIFE IS PRECIOUS. EVERY PERSON DESERVES LOVE, DIGNITY, RESPECT
            AND COMPASSION.
          </h2>

          <p>
            Together, let us share the love of Jesus Christ and bring
            encouragement to those who are often forgotten.
          </p>

          <span>GOD BLESS YOU ABUNDANTLY</span>

          <div className="blind-closing-line" />

          <strong>GOD'S FAMILY – THE UNIVERSAL FAMILY</strong>
        </section>
      </main>
    </>
  );
}
