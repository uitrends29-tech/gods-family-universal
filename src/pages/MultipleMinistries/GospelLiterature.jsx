import {
  ArrowRight,
  BookOpen,
  BookText,
  Heart,
  HeartHandshake,
  MessageCircle,
  Users,
  HandHeart,
  Printer,
  Globe,
  House,
  Lightbulb,
  Cross,
  Share2,
  BookMarked,
  Send,
  Quote,
} from "lucide-react";
import { Link } from "react-router-dom";
import "../../styles/pages/multiple-ministries/gospel-literature-page.css";
import VideoContainer from "../../components/common/VideoContainer";
import requestedVideos from "../../data/youtubeVideos/requestedVideos";

const prayerNumbers = [
  "918754054789",
  "919677486631",
  "918124013328",
  "918754685724",
];

const visionPoints = [
  "Among people walking on streets and public places.",
  "In villages, towns and rural communities.",
  "Among poor and needy families.",
  "Among students, youth and working people.",
  "Among people who are searching for spiritual truth and hope.",
  "Through Christian literature written in languages people can understand.",
];

const activities = [
  {
    number: "01",
    icon: <Globe />,
    title: "Gospel Tracts Distribution on Streets",
    description:
      "Distribute Gospel tracts in streets, marketplaces, bus stands, railway stations and other suitable public places to introduce people to the love and salvation of Jesus Christ.",
  },
  {
    number: "02",
    icon: <House />,
    title: "Village Gospel Literature Outreach",
    description:
      "Reach rural communities and villages with Christian literature and simple Gospel messages that explain God’s love, forgiveness and the gift of eternal life.",
  },
  {
    number: "03",
    icon: <BookText />,
    title: "Christian Literature Distribution",
    description:
      "Share Bible-based booklets, Christian messages, spiritual encouragement and other suitable literature to help people understand the teachings of Jesus Christ.",
  },
  {
    number: "04",
    icon: <HeartHandshake />,
    title: "Literature for Families",
    description:
      "Distribute Christian materials that encourage love, forgiveness, unity, prayer and peace within families.",
  },
  {
    number: "05",
    icon: <Users />,
    title: "Gospel Literature for Children and Youth",
    description:
      "Encourage children and young people through age-appropriate Christian literature that teaches biblical values, faith, kindness, honesty and love.",
  },
  {
    number: "06",
    icon: <MessageCircle />,
    title: "Personal Evangelism through Literature",
    description:
      "Use Gospel tracts as an opportunity to begin respectful conversations, share personal testimonies and explain the message of salvation to interested people.",
  },
  {
    number: "07",
    icon: <Heart />,
    title: "Prayer and Follow-Up",
    description:
      "Where people willingly request further spiritual guidance, offer prayer, share Bible teachings and encourage them to continue learning about Jesus Christ.",
  },
];

const gospelMessages = [
  {
    number: "01",
    title: "God Loves You",
    description: "Every human being is precious in the sight of God.",
  },
  {
    number: "02",
    title: "Jesus Christ Is Our Saviour",
    description:
      "Jesus came into the world to save sinners and give eternal life.",
  },
  {
    number: "03",
    title: "Forgiveness of Sins",
    description:
      "Through repentance and faith in Jesus Christ, we receive forgiveness.",
  },
  {
    number: "04",
    title: "Salvation Is God’s Gift",
    description: "Eternal life is available through faith in Jesus Christ.",
  },
  {
    number: "05",
    title: "God Gives New Life",
    description:
      "In Christ, people can experience spiritual renewal and a new beginning.",
  },
  {
    number: "06",
    title: "Jesus Gives Hope",
    description:
      "Even in suffering, difficulties and uncertainty, God’s Word provides comfort and hope.",
  },
  {
    number: "07",
    title: "The Bible Guides Our Lives",
    description:
      "God’s Word teaches us to live in love, truth, holiness and righteousness.",
  },
];

const scriptures = [
  {
    reference: "JOHN 3:16",
    text: "For God so loved the world, that he gave his only begotten Son, that whosoever believeth in him should not perish, but have everlasting life.",
  },
  {
    reference: "ROMANS 10:17",
    text: "So then faith cometh by hearing, and hearing by the word of God.",
  },
  {
    reference: "ISAIAH 55:11",
    text: "So shall my word be that goeth forth out of my mouth: it shall not return unto me void, but it shall accomplish that which I please, and it shall prosper in the thing whereto I sent it.",
  },
  {
    reference: "2 TIMOTHY 3:16–17",
    text: "All scripture is given by inspiration of God, and is profitable for doctrine, for reproof, for correction, for instruction in righteousness: That the man of God may be perfect, throughly furnished unto all good works.",
  },
  {
    reference: "PSALM 119:105",
    text: "Thy word is a lamp unto my feet, and a light unto my path.",
  },
  {
    reference: "JOHN 8:32",
    text: "And ye shall know the truth, and the truth shall make you free.",
  },
  {
    reference: "1 PETER 1:25",
    text: "But the word of the Lord endureth for ever. And this is the word which by the gospel is preached unto you.",
  },
  {
    reference: "MARK 13:10",
    text: "And the gospel must first be published among all nations.",
  },
];

const participation = [
  {
    icon: <Heart />,
    text: "Praying for the success of Gospel literature distribution.",
  },
  {
    icon: <Users />,
    text: "Volunteering in Gospel tract distribution programmes.",
  },
  {
    icon: <BookOpen />,
    text: "Helping prepare and distribute Christian literature.",
  },
  {
    icon: <Printer />,
    text: "Supporting the printing and distribution of Gospel tracts.",
  },
  {
    icon: <Share2 />,
    text: "Sharing Bible-based messages with friends, relatives and neighbours.",
  },
  {
    icon: <HandHeart />,
    text: "Encouraging others to participate in Gospel outreach.",
  },
];

function GospelPrayerContacts({ variant = "" }) {
  return (
    <section className={`gospel-contact-strip ${variant}`}>
      <div className="gospel-contact-strip-inner">
        <div className="gospel-contact-intro">
          <span className="gospel-small-label">NEED PRAYER?</span>
          <h2>Online Miracle Prayer Contact</h2>
          <p>
            We welcome your prayer requests. Connect with us through WhatsApp.
          </p>
        </div>

        <div className="gospel-contact-links">
          {prayerNumbers.map((number) => (
            <a
              href={`https://wa.me/${number}`}
              target="_blank"
              rel="noreferrer"
              key={number}
            >
              <MessageCircle size={17} />+{number}
              <ArrowRight size={15} />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function GospelLiterature() {
  return (
    <main className="gospel-literature-page">
      {/* HERO */}
      <section className="gospel-hero">
        <div className="gospel-hero-background-mark">WORD</div>

        <div className="gospel-hero-inner">
          <div className="gospel-hero-content">
            <span className="gospel-hero-kicker">
              <BookOpen size={17} />
              MULTIPLE MINISTRIES / GOSPEL OUTREACH
            </span>

            <h1>
              Gospel
              <span>Literature</span>
              Ministry
            </h1>

            <p className="gospel-hero-subtitle">
              Gospel Tracts Distribution on Streets – Spreading the Word of God
              to Every Heart
            </p>

            <div className="gospel-hero-verse">
              <Quote size={25} />
              <p>“THE WORD OF GOD IS NOT BOUND.”</p>
              <span>2 TIMOTHY 2:9 (KJV)</span>
            </div>

            <a href="#gospel-introduction" className="gospel-primary-button">
              Discover Our Ministry <ArrowRight size={18} />
            </a>
          </div>

          <div className="gospel-hero-art">
            <div className="gospel-book-circle">
              <BookOpen />
            </div>
            <span className="gospel-art-word gospel-art-word-one">TRUTH</span>
            <span className="gospel-art-word gospel-art-word-two">HOPE</span>
            <span className="gospel-art-word gospel-art-word-three">LIFE</span>
            <div className="gospel-art-cross">
              <Cross />
            </div>
          </div>
        </div>

        <div className="gospel-hero-footer">
          <span>SHARING THE WORD</span>
          <span>SPREADING THE GOSPEL</span>
          <span>LEADING PEOPLE TO JESUS CHRIST</span>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="gospel-introduction" id="gospel-introduction">
        <div className="gospel-intro-heading">
          <span className="gospel-small-label">OUR PURPOSE</span>
          <h2>
            A Printed Message.
            <span> An Eternal Hope.</span>
          </h2>
          <div className="gospel-heading-rule" />
        </div>

        <div className="gospel-intro-body">
          <p>
            The Gospel Literature Ministry of GOD’S FAMILY – THE UNIVERSAL
            FAMILY is dedicated to spreading the Good News of our Lord Jesus
            Christ through the distribution of Gospel tracts, Christian
            literature and Bible-based messages.
          </p>
          <p>
            We believe that the printed Word of God can reach hearts, inspire
            lives, bring hope to the hopeless and introduce people to the saving
            grace of Jesus Christ. A small Gospel tract, when read with an open
            heart, can become an instrument through which a person discovers
            God’s love, forgiveness, salvation and eternal life.
          </p>
          <p>
            Many people may not have the opportunity to attend church services
            or listen to Gospel preaching. However, a Gospel tract can reach
            them in streets, marketplaces, bus stands, railway stations,
            villages, homes and other public places.
          </p>
          <p>
            Our desire is to make the message of Jesus Christ available to
            people from every walk of life through simple, meaningful and
            Bible-based Christian literature.
          </p>
        </div>

        <div className="gospel-intro-note">
          <BookMarked />
          <p>
            A small Gospel tract can carry a life-changing message of God’s
            love, forgiveness, salvation and eternal life.
          </p>
        </div>
      </section>

      {/* VISION */}
      <section className="gospel-vision">
        <div className="gospel-vision-main">
          <span className="gospel-small-label">OUR VISION</span>
          <h2>Placing the Message of Salvation into Every Hand</h2>
          <p>
            Our vision is to place the message of salvation into as many hands
            and hearts as possible, so that people everywhere may have an
            opportunity to read, understand and respond to the Gospel of Jesus
            Christ.
          </p>
          <h3>We desire to spread the Word of God:</h3>
        </div>

        <div className="gospel-vision-list">
          {visionPoints.map((point, index) => (
            <div className="gospel-vision-item" key={point}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <p>{point}</p>
            </div>
          ))}
        </div>
      </section>

      {/* PRAYER CONTACT */}
      <GospelPrayerContacts />

      {/* ACTIVITIES */}
      <section className="gospel-activities">
        <div className="gospel-section-heading">
          <span className="gospel-small-label">OUR WORK IN ACTION</span>
          <h2>Our Main Activities</h2>
          <p>
            We use printed Christian resources and personal outreach to make the
            Gospel message accessible to people in different communities.
          </p>
        </div>

        <div className="gospel-activities-list">
          {activities.map((activity) => (
            <article className="gospel-activity" key={activity.number}>
              <span className="gospel-activity-number">{activity.number}</span>
              <div className="gospel-activity-icon">{activity.icon}</div>
              <div className="gospel-activity-content">
                <h3>{activity.title}</h3>
                <p>{activity.description}</p>
              </div>
              <div className="gospel-activity-arrow">
                <ArrowRight />
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* MESSAGE */}
      <section className="gospel-message">
        <div className="gospel-message-heading">
          <span className="gospel-small-label">THE GOOD NEWS</span>
          <h2>What Is the Message of Our Gospel Literature?</h2>
          <p>
            The central message of our Gospel literature is the wonderful love
            of God revealed through His Son, Jesus Christ.
          </p>
          <div className="gospel-message-quote">
            <Cross />
            <span>JESUS CHRIST IS THE CENTRE OF OUR MESSAGE</span>
          </div>
        </div>

        <div className="gospel-message-grid">
          {gospelMessages.map((message) => (
            <article className="gospel-message-card" key={message.number}>
              <span>{message.number}</span>
              <h3>{message.title}</h3>
              <p>{message.description}</p>
            </article>
          ))}
        </div>
      </section>

      {/* SECOND CONTACT */}
      <GospelPrayerContacts variant="gospel-contact-strip-light" />

      {/* SCRIPTURES */}
      <section className="gospel-scriptures">
        <div className="gospel-section-heading">
          <span className="gospel-small-label">
            THE FOUNDATION OF OUR MINISTRY
          </span>
          <h2>
            The Holy Bible – Our Foundation for Gospel Literature Ministry
          </h2>
          <p>
            These scriptures remind us of the power, truth and everlasting
            message of the Word of God.
          </p>
        </div>

        <div className="gospel-scripture-grid">
          {scriptures.map((scripture, index) => (
            <article
              className="gospel-scripture-card"
              key={scripture.reference}
            >
              <div className="gospel-scripture-top">
                <span>{String(index + 1).padStart(2, "0")}</span>
                <BookOpen />
              </div>
              <h3>{scripture.reference}</h3>
              <p>“{scripture.text}”</p>
              <span className="gospel-scripture-version">
                KING JAMES VERSION
              </span>
            </article>
          ))}
        </div>
      </section>

      {/* SMALL TRACT MESSAGE */}
      <section className="gospel-tract-message">
        <div className="gospel-tract-symbol">
          <BookText />
        </div>
        <div className="gospel-tract-content">
          <span className="gospel-small-label">
            A MESSAGE TO EVERY BELIEVER
          </span>
          <h2>A Small Gospel Tract Can Touch a Life</h2>
          <p>Dear brothers and sisters in Christ,</p>
          <p>
            Never underestimate the value of a small Gospel tract. A person may
            read it today, keep it for another day, share it with a family
            member or reflect upon its message during a difficult moment.
          </p>
          <p>
            We may never know how many hearts can be touched through one small
            piece of Christian literature. Our responsibility is to share the
            message faithfully, lovingly and respectfully, trusting God to work
            in people’s hearts.
          </p>
          <p>
            Let us remember that every person deserves to hear the Good News of
            Jesus Christ. Let us take the Word of God beyond church walls and
            make it available to people in streets, villages, homes and
            communities.
          </p>
        </div>
      </section>

      {/* JOIN HANDS */}
      <section className="gospel-join">
        <div className="gospel-section-heading">
          <span className="gospel-small-label">BE A PART OF THIS MISSION</span>
          <h2>Join Hands with Us</h2>
          <p>
            We warmly invite pastors, churches, evangelists, Christian
            organizations, prayer partners, volunteers and all believers to join
            hands with GOD’S FAMILY MINISTRY in this blessed Gospel Literature
            Ministry.
          </p>
          <h3>You can participate by:</h3>
        </div>

        <div className="gospel-participation-grid">
          {participation.map((item, index) => (
            <div className="gospel-participation-item" key={index}>
              <span>{item.icon}</span>
              <p>{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* SUPPORT */}
      <section className="gospel-support">
        <div className="gospel-support-visual">
          <Printer />
          <span>PRINT</span>
          <span>SHARE</span>
          <span>REACH</span>
        </div>

        <div className="gospel-support-content">
          <span className="gospel-small-label">HELP SPREAD THE WORD</span>
          <h2>Support the Gospel Literature Ministry</h2>
          <p>
            The printing and distribution of Gospel tracts and Christian
            literature require financial resources. Your voluntary support can
            help us print more Gospel materials and reach more people with the
            message of salvation.
          </p>
          <p>
            If God inspires you to support this ministry, kindly contribute
            according to your willingness and ability. Every cheerful
            contribution can help extend the reach of the Gospel.
          </p>
          <p>
            We sincerely appreciate your prayers, encouragement, participation
            and generous support.
          </p>
          <Link to="/contact" className="gospel-support-button">
            Connect With Our Ministry <ArrowRight />
          </Link>
        </div>
      </section>
      <VideoContainer
        title="Ministries Videos"
        categories={[requestedVideos.literatureMinistries]}
        columns={3}
      />

      {/* CLOSING */}
      <section className="gospel-closing">
        <div className="gospel-closing-icon">
          <BookOpen />
        </div>
        <span className="gospel-small-label">
          GOD’S FAMILY – THE UNIVERSAL FAMILY
        </span>
        <h2>“SERVING GOD BY SERVING HIS PEOPLE.”</h2>
        <p className="gospel-closing-motto">
          WE LOVE, WE CARE, WE SHARE AND WE PRAY FOR THE FAMILIES OF THE WORLD.
        </p>
        <div className="gospel-closing-line" />
        <p className="gospel-closing-blessing">
          May every Gospel tract become a message of hope, every printed Word
          become a source of encouragement, and every heart that receives the
          Gospel come to know the saving love of our Lord Jesus Christ.
        </p>
        <h3>GOD’S FAMILY – The Universal Family</h3>
        <p className="gospel-closing-tagline">
          Sharing the Word of God, Spreading the Gospel and Leading People to
          Jesus Christ.
        </p>
      </section>
    </main>
  );
}
