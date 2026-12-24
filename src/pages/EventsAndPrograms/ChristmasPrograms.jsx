import {
  Baby,
  BookOpen,
  CalendarDays,
  CheckCircle2,
  ChevronRight,
  Church,
  Gift,
  Heart,
  HeartHandshake,
  HelpingHand,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Snowflake,
  Sparkles,
  Star,
  Users,
  Utensils,
  HandHeart,
  Shirt,
  Music,
  Cross,
  Quote,
  Send,
} from "lucide-react";

import "../../styles/pages/events-and-programs/christmas-programs-page.css";
import ChristmasImages from "../Gallery/ChristmasImages";
import VideoContainer from "../../components/common/VideoContainer";
import requestedVideos from "../../data/youtubeVideos/requestedVideos";

const prayerNumbers = [
  { number: "+91 8754054789", link: "918754054789" },
  { number: "+91 9677486631", link: "919677486631" },
  { number: "+91 8124013328", link: "918124013328" },
  { number: "+91 8754685724", link: "918754685724" },
];

const outreachGroups = [
  "Blind people",
  "Persons with disabilities",
  "People affected by leprosy",
  "Beggars and destitute individuals",
  "Orphans and fatherless children",
  "Underprivileged children",
  "Poor families",
  "Widows",
];

const christmasActivities = [
  {
    icon: Gift,
    title: "Christmas and New Year Celebrations",
    description:
      "Organising special Christmas and New Year celebration programmes.",
  },
  {
    icon: Music,
    title: "Christmas Carols",
    description:
      "Singing Christmas carols and sharing the message of Jesus Christ.",
  },
  {
    icon: Church,
    title: "Prayer and Worship",
    description: "Holding special prayers, worship and fellowship meetings.",
  },
  {
    icon: BookOpen,
    title: "Sharing the Gospel",
    description:
      "Sharing the Gospel and the wonderful story of the birth of Jesus.",
  },
  {
    icon: Utensils,
    title: "Food and Meals",
    description: "Distributing food, meals and refreshments to people in need.",
  },
  {
    icon: Shirt,
    title: "Clothing Assistance",
    description: "Providing new clothes and essential clothing.",
  },
  {
    icon: Snowflake,
    title: "Winter Care",
    description:
      "Distributing sweaters, blankets and winter clothing to those in need.",
  },
  {
    icon: HelpingHand,
    title: "Daily Necessities",
    description:
      "Providing basic daily-use materials and essential necessities.",
  },
  {
    icon: Baby,
    title: "Children's Gifts",
    description:
      "Arranging special programmes and gifts for orphaned and underprivileged children.",
  },
  {
    icon: HeartHandshake,
    title: "Visits and Encouragement",
    description:
      "Visiting and encouraging widows, disabled people, leprosy-affected individuals and destitute families.",
  },
];

const bibleVerses = [
  {
    reference: "Luke 2:10–11",
    text: "And the angel said unto them, Fear not: for, behold, I bring you good tidings of great joy, which shall be to all people. For unto you is born this day in the city of David a Saviour, which is Christ the Lord.",
  },
  {
    reference: "John 3:16",
    text: "For God so loved the world, that he gave his only begotten Son, that whosoever believeth in him should not perish, but have everlasting life.",
  },
  {
    reference: "Matthew 25:40",
    text: "And the King shall answer and say unto them, Verily I say unto you, Inasmuch as ye have done it unto one of the least of these my brethren, ye have done it unto me.",
  },
  {
    reference: "Acts 20:35",
    text: "I have shewed you all things, how that so labouring ye ought to support the weak, and to remember the words of the Lord Jesus, how he said, It is more blessed to give than to receive.",
  },
  {
    reference: "Hebrews 13:16",
    text: "But to do good and to communicate forget not: for with such sacrifices God is well pleased.",
  },
  {
    reference: "James 1:27",
    text: "Pure religion and undefiled before God and the Father is this, To visit the fatherless and widows in their affliction, and to keep himself unspotted from the world.",
  },
  {
    reference: "Proverbs 19:17",
    text: "He that hath pity upon the poor lendeth unto the LORD; and that which he hath given will he pay him again.",
  },
  {
    reference: "2 Corinthians 9:7",
    text: "Every man according as he purposeth in his heart, so let him give; not grudgingly, or of necessity: for God loveth a cheerful giver.",
  },
];

const sponsorshipItems = [
  {
    icon: Utensils,
    title: "Christmas Meals",
    description: "Christmas meals and food distribution.",
  },
  {
    icon: Shirt,
    title: "Clothing",
    description: "New clothes and winter clothing.",
  },
  {
    icon: Gift,
    title: "Children's Gifts",
    description:
      "Gifts and educational materials for orphaned and underprivileged children.",
  },
  {
    icon: HelpingHand,
    title: "Essential Materials",
    description: "Essential daily-use materials for poor families.",
  },
  {
    icon: Users,
    title: "Special Programmes",
    description:
      "Special Christmas and New Year programmes for widows and vulnerable communities.",
  },
];

function PrayerContactPanel({ title }) {
  return (
    <div className="cp-prayer-panel">
      <div className="cp-prayer-panel-heading">
        <span className="cp-prayer-icon">
          <MessageCircle size={21} />
        </span>
        <div>
          <span className="cp-prayer-eyebrow">WE ARE HERE TO PRAY FOR YOU</span>
          <h3>{title}</h3>
        </div>
      </div>

      <div className="cp-prayer-number-grid">
        {prayerNumbers.map((item) => (
          <a
            href={`https://wa.me/${item.link}`}
            target="_blank"
            rel="noreferrer"
            className="cp-prayer-number"
            key={item.link}
          >
            <MessageCircle size={16} />
            <span>{item.number}</span>
            <ChevronRight size={15} />
          </a>
        ))}
      </div>
    </div>
  );
}

function ChristmasPrograms() {
  return (
    <main className="cp-page">
      {/* HERO */}
      <section className="cp-hero">
        <div className="cp-hero-pattern" aria-hidden="true">
          <span className="cp-star cp-star-one">✦</span>
          <span className="cp-star cp-star-two">✧</span>
          <span className="cp-star cp-star-three">✦</span>
          <span className="cp-star cp-star-four">✧</span>
          <span className="cp-star cp-star-five">✦</span>
        </div>

        <div className="cp-container cp-hero-layout">
          <div className="cp-hero-content">
            <div className="cp-hero-kicker">
              <span />
              GOD'S FAMILY MINISTRY
              <span />
            </div>

            <p className="cp-hero-overline">CHRISTMAS & NEW YEAR OUTREACH</p>

            <h1>
              Christmas
              <span>Programs</span>
              <small>& New Year Programs</small>
            </h1>

            <p className="cp-hero-tagline">
              Sharing the Love of Christ – Bringing Joy, Hope and Smiles to
              Needy Hearts
            </p>

            <p className="cp-hero-description">
              Celebrating the birth of Jesus Christ by sharing love, compassion,
              encouragement and practical care with people who are suffering,
              neglected, lonely and underprivileged.
            </p>

            <div className="cp-hero-verse">
              <Quote size={23} />
              <p>
                “For unto you is born this day in the city of David a Saviour,
                which is Christ the Lord.”
              </p>
              <strong>LUKE 2:11 (KJV)</strong>
            </div>

            <a href="#christmas-outreach" className="cp-hero-button">
              <Heart size={17} />
              Explore Our Christmas Ministry
              <ChevronRight size={17} />
            </a>
          </div>

          <div className="cp-hero-art">
            <div className="cp-art-orbit cp-art-orbit-one" />
            <div className="cp-art-orbit cp-art-orbit-two" />
            <div className="cp-art-glow" />

            <div className="cp-christmas-emblem">
              <div className="cp-emblem-top">
                <Star size={30} />
              </div>
              <div className="cp-emblem-cross">
                <Cross size={75} strokeWidth={1.2} />
              </div>
              <div className="cp-emblem-divider" />
              <span>THE GIFT OF</span>
              <strong>JESUS CHRIST</strong>
              <small>LOVE • HOPE • PEACE</small>
            </div>

            <div className="cp-floating-card cp-floating-card-top">
              <Gift size={20} />
              <span>Giving with Love</span>
            </div>

            <div className="cp-floating-card cp-floating-card-bottom">
              <HeartHandshake size={20} />
              <span>Sharing Compassion</span>
            </div>
          </div>
        </div>

        <div className="cp-hero-bottom">
          <span>LOVE</span>
          <i />
          <span>COMPASSION</span>
          <i />
          <span>GIVING</span>
          <i />
          <span>HOPE</span>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="cp-introduction cp-section-space">
        <div className="cp-container cp-intro-layout">
          <div className="cp-intro-heading">
            <span className="cp-eyebrow">THE TRUE JOY OF CHRISTMAS</span>
            <h2>
              A Season of
              <span> Love, Joy and Giving</span>
            </h2>
            <div className="cp-heading-decoration">
              <span />
              <Sparkles size={19} />
              <span />
            </div>
          </div>

          <div className="cp-intro-copy">
            <p>
              Christmas is a season of love, joy, peace, hope and giving. It
              reminds us of the wonderful love of Almighty God, who gave His
              only begotten Son, Jesus Christ, for the salvation of the world.
              The birth of Jesus is a message of hope for the hopeless, comfort
              for the sorrowful and light for those living in darkness.
            </p>
            <p>
              At GOD’S FAMILY MINISTRY, we believe that the true joy of
              Christmas becomes even more meaningful when it is shared with
              those who are suffering, neglected, lonely and underprivileged.
              Therefore, every year, we organise special Christmas and New Year
              Programs to share the love of Christ, the joy of Christmas and the
              compassion of Almighty God with people who are often forgotten by
              society.
            </p>
          </div>
        </div>
      </section>

      {/* CHRISTMAS OUTREACH */}
      <section className="cp-outreach cp-section-space" id="christmas-outreach">
        <div className="cp-container">
          <div className="cp-section-heading">
            <span className="cp-eyebrow">OUR COMPASSIONATE OUTREACH</span>
            <h2>Celebrating Christmas with the Needy and Forgotten</h2>
            <p>
              Sharing the warmth of Christian fellowship with people and
              families who need love, encouragement and care.
            </p>
          </div>

          <div className="cp-outreach-layout">
            <div className="cp-outreach-visual">
              <div className="cp-outreach-circle">
                <div className="cp-outreach-inner">
                  <HeartHandshake size={68} strokeWidth={1.25} />
                  <span>LOVE IN ACTION</span>
                </div>
              </div>
              <div className="cp-outreach-caption">
                <Sparkles size={17} />
                <span>Every Person Matters</span>
              </div>
            </div>

            <div className="cp-outreach-content">
              <p>
                With hearts filled with love and compassion, we reach out to
                blind people, persons with disabilities, people affected by
                leprosy, beggars, destitute individuals, orphans, fatherless
                children, underprivileged children, poor families and widows.
              </p>

              <p>
                We visit different villages, towns, cities, institutions,
                children's homes and needy communities to celebrate Christmas
                and welcome the New Year together with them.
              </p>

              <p>
                Our desire is not simply to organise a celebration, but to make
                every person feel loved, respected, valued and remembered. We
                want to bring smiles to sorrowful faces, hope to discouraged
                hearts and the warmth of Christian fellowship to those who
                experience loneliness and hardship.
              </p>

              <h3>WE REACH OUT TO</h3>
              <div className="cp-outreach-groups">
                {outreachGroups.map((group) => (
                  <div className="cp-outreach-group" key={group}>
                    <CheckCircle2 size={16} />
                    <span>{group}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ACTIVITIES */}
      <section className="cp-activities cp-section-space">
        <div className="cp-container">
          <div className="cp-section-heading">
            <span className="cp-eyebrow">LOVE EXPRESSED THROUGH ACTION</span>
            <h2>Our Christmas and New Year Activities</h2>
            <p>
              During these special occasions, we organise various programmes and
              extend practical assistance according to the needs of the people
              and the resources available to our ministry.
            </p>
          </div>

          <div className="cp-activity-grid">
            {christmasActivities.map((activity, index) => {
              const Icon = activity.icon;

              return (
                <article className="cp-activity-card" key={activity.title}>
                  <div className="cp-activity-top">
                    <span className="cp-activity-number">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="cp-activity-icon">
                      <Icon size={25} strokeWidth={1.7} />
                    </span>
                  </div>
                  <h3>{activity.title}</h3>
                  <p>{activity.description}</p>
                  <div className="cp-activity-line" />
                </article>
              );
            })}
          </div>

          <div className="cp-activities-closing">
            <Heart size={22} />
            <p>
              Through these activities, we desire to share not only material
              gifts but also love, friendship, encouragement, dignity and the
              everlasting hope found in Jesus Christ.
            </p>
          </div>
        </div>
      </section>

      {/* PRAYER CONTACTS */}
      <section className="cp-prayer-section cp-section-space">
        <div className="cp-container">
          <div className="cp-prayer-intro">
            <span className="cp-eyebrow">PRAYER SUPPORT</span>
            <h2>We Are Here to Pray for You</h2>
            <p>
              Along with our Christmas and New Year outreach, GOD’S FAMILY
              MINISTRY welcomes prayer requests and offers prayer support.
            </p>
          </div>

          <div className="cp-prayer-grid">
            <PrayerContactPanel title="24/7 Hours On Call Prayer WhatsApp Number" />
            <PrayerContactPanel title="24/7 Hours On Call Prayer Mobile Number" />
          </div>
          <p className="cp-prayer-note">
            <MessageCircle size={15} />
            All numbers above are provided as WhatsApp contact links.
          </p>
        </div>
      </section>

      {/* BIBLICAL MEANING */}
      <section className="cp-scriptures cp-section-space">
        <div className="cp-container">
          <div className="cp-section-heading">
            <span className="cp-eyebrow">GOD'S WORD AND OUR CALLING</span>
            <h2>The Biblical Meaning of Christmas and Compassion</h2>
            <p>
              The birth of Jesus reminds us that God's love is for all people.
              The Bible encourages us to show kindness, generosity and
              compassion, especially towards those who are poor and suffering.
            </p>
          </div>

          <div className="cp-scripture-grid">
            {bibleVerses.map((verse, index) => (
              <article
                className={`cp-scripture-card ${
                  index === 0 ? "cp-scripture-featured" : ""
                }`}
                key={verse.reference}
              >
                <span className="cp-scripture-number">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <Quote size={23} className="cp-scripture-quote-icon" />
                <p>“{verse.text}”</p>
                <strong>{verse.reference} (KJV)</strong>
              </article>
            ))}
          </div>
          <ChristmasImages />
        </div>
      </section>

      {/* SECOND PRAYER CONTACTS */}
      <section className="cp-prayer-reminder">
        <div className="cp-container cp-prayer-reminder-inner">
          <div>
            <span className="cp-eyebrow">YOU ARE NOT ALONE</span>
            <h2>24/7 Hours On Call Prayer Support</h2>
            <p>
              You are welcome to contact GOD’S FAMILY MINISTRY for prayer
              support.
            </p>
          </div>
          <div className="cp-prayer-reminder-links">
            {prayerNumbers.map((item) => (
              <a
                href={`https://wa.me/${item.link}`}
                target="_blank"
                rel="noreferrer"
                key={item.link}
              >
                <MessageCircle size={16} />
                {item.number}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* INVITATION */}
      <section className="cp-invitation cp-section-space">
        <div className="cp-container cp-invitation-layout">
          <div className="cp-invitation-art">
            <div className="cp-invitation-art-circle">
              <Gift size={70} strokeWidth={1.2} />
            </div>
            <span>GIVE WITH LOVE</span>
            <strong>Make Their Christmas Brighter</strong>
          </div>

          <div className="cp-invitation-content">
            <span className="cp-eyebrow">AN INVITATION TO SHARE</span>
            <h2>Your Love Can Make Their Christmas Brighter!</h2>

            <p className="cp-invitation-greeting">
              Dear friends, brothers and sisters in Christ,
            </p>

            <p>
              While many families celebrate Christmas and New Year with joy,
              delicious food, beautiful clothes and wonderful gifts, there are
              countless children and families who struggle even to obtain their
              daily necessities. Some children long for a new dress, some
              families need a proper meal, and some lonely widows simply wish
              that someone would remember them.
            </p>

            <p>
              We warmly invite you to become a part of these Christmas and New
              Year Compassion Programs. Your prayers, voluntary service and
              generous contributions can help us reach more needy people and
              make their celebrations meaningful.
            </p>

            <h3>YOU CAN SUPPORT US BY SPONSORING</h3>
            <div className="cp-sponsorship-list">
              {sponsorshipItems.map((item) => {
                const Icon = item.icon;

                return (
                  <div className="cp-sponsorship-item" key={item.title}>
                    <span>
                      <Icon size={20} />
                    </span>
                    <div>
                      <strong>{item.title}</strong>
                      <p>{item.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="cp-invitation-highlight">
              <Sparkles size={21} />
              <p>
                No gift is too small when it is given with genuine love. Your
                contribution may bring a smile to a child's face, warmth to an
                elderly widow, comfort to a lonely person and hope to a
                struggling family.
              </p>
            </div>

            <p>
              Let us celebrate Christmas not only with decorations and
              festivities, but also by sharing God's love through practical acts
              of kindness. Let us make the coming New Year brighter for those
              who need our care and support.
            </p>
          </div>
        </div>
      </section>

      {/* MINISTRY MOTTO */}
      <section className="cp-motto-section">
        <div className="cp-container cp-motto-inner">
          <div className="cp-motto-icon">
            <HeartHandshake size={38} />
          </div>
          <span className="cp-eyebrow">GOD'S FAMILY MINISTRY</span>
          <h2>Serving God by Serving His People</h2>
          <div className="cp-motto-divider" />
          <p className="cp-motto-main">
            We Love, We Care, We Share and We Pray for the Families of the
            World.
          </p>
          <p className="cp-motto-invitation">
            Come, join hands with us! Let us share the love of Christ, spread
            the joy of Christmas and bring hope to the lives of the needy and
            underprivileged.
          </p>
          <p className="cp-motto-blessing">
            May Almighty God bless you and your family abundantly!
          </p>
          <div className="cp-motto-stars">
            <Star size={15} />
            <Star size={20} />
            <Star size={15} />
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section className="cp-contact-section cp-section-space">
        <div className="cp-container">
          <div className="cp-contact-heading">
            <span className="cp-eyebrow">WE WELCOME YOUR CONNECTION</span>
            <h2>Contact Us</h2>
            <p>
              Connect with GOD’S FAMILY MINISTRY for prayer support and ministry
              information.
            </p>
          </div>

          <div className="cp-contact-card">
            <div className="cp-contact-ministry">
              <div className="cp-contact-ministry-icon">
                <Church size={34} />
              </div>
              <h3>GOD'S FAMILY MINISTRY</h3>
              <span>FOUNDER CUM PRESIDENT</span>
              <strong>Pastor P. R. Pani</strong>
              <div className="cp-contact-ministry-line" />
              <p>Serving God by Serving His People</p>
            </div>

            <div className="cp-contact-details">
              <div className="cp-contact-detail-heading">
                <Phone size={20} />
                <h3>Mobile / WhatsApp</h3>
              </div>

              <div className="cp-contact-phone-list">
                {prayerNumbers.map((item) => (
                  <a
                    href={`https://wa.me/${item.link}`}
                    target="_blank"
                    rel="noreferrer"
                    key={item.link}
                  >
                    <MessageCircle size={17} />
                    {item.number}
                    <ChevronRight size={16} />
                  </a>
                ))}
              </div>

              <div className="cp-contact-detail-heading cp-email-heading">
                <Mail size={20} />
                <h3>Email</h3>
              </div>

              <div className="cp-email-list">
                <a href="mailto:godsfamily2000@gmail.com">
                  godsfamily2000@gmail.com
                </a>
                <a href="mailto:godsfamily2001@gmail.com">
                  godsfamily2001@gmail.com
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
      <VideoContainer
        title="Ministry Videos"
        categories={[requestedVideos.christmasProgram]}
        columns={3}
      />

      {/* FINAL CLOSING */}
      <section className="cp-final-section">
        <div className="cp-container cp-final-inner">
          <div className="cp-final-symbol">
            <Sparkles size={30} />
          </div>
          <span className="cp-eyebrow">THE MESSAGE OF CHRISTMAS</span>
          <h2>Let Us Share the Love of Christ and Bring Hope to Every Heart</h2>
          <div className="cp-final-divider" />
          <p className="cp-final-motto">
            “WE LOVE, WE CARE, WE SHARE AND WE PRAY FOR THE FAMILIES OF THE
            WORLD.”
          </p>
          <p className="cp-final-blessing">
            May the love, peace and joy of our Lord Jesus Christ fill every
            heart and every home. May Almighty God bless you and your family
            abundantly!
          </p>
          <div className="cp-final-decoration">
            <span />
            <Star size={17} />
            <span />
          </div>
        </div>
      </section>
    </main>
  );
}

export default ChristmasPrograms;
