import {
  BookOpen,
  Heart,
  GraduationCap,
  Baby,
  Cross,
  Music,
  HandHeart,
  Users,
  ShieldCheck,
  Lightbulb,
  Church,
  BookMarked,
  Star,
  MessageCircle,
  Phone,
  Mail,
  ArrowRight,
  Quote,
  Sparkles,
  School,
  Gift,
  HeartHandshake,
  Send,
  CheckCircle2,
  Globe,
  HelpingHand,
} from "lucide-react";

import "../../styles/pages/events-and-programs/sunday-schools-page.css";
import VideoContainer from "../../components/common/VideoContainer";
import requestedVideos from "../../data/youtubeVideos/requestedVideos";

const prayerNumbers = [
  "+91 8754054789",
  "+91 9677486631",
  "+91 8124013328",
  "+91 8754685724",
];

const activities = [
  {
    number: "01",
    icon: BookOpen,
    title: "Bible Teaching for Children",
    description:
      "We encourage children to learn the Holy Bible through age-appropriate lessons, simple explanations, Bible stories and practical examples. Our aim is to help them understand God's Word and apply its teachings in their daily lives.",
  },
  {
    number: "02",
    icon: BookMarked,
    title: "Bible Stories and Lessons",
    description:
      "Children are introduced to inspiring biblical characters and events, including:",
    points: [
      "Creation and God's wonderful love.",
      "Noah and the Ark.",
      "Abraham and his faith.",
      "Joseph and his forgiveness.",
      "Moses and the deliverance of Israel.",
      "David and Goliath.",
      "Daniel and his faithfulness.",
      "Queen Esther and her courage.",
      "The birth of Jesus Christ.",
      "The miracles and teachings of Jesus.",
      "The death and resurrection of Jesus Christ.",
      "The lives and faith of the Apostles.",
    ],
    closing:
      "Through these lessons, children learn faith, courage, patience, obedience, forgiveness and trust in God.",
  },
  {
    number: "03",
    icon: HandHeart,
    title: "Prayer and Worship",
    description:
      "Children are encouraged to develop the habit of praying every day, thanking God for His blessings and bringing their needs before Him. They are also encouraged to participate in worship, praise and thanksgiving.",
  },
  {
    number: "04",
    icon: BookMarked,
    title: "Bible Memory Verses",
    description:
      "We encourage children to memorise meaningful Bible verses and understand their messages. God's Word can guide their thoughts, decisions, relationships and behaviour.",
  },
  {
    number: "05",
    icon: Music,
    title: "Christian Songs and Praise",
    description:
      "Singing Christian songs and hymns helps children express their love and gratitude to God. We encourage them to participate in praise and worship according to their age and abilities.",
  },
  {
    number: "06",
    icon: Heart,
    title: "Christian Moral and Character Education",
    description: "Children are taught important Christian values, including:",
    points: [
      "Love and compassion.",
      "Truthfulness and honesty.",
      "Obedience and discipline.",
      "Respect and humility.",
      "Forgiveness and patience.",
      "Sharing and caring.",
      "Kindness and generosity.",
      "Peace and unity.",
      "Responsibility and self-control.",
    ],
  },
  {
    number: "07",
    icon: Star,
    title: "Children's Special Programmes",
    description:
      "We encourage special programmes for children, such as Bible quizzes, memory verse competitions, drawing activities based on Bible stories, singing, storytelling and other creative learning opportunities.",
  },
  {
    number: "08",
    icon: Users,
    title: "Guidance for Parents and Families",
    description:
      "Parents play a vital role in the spiritual development of their children. We encourage families to pray together, read the Bible together and create a loving Christian environment at home.",
  },
  {
    number: "09",
    icon: HelpingHand,
    title: "Encouraging Children to Serve Others",
    description:
      "Children are encouraged to show kindness, help those in need, respect people from every background and demonstrate the love of Jesus through their words and actions.",
  },
  {
    number: "10",
    icon: Globe,
    title: "Online Sunday School and Bible Learning",
    description:
      "Where suitable arrangements are available, we encourage online Bible lessons and children's spiritual learning programmes so that children who cannot attend in person may also have opportunities to learn God's Word.",
  },
];

const missionPoints = [
  "Teach children the Holy Bible and important biblical truths.",
  "Help children understand the love, sacrifice and teachings of Jesus Christ.",
  "Encourage children to develop a personal relationship with God through prayer.",
  "Teach Christian values such as love, kindness, forgiveness, honesty and obedience.",
  "Help children distinguish between right and wrong through biblical instruction.",
  "Encourage children to respect their parents, elders, teachers and fellow human beings.",
  "Develop children's interest in Bible reading, worship and Christian fellowship.",
  "Help children discover and use their God-given talents for good purposes.",
  "Encourage children to become loving, caring and responsible members of society.",
  "Prepare the younger generation to become faithful witnesses of Jesus Christ.",
];

const scriptures = [
  {
    number: "01",
    reference: "Proverbs 22:6",
    verse:
      "Train up a child in the way he should go: and when he is old, he will not depart from it.",
  },
  {
    number: "02",
    reference: "Mark 10:14",
    verse:
      "But when Jesus saw it, he was much displeased, and said unto them, Suffer the little children to come unto me, and forbid them not: for of such is the kingdom of God.",
  },
  {
    number: "03",
    reference: "Proverbs 1:8",
    verse:
      "My son, hear the instruction of thy father, and forsake not the law of thy mother:",
  },
  {
    number: "04",
    reference: "Deuteronomy 6:6",
    verse:
      "And these words, which I command thee this day, shall be in thine heart:",
  },
  {
    number: "05",
    reference: "Deuteronomy 6:7",
    verse:
      "And thou shalt teach them diligently unto thy children, and shalt talk of them when thou sittest in thine house, and when thou walkest by the way, and when thou liest down, and when thou risest up.",
  },
  {
    number: "06",
    reference: "2 Timothy 3:15",
    verse:
      "And that from a child thou hast known the holy scriptures, which are able to make thee wise unto salvation through faith which is in Christ Jesus.",
  },
  {
    number: "07",
    reference: "Psalm 127:3",
    verse:
      "Lo, children are an heritage of the LORD: and the fruit of the womb is his reward.",
  },
  {
    number: "08",
    reference: "Ephesians 6:1",
    verse: "Children, obey your parents in the Lord: for this is right.",
  },
  {
    number: "09",
    reference: "Matthew 19:14",
    verse:
      "But Jesus said, Suffer little children, and forbid them not, to come unto me: for of such is the kingdom of heaven.",
  },
  {
    number: "10",
    reference: "Luke 2:52",
    verse:
      "And Jesus increased in wisdom and stature, and in favour with God and man.",
  },
];

const contactEmails = ["godsfamily2000@gmail.com", "godsfamily2001@gmail.com"];

function SundayPrayerContacts({ title }) {
  return (
    <div className="ss-contact-panel">
      <div className="ss-contact-panel-heading">
        <span className="ss-contact-panel-icon">
          <MessageCircle size={21} />
        </span>
        <div>
          <span>WE ARE HERE TO PRAY FOR YOU</span>
          <h3>{title}</h3>
        </div>
      </div>

      <div className="ss-phone-list">
        {prayerNumbers.map((number) => (
          <a
            key={number}
            href={`https://wa.me/${number.replace(/\D/g, "")}`}
            target="_blank"
            rel="noreferrer"
            className="ss-phone-link"
          >
            <span>
              <MessageCircle size={16} />
            </span>
            {number}
            <ArrowRight size={15} />
          </a>
        ))}
      </div>
    </div>
  );
}

function SundaySchools() {
  return (
    <main className="ss-page">
      {/* HERO */}
      <section className="ss-hero">
        <div className="ss-hero-pattern" />
        <div className="ss-container ss-hero-layout">
          <div className="ss-hero-content">
            <div className="ss-eyebrow ss-hero-eyebrow">
              <span />
              EVENTS AND PROGRAMMES
            </div>

            <p className="ss-hero-overline">
              GOD'S FAMILY – THE UNIVERSAL FAMILY
            </p>

            <h1>
              Sunday School
              <span>Programmes</span>
            </h1>

            <h2>
              Guiding Young Hearts to Know God, Love Jesus and Walk in His Ways
            </h2>

            <p className="ss-hero-description">
              Children are precious gifts from God. We desire to help every
              child discover that God loves them, Jesus Christ is their Saviour
              and the Bible is a wonderful guide for their lives.
            </p>

            <div className="ss-hero-verse">
              <Quote size={24} />
              <p>
                “Train up a child in the way he should go: and when he is old,
                he will not depart from it.”
              </p>
              <strong>PROVERBS 22:6 (KJV)</strong>
            </div>

            <a href="#ss-contact" className="ss-gold-button">
              Connect With Our Ministry <ArrowRight size={17} />
            </a>
          </div>

          <div className="ss-hero-visual">
            <div className="ss-hero-orbit ss-orbit-one" />
            <div className="ss-hero-orbit ss-orbit-two" />

            <div className="ss-hero-main-circle">
              <div className="ss-hero-main-icon">
                <BookOpen size={65} strokeWidth={1.3} />
              </div>
              <span>LEARN • LOVE • GROW</span>
              <strong>
                Growing in
                <br />
                God's Word
              </strong>
              <div className="ss-hero-circle-divider" />
              <small>CHILDREN'S SPIRITUAL JOURNEY</small>
            </div>

            <div className="ss-floating-card ss-floating-card-top">
              <span>
                <Heart size={19} />
              </span>
              Loved by God
            </div>
            <div className="ss-floating-card ss-floating-card-bottom">
              <span>
                <Star size={19} />
              </span>
              Growing in Faith
            </div>
          </div>
        </div>

        <div className="ss-hero-bottom">
          <span>KNOW GOD</span>
          <i />
          <span>LOVE JESUS</span>
          <i />
          <span>FOLLOW HIS WORD</span>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="ss-intro ss-section">
        <div className="ss-container ss-intro-layout">
          <div className="ss-intro-heading">
            <div className="ss-eyebrow">A FOUNDATION FOR LIFE</div>
            <h2>
              Every Child Deserves
              <span> a Strong Foundation of Faith</span>
            </h2>
            <div className="ss-heading-decoration">
              <span />
              <Star size={15} />
              <span />
            </div>
          </div>

          <div className="ss-intro-copy">
            <p>
              Children are a precious gift from God and a wonderful blessing to
              every family. They are the future generation, and guiding them in
              the right direction is one of the greatest responsibilities
              entrusted to parents, families and the Church.
            </p>
            <p>
              Childhood is an important season for developing faith, good
              character, love, kindness, obedience and respect for others. When
              children learn the Word of God from an early age, they can grow
              with a strong spiritual foundation and learn to make wise and
              God-honouring decisions throughout their lives.
            </p>
            <p>
              The Sunday School Ministry of GOD'S FAMILY is committed to
              encouraging children to know the Bible, understand the love of
              Jesus Christ, develop Christian values and grow in prayer and
              fellowship.
            </p>
            <p>
              Our desire is to help every child discover that God loves them,
              Jesus Christ is their Saviour and the Bible is a wonderful guide
              for their lives.
            </p>
          </div>
        </div>
      </section>

      {/* VISION */}
      <section className="ss-vision">
        <div className="ss-container ss-vision-layout">
          <div className="ss-vision-icon">
            <GraduationCap size={55} strokeWidth={1.3} />
          </div>
          <div className="ss-vision-content">
            <div className="ss-eyebrow ss-eyebrow-light">OUR VISION</div>
            <h2>Raising a Generation Rooted in God's Word</h2>
            <p>
              Our vision is to raise a generation of children who know God, love
              Jesus Christ, respect His Word and live according to biblical
              values.
            </p>
            <p>
              We desire to see children grow into responsible, compassionate,
              prayerful and faithful individuals who become a blessing to their
              families, churches and communities.
            </p>
          </div>
          <div className="ss-vision-decoration">
            <BookOpen size={100} strokeWidth={0.8} />
          </div>
        </div>
      </section>

      {/* MISSION */}
      <section className="ss-mission ss-section">
        <div className="ss-container">
          <div className="ss-section-heading">
            <div className="ss-eyebrow">OUR PURPOSE AND COMMITMENT</div>
            <h2>Our Mission</h2>
            <p>
              Through Sunday School Programmes and children's spiritual
              activities, we seek to:
            </p>
          </div>

          <div className="ss-mission-grid">
            {missionPoints.map((point, index) => (
              <div className="ss-mission-item" key={point}>
                <span className="ss-mission-number">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <CheckCircle2 size={19} />
                <p>{point}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRAYER CONTACTS */}
      <section className="ss-prayer-contacts ss-section">
        <div className="ss-container">
          <div className="ss-contact-intro">
            <div className="ss-eyebrow">PRAYER SUPPORT</div>
            <h2>We Are Here to Pray for You</h2>
            <p>
              If you or your family need prayer, you are welcome to connect with
              GOD'S FAMILY through WhatsApp.
            </p>
          </div>
          <div className="ss-prayer-contact-grid">
            <SundayPrayerContacts title="Emergency Prayerline Contact Number" />
            <SundayPrayerContacts title="Emergency Prayerline Phone Number" />
          </div>
        </div>
      </section>

      {/* ACTIVITIES */}
      <section className="ss-activities ss-section">
        <div className="ss-container">
          <div className="ss-section-heading">
            <div className="ss-eyebrow">LEARNING THROUGH FAITH</div>
            <h2>Our Sunday School Activities</h2>
            <p>
              Helping children understand God's Word through teaching, worship,
              prayer, fellowship and meaningful activities.
            </p>
          </div>

          <div className="ss-activities-grid">
            {activities.map((activity) => {
              const Icon = activity.icon;

              return (
                <article className="ss-activity-card" key={activity.number}>
                  <div className="ss-activity-top">
                    <span className="ss-activity-number">
                      {activity.number}
                    </span>
                    <span className="ss-activity-icon">
                      <Icon size={27} strokeWidth={1.6} />
                    </span>
                  </div>

                  <h3>{activity.title}</h3>
                  <p>{activity.description}</p>

                  {activity.points && (
                    <ul className="ss-activity-list">
                      {activity.points.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                  )}

                  {activity.closing && (
                    <p className="ss-activity-closing">{activity.closing}</p>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* IMPORTANCE */}
      <section className="ss-importance ss-section">
        <div className="ss-container ss-importance-layout">
          <div className="ss-importance-visual">
            <div className="ss-importance-circle">
              <div className="ss-importance-icon">
                <School size={58} strokeWidth={1.3} />
              </div>
              <span>FAITH</span>
              <strong>
                Growing
                <br />
                Together
              </strong>
            </div>
            <div className="ss-importance-tag">
              <Heart size={17} /> Seeds of Faith
            </div>
          </div>

          <div className="ss-importance-content">
            <div className="ss-eyebrow">BUILDING LIVES THROUGH THE WORD</div>
            <h2>Why Sunday School Is Important</h2>
            <p>
              Sunday School is not simply a weekly gathering or a classroom
              activity. It is an opportunity to plant the seeds of faith, truth,
              love and godly character in the hearts of children.
            </p>
            <p>
              When children learn to pray, read the Bible, forgive others, speak
              truthfully and show kindness, these lessons can influence their
              entire lives.
            </p>
            <p>
              We believe that children should not only learn Bible stories but
              also understand how to follow Jesus Christ in their everyday
              activities, relationships and decisions.
            </p>
            <div className="ss-importance-highlight">
              Our desire is to encourage every child to grow in wisdom,
              knowledge, faith and love.
            </div>
          </div>
        </div>
      </section>

      {/* REPEATED PRAYER CONTACTS */}
      <section className="ss-repeat-contacts">
        <div className="ss-container">
          <div className="ss-repeat-heading">
            <MessageCircle size={25} />
            <div>
              <span>GOD'S FAMILY PRAYER SUPPORT</span>
              <h2>Emergency Prayerline Contacts</h2>
            </div>
          </div>
          <div className="ss-repeat-number-grid">
            {prayerNumbers.map((number) => (
              <a
                key={number}
                href={`https://wa.me/${number.replace(/\D/g, "")}`}
                target="_blank"
                rel="noreferrer"
              >
                <MessageCircle size={17} />
                {number}
                <ArrowRight size={15} />
              </a>
            ))}
          </div>
          <p>Both contact lists above are WhatsApp contact numbers.</p>
        </div>
      </section>

      {/* SCRIPTURES */}
      <section className="ss-scriptures ss-section">
        <div className="ss-container">
          <div className="ss-section-heading">
            <div className="ss-eyebrow">THE FOUNDATION OF OUR TEACHING</div>
            <h2>Holy Bible Verses</h2>
            <p>Children and the Word of God – King James Version (KJV)</p>
          </div>

          <div className="ss-scripture-grid">
            {scriptures.map((scripture) => (
              <article
                className={`ss-scripture-card ${
                  scripture.number === "01" ? "ss-scripture-featured" : ""
                }`}
                key={scripture.number}
              >
                <span className="ss-scripture-number">{scripture.number}</span>
                <Quote size={22} className="ss-scripture-quote-icon" />
                <p>“{scripture.verse}”</p>
                <strong>{scripture.reference}</strong>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* PARENTS AND CHILDREN INVITATION */}
      <section className="ss-invitation ss-section">
        <div className="ss-container ss-invitation-layout">
          <div className="ss-invitation-side">
            <div className="ss-invitation-symbol">
              <HeartHandshake size={54} strokeWidth={1.3} />
            </div>
            <span>A LOVING INVITATION</span>
            <strong>Parents & Children</strong>
            <div className="ss-invitation-side-line" />
            <small>GROWING TOGETHER IN CHRIST</small>
          </div>

          <div className="ss-invitation-content">
            <div className="ss-eyebrow">COME AND GROW IN FAITH</div>
            <h2>A Special Invitation to Parents and Children</h2>

            <h3>Dear Parents, Guardians and Children,</h3>
            <p>
              Your children are precious gifts entrusted to you by God. Along
              with providing education, food, clothing and other necessities,
              one of the greatest gifts you can give them is a strong spiritual
              foundation.
            </p>
            <p>
              We warmly invite parents and guardians to encourage their children
              to participate in Sunday School Programmes, Bible lessons, prayer
              meetings and other Christian learning activities organised by
              GOD'S FAMILY, wherever available.
            </p>

            <div className="ss-child-message">
              <span>
                <Baby size={26} />
              </span>
              <div>
                <h3>Dear Children, Jesus Loves You!</h3>
                <p>
                  He wants you to grow in love, wisdom, kindness and faith.
                  Learn His Word, pray every day, respect your parents, love
                  others and always choose what is right.
                </p>
              </div>
            </div>

            <p className="ss-invitation-ending">
              Let us work together to guide our children towards a beautiful
              future founded upon the everlasting Word of God.
            </p>
          </div>
        </div>
      </section>

      {/* PRAYER FOR CHILDREN */}
      <section className="ss-prayer-section">
        <div className="ss-container ss-prayer-inner">
          <div className="ss-prayer-heading">
            <span className="ss-prayer-icon">
              <HandHeart size={34} />
            </span>
            <div>
              <div className="ss-eyebrow ss-eyebrow-light">
                OUR HEARTFELT PRAYER
              </div>
              <h2>Our Prayer for Children</h2>
            </div>
          </div>

          <div className="ss-prayer-body">
            <p className="ss-prayer-address">Heavenly Father,</p>
            <p>
              We thank You for the precious gift of children. Every child is
              wonderfully created and loved by You. We bring all children before
              Your holy presence and ask You to bless, protect and guide them
              throughout their lives.
            </p>
            <p>
              Give them wisdom to learn, courage to face difficulties, strength
              to overcome temptations and understanding to choose the right
              path. Fill their hearts with love, kindness, obedience, humility
              and compassion.
            </p>
            <p>
              Bless their parents, teachers, Sunday School teachers and all
              those who guide them. Give them patience, wisdom and dedication to
              teach children Your Word faithfully.
            </p>
            <p>
              May every child grow in the knowledge of Your truth and become a
              blessing to their family, Church and society.
            </p>
            <p>
              Lead them in Your ways and help them become faithful followers of
              our Lord Jesus Christ.
            </p>
            <p className="ss-prayer-amen">
              In the precious name of Jesus Christ, we pray. Amen.
            </p>
          </div>
        </div>
      </section>

      {/* SUPPORT */}
      <section className="ss-support ss-section">
        <div className="ss-container ss-support-layout">
          <div className="ss-support-content">
            <div className="ss-eyebrow">PARTNER WITH OUR MISSION</div>
            <h2>Support Our Sunday School Ministry</h2>
            <h3>Dear Brothers and Sisters in Christ,</h3>
            <p>
              Teaching children the Word of God is an investment in the
              spiritual future of the next generation.
            </p>
            <p>
              We invite prayer partners, churches, Christian organisations and
              generous supporters to encourage our Sunday School and children's
              ministry activities through prayer, voluntary contributions, Bible
              materials, educational resources and other forms of assistance.
            </p>
            <p>
              Your support may help provide suitable learning materials, Bibles,
              children's books, teaching resources and opportunities for
              children to participate in spiritual programmes, according to the
              needs of the ministry and available resources.
            </p>

            <div className="ss-support-note">
              <ShieldCheck size={22} />
              <p>
                Every contribution is voluntary and will be handled with
                responsibility and transparency.
              </p>
            </div>

            <p className="ss-support-closing">
              Together, let us plant the seeds of God's Word in young hearts and
              encourage a generation that lives for the glory of Jesus Christ.
            </p>
          </div>

          <div className="ss-support-art">
            <div className="ss-support-art-circle">
              <Gift size={58} strokeWidth={1.2} />
            </div>
            <span>INVEST IN THE NEXT GENERATION</span>
            <strong>Plant Seeds of Faith</strong>
            <div className="ss-support-art-line" />
            <p>Every child deserves the opportunity to learn God's Word.</p>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section className="ss-contact-section" id="ss-contact">
        <div className="ss-container">
          <div className="ss-contact-heading">
            <div className="ss-eyebrow">WE WELCOME YOUR CONNECTION</div>
            <h2>Contact Us</h2>
            <p>GOD'S FAMILY MINISTRY</p>
          </div>

          <div className="ss-contact-layout">
            <div className="ss-contact-founder">
              <div className="ss-founder-icon">
                <Church size={39} />
              </div>
              <span>FOUNDER CUM PRESIDENT</span>
              <h3>Pastor P. R. Pani</h3>
              <div className="ss-founder-divider" />
              <p>GOD'S FAMILY – THE UNIVERSAL FAMILY</p>
            </div>

            <div className="ss-contact-details">
              <div className="ss-contact-detail-heading">
                <MessageCircle size={22} />
                <h3>Mobile / WhatsApp</h3>
              </div>

              <div className="ss-contact-phone-grid">
                {prayerNumbers.map((number) => (
                  <a
                    href={`https://wa.me/${number.replace(/\D/g, "")}`}
                    key={number}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <MessageCircle size={17} />
                    {number}
                  </a>
                ))}
              </div>

              <div className="ss-contact-detail-heading ss-email-heading">
                <Mail size={22} />
                <h3>Email</h3>
              </div>

              <div className="ss-email-list">
                {contactEmails.map((email) => (
                  <a href={`mailto:${email}`} key={email}>
                    {email}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <VideoContainer
        title="Ministry Videos"
        categories={[requestedVideos.sundaySchools]}
        columns={3}
      />
      {/* CLOSING */}
      <section className="ss-closing">
        <div className="ss-container ss-closing-inner">
          <div className="ss-closing-icon">
            <Cross size={38} />
          </div>
          <div className="ss-eyebrow ss-eyebrow-light">
            GOD'S FAMILY – SERVING GOD BY SERVING HIS PEOPLE
          </div>
          <h2>
            “Let the children come to Jesus, learn His Word, experience His love
            and grow into a generation that glorifies God!”
          </h2>
          <div className="ss-closing-divider" />
          <p className="ss-closing-motto">
            WE LOVE, WE CARE, WE SHARE AND WE PRAY FOR THE FAMILIES OF THE
            WORLD.
          </p>
          <span>GOD BLESS EVERY CHILD AND EVERY FAMILY.</span>
        </div>
      </section>
    </main>
  );
}

export default SundaySchools;
