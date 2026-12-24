import {
  ArrowRight,
  Baby,
  BookOpen,
  Brain,
  GraduationCap,
  Heart,
  HeartHandshake,
  HeartPulse,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  Star,
  Users,
  Cross,
  Mail,
} from "lucide-react";
import "../../styles/pages/blessings/children-blessing-page.css";
import BabyBlessingImages from "../Gallery/BabyBlessingImages";
import SEO from "../../components/common/SEO";
import VideoContainer from "../../components/common/VideoContainer";
import requestedVideos from "../../data/youtubeVideos/requestedVideos";

const prayerNumbers = [
  { display: "+91 8754 054789", number: "918754054789" },
  { display: "+91 9677 486631", number: "919677486631" },
  { display: "+91 8124 013328", number: "918124013328" },
  { display: "+91 8754 685724", number: "918754685724" },
];

const prayerAreas = [
  {
    number: "01",
    icon: Brain,
    title: "WISDOM AND UNDERSTANDING",
    description:
      "May children grow in wisdom, knowledge, understanding, good judgement and the ability to make right decisions in their lives.",
  },
  {
    number: "02",
    icon: GraduationCap,
    title: "EDUCATION AND ACADEMIC SUCCESS",
    description:
      "We pray for concentration, memory, learning ability, confidence, discipline, good teachers and opportunities for education and future careers.",
  },
  {
    number: "03",
    icon: HeartPulse,
    title: "GOOD HEALTH AND HEALING",
    description:
      "We pray for children suffering from sickness, physical weakness, chronic health difficulties and other challenges. We seek God's comfort, strength and healing while encouraging parents to obtain appropriate medical care.",
  },
  {
    number: "04",
    icon: ShieldCheck,
    title: "DIVINE PROTECTION AND DELIVERANCE",
    description:
      "We pray for protection from harmful influences, dangerous situations, addictions, abuse, fear, negative habits and destructive behaviour. We ask God to guide children towards what is good, truthful and righteous.",
  },
  {
    number: "05",
    icon: HeartHandshake,
    title: "GOOD CHARACTER AND OBEDIENCE",
    description:
      "We pray that children may grow in love, kindness, honesty, humility, discipline, respect for parents and teachers, and compassion towards others.",
  },
  {
    number: "06",
    icon: Star,
    title: "TALENTS, SKILLS AND BRIGHT FUTURE",
    description:
      "We pray that children may discover and develop their God-given abilities, talents, creativity and skills, and receive guidance in choosing the right educational and professional paths.",
  },
  {
    number: "07",
    icon: Cross,
    title: "SPIRITUAL GROWTH AND SALVATION",
    description:
      "We pray that children may know the love of Jesus Christ, learn the Word of God, develop a personal faith and grow in prayer, holiness and godly character.",
  },
  {
    number: "08",
    icon: Heart,
    title: "PEACE AND HAPPINESS IN FAMILY LIFE",
    description:
      "We pray for children who are growing up in troubled homes, broken families or difficult circumstances. May they receive love, care, emotional support and a peaceful environment.",
  },
];

const scriptures = [
  {
    reference: "Proverbs 22:6",
    verse:
      "Train up a child in the way he should go: and when he is old, he will not depart from it.",
  },
  {
    reference: "Isaiah 54:13",
    verse:
      "And all thy children shall be taught of the LORD; and great shall be the peace of thy children.",
  },
  {
    reference: "Luke 2:52",
    verse:
      "And Jesus increased in wisdom and stature, and in favour with God and man.",
  },
  {
    reference: "James 1:5",
    verse:
      "If any of you lack wisdom, let him ask of God, that giveth to all men liberally, and upbraideth not; and it shall be given him.",
  },
  {
    reference: "Psalm 127:3",
    verse:
      "Lo, children are an heritage of the LORD: and the fruit of the womb is his reward.",
  },
  {
    reference: "3 John 1:2",
    verse:
      "Beloved, I wish above all things that thou mayest prosper and be in health, even as thy soul prospereth.",
  },
  {
    reference: "Philippians 4:13",
    verse: "I can do all things through Christ which strengtheneth me.",
  },
  {
    reference: "Proverbs 3:5–6",
    verse:
      "Trust in the LORD with all thine heart; and lean not unto thine own understanding. In all thy ways acknowledge him, and he shall direct thy paths.",
  },
  {
    reference: "Psalm 91:11",
    verse:
      "For he shall give his angels charge over thee, to keep thee in all thy ways.",
  },
  {
    reference: "Mark 10:14",
    verse:
      "But when Jesus saw it, he was much displeased, and said unto them, Suffer the little children to come unto me, and forbid them not: for of such is the kingdom of God.",
  },
];

const parentRequests = [
  "Individual Children's Blessing Prayer.",
  "Special Family Prayer.",
  "Healing and Deliverance Prayer.",
  "Education and Examination Prayer.",
  "Wisdom, Knowledge and Understanding Prayer.",
  "Protection and Spiritual Growth Prayer.",
  "Fasting Prayer Support.",
];

function ChildrenWhatsAppLinks({ compact = false }) {
  return (
    <div
      className={`children-whatsapp-list ${
        compact ? "children-whatsapp-list-compact" : ""
      }`}
    >
      {prayerNumbers.map((item) => (
        <a
          key={item.number}
          href={`https://wa.me/${item.number}?text=${encodeURIComponent(
            "Hello GOD'S FAMILY MINISTRY, I would like to request a special prayer for my child.",
          )}`}
          target="_blank"
          rel="noreferrer"
        >
          <MessageCircle size={17} />
          <span>{item.display}</span>
          <ArrowRight size={15} />
        </a>
      ))}
    </div>
  );
}

function ChildrenPrayerContact({ title, description }) {
  return (
    <div className="children-contact-card">
      <div className="children-contact-icon">
        <MessageCircle size={24} />
      </div>
      <div className="children-contact-copy">
        <h3>{title}</h3>
        <p>{description}</p>
        <ChildrenWhatsAppLinks compact />
      </div>
    </div>
  );
}

export default function ChildrenBlessing() {
  return (
    <>
      <SEO
        title="Ministry Among Poor Children"
        description="Discover our ministry among underprivileged children, sharing love, encouragement and compassionate support."
        path="/poor-children"
      />

      <main className="children-page">
        {/* Hero */}
        <section className="children-hero">
          <div className="children-hero-pattern" />
          <div className="children-hero-inner">
            <div className="children-hero-symbol">
              <Baby size={42} strokeWidth={1.5} />
            </div>

            <span className="children-eyebrow">
              GOD'S FAMILY MINISTRY · BLESSINGS
            </span>

            <h1>CHILDREN BLESSING</h1>

            <p className="children-hero-subtitle">
              Special Prayer Ministry for Children's Wisdom, Understanding, Good
              Health, Protection and Bright Future
            </p>

            <div className="children-hero-verse">
              <BookOpen size={21} />
              <p>
                “And Jesus increased in wisdom and stature, and in favour with
                God and man.”
              </p>
              <span>Luke 2:52 (KJV)</span>
            </div>

            <a href="#children-prayer-contact" className="children-primary-btn">
              Request Prayer <ArrowRight size={17} />
            </a>
          </div>
          <div className="children-hero-bottom">
            <span>PRECIOUS GIFTS</span>
            <span className="children-hero-bottom-line" />
            <span>BRIGHT FUTURES</span>
          </div>
        </section>

        {/* Introduction */}
        <section className="children-intro section-space">
          <div className="children-intro-aside">
            <span className="children-section-label">A GIFT FROM GOD</span>
            <div className="children-intro-art">
              <div className="children-intro-art-circle">
                <Baby size={76} strokeWidth={1.2} />
              </div>
              <Sparkles
                className="children-art-sparkle sparkle-one"
                size={25}
              />
              <Heart className="children-art-sparkle sparkle-two" size={27} />
            </div>
            <h3>Every Child Is Precious</h3>
            <p>
              Their lives, dreams and futures deserve love, care, guidance and
              prayer.
            </p>
          </div>

          <div className="children-intro-content">
            <span className="children-section-label">OUR SPECIAL MINISTRY</span>
            <h2>CHILDREN ARE PRECIOUS GIFTS FROM ALMIGHTY GOD!</h2>

            <p>
              Children bring happiness, laughter, love and hope into a family.
              Their innocent smiles, little dreams, questions and growing
              abilities fill the hearts of parents with joy. Every parent
              desires to see their children healthy, happy, intelligent,
              obedient, successful and spiritually strong.
            </p>

            <p>
              However, raising children in today's world is not always easy.
              Many parents face challenges concerning their children's health,
              education, behaviour, friendships, emotional well-being, future
              careers and spiritual lives. Some children suffer from sickness
              and physical weakness. Some struggle with fear, anxiety, lack of
              confidence, learning difficulties or poor academic performance.
              Others are influenced by harmful habits, negative friendships and
              unhealthy environments.
            </p>

            <p>
              Some parents are deeply worried because their children are not
              growing in the direction they had hoped. Some are praying for
              healing, wisdom, understanding, good character, protection and a
              bright future for their sons and daughters.
            </p>

            <p>
              At GOD’S FAMILY MINISTRY, we believe that children are precious
              gifts entrusted to parents by Almighty God. Therefore, we have a
              special CHILDREN BLESSING PRAYER MINISTRY to pray for the present
              lives and future generations of children.
            </p>

            <div className="children-intro-highlight">
              <HeartHandshake size={25} />
              <strong>
                We lovingly bring the needs of children and their families
                before Almighty God in prayer.
              </strong>
            </div>
          </div>
        </section>

        {/* Prayer contacts */}
        <section
          className="children-contact-section"
          id="children-prayer-contact"
        >
          <div className="children-container">
            <div className="children-contact-heading">
              <span className="children-section-label">
                WE ARE HERE TO PRAY
              </span>
              <h2>CHILDREN BLESSINGS PRAYER CONTACT</h2>
              <p>
                Parents are welcome to contact GOD’S FAMILY MINISTRY and share
                their children's prayer requests.
              </p>
            </div>

            <div className="children-contact-grid">
              <ChildrenPrayerContact
                title="CHILDREN BLESSINGS PRAYER CONTACT NUMBER"
                description="Connect with us through WhatsApp to share your child's prayer needs."
              />
              <ChildrenPrayerContact
                title="CHILDREN BLESSINGS PRAYER PHONE NUMBER"
                description="Reach our ministry through the WhatsApp contact numbers below."
              />
            </div>
          </div>
        </section>

        {/* Special prayers */}
        <section className="children-prayers section-space">
          <div className="children-container">
            <div className="children-section-heading">
              <span className="children-section-label">
                COVERING EVERY NEED IN PRAYER
              </span>
              <h2>OUR SPECIAL PRAYERS FOR CHILDREN</h2>
              <p>
                Through personal prayer, family intercession and fasting prayer
                programmes, we bring children's needs before God and seek His
                wisdom, protection, mercy and guidance.
              </p>
              <div className="children-heading-decoration">
                <span />
                <Heart size={17} />
                <span />
              </div>
            </div>

            <p className="children-pray-specially">We specially pray for:</p>

            <div className="children-prayer-grid">
              {prayerAreas.map((item) => {
                const Icon = item.icon;

                return (
                  <article className="children-prayer-card" key={item.number}>
                    <div className="children-prayer-card-top">
                      <span className="children-prayer-number">
                        {item.number}
                      </span>
                      <div className="children-prayer-icon">
                        <Icon size={26} strokeWidth={1.7} />
                      </div>
                    </div>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                    <div className="children-card-bottom-line" />
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Additional contacts */}
        <section className="children-contact-strip">
          <div className="children-container children-contact-strip-inner">
            <div>
              <span className="children-section-label">
                LET US PRAY TOGETHER
              </span>
              <h2>CHILDREN BLESSINGS PRAYER MOBILE NUMBER</h2>
              <p>
                Share your prayer request with our ministry through WhatsApp.
              </p>
            </div>
            <ChildrenWhatsAppLinks />
          </div>
        </section>

        <section className="children-contact-strip children-contact-strip-light">
          <div className="children-container children-contact-strip-inner">
            <div>
              <span className="children-section-label">STAY CONNECTED</span>
              <h2>CHILDREN BLESSINGS PRAYER WHATSAPP NUMBER</h2>
              <p>We welcome your children's prayer requests.</p>
            </div>
            <ChildrenWhatsAppLinks />
          </div>
        </section>

        {/* Scriptures */}
        <section className="children-scriptures section-space">
          <div className="children-container">
            <div className="children-section-heading">
              <span className="children-section-label">THE WORD OF GOD</span>
              <h2>GOD'S WORD FOR OUR CHILDREN</h2>
              <p>
                Let the promises and teachings of the Holy Bible guide,
                encourage and strengthen every child and family.
              </p>
            </div>

            <div className="children-scripture-grid">
              {scriptures.map((item, index) => (
                <article
                  className="children-scripture-card"
                  key={item.reference}
                >
                  <div className="children-scripture-top">
                    <span>{String(index + 1).padStart(2, "0")}</span>
                    <BookOpen size={20} />
                  </div>
                  <h3>{item.reference}</h3>
                  <p>“{item.verse}”</p>
                  <span className="children-scripture-version">
                    HOLY BIBLE · KJV
                  </span>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Parents invitation */}
        <section className="children-parent-invitation">
          <div className="children-container children-parent-inner">
            <div className="children-parent-symbol">
              <Users size={43} />
            </div>
            <div className="children-parent-content">
              <span className="children-section-label">
                A MESSAGE TO EVERY PARENT
              </span>
              <h2>DEAR PARENTS, LET US PRAY FOR YOUR CHILDREN!</h2>
              <p>
                Dear parents, your children need your love, guidance,
                encouragement and prayers. Never stop praying for them. Even
                when you face difficulties in their education, health, behaviour
                or future, continue to guide them with patience and faith.
              </p>
              <p>
                We warmly invite you to contact GOD’S FAMILY MINISTRY and share
                your children's prayer requests. We will lovingly pray for their
                wisdom, understanding, good health, healing, protection,
                deliverance, education, talents, spiritual growth and bright
                future.
              </p>
            </div>
          </div>
        </section>

        {/* Prayer support options */}
        <section className="children-support section-space">
          <div className="children-container">
            <div className="children-section-heading">
              <span className="children-section-label">
                WE WELCOME YOUR REQUESTS
              </span>
              <h2>YOU MAY REQUEST</h2>
              <p>
                We welcome parents and families to seek prayer support for their
                children's needs.
              </p>
            </div>

            <div className="children-support-grid">
              {parentRequests.map((request, index) => (
                <div className="children-support-item" key={request}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <Heart size={19} />
                  <p>{request}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Final contact */}
        <section className="children-final-contact">
          <div className="children-container">
            <div className="children-final-contact-heading">
              <span className="children-section-label">
                CHILDREN BLESSING PRAYER SUPPORT
              </span>
              <h2>WHATSAPP PRAYER SUPPORT</h2>
              <p>
                Contact GOD’S FAMILY MINISTRY. We will be glad to receive your
                prayer request.
              </p>
            </div>

            <ChildrenWhatsAppLinks />

            <div className="children-ministry-signature">
              <HeartHandshake size={30} />
              <h3>GOD’S FAMILY MINISTRY</h3>
              <p>Serving God by Serving His People</p>
            </div>
            <BabyBlessingImages />
          </div>
        </section>

        <VideoContainer
          title="Children Blessing – Ministry Videos"
          categories={[requestedVideos.childrenBlessing]}
          columns={3}
        />
        {/* Closing */}
        <section className="children-closing">
          <div className="children-closing-inner">
            <Sparkles size={27} />
            <h2>
              LET US RAISE A GENERATION FILLED WITH WISDOM, FAITH AND LOVE
            </h2>
            <p>
              Let us raise a generation filled with wisdom, faith, love,
              kindness and godly character. May our children become a blessing
              to their families, society and the world.
            </p>
            <p className="children-closing-final">
              Dear parents, bring your children before the Lord in prayer. Their
              lives, dreams and futures are precious. May God's wisdom, grace,
              protection and peace be with every child!
            </p>
            <span className="children-closing-amen">AMEN</span>
          </div>
        </section>
      </main>
    </>
  );
}
