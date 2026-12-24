import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Globe2,
  Heart,
  HeartHandshake,
  Camera,
  Mail,
  MessageCircle,
  MonitorPlay,
  Play,
  Share2,
  Smartphone,
  Users,
  Video,
  Radio,
  Quote,
  HandHeart,
  Sparkles,
} from "lucide-react";
import { Link } from "react-router-dom";
import "../../styles/pages/multiple-ministries/social-media-ministry-page.css";
import YouTubeMedia from "../../components/common/YouTubeMedia";
import youtubeVideoCategories from "../../data/youtubeVideos";
import VideoContainer from "../../components/common/VideoContainer";
import requestedVideos from "../../data/youtubeVideos/requestedVideos";

const whatsappNumbers = [
  "918754054789",
  "919677486631",
  "918124013328",
  "918754685724",
];

const visionPoints = [
  "Reach people and families across the world with the message of salvation.",
  "Share the truth and teachings of the Holy Bible.",
  "Publish Gospel messages, Bible teachings and Christian testimonies.",
  "Share prayer messages and spiritual encouragement.",
  "Encourage people to develop a personal relationship with Jesus Christ.",
  "Reach young people and future generations through digital platforms.",
  "Spread messages of love, forgiveness, peace, unity and compassion.",
  "Make Christian resources available to people from different countries and communities.",
];

const digitalActivities = [
  {
    number: "01",
    title: "YouTube Ministry",
    icon: Play,
    description:
      "We publish Christian videos, Bible teachings, Gospel messages, prayer programmes, spiritual discussions and powerful testimonies through our YouTube channels to encourage people to grow in faith and understand the Word of God.",
  },
  {
    number: "02",
    title: "Facebook Ministry",
    icon: Share2,
    description:
      "We use Facebook to share Bible verses, Gospel messages, Christian articles, prayer requests, ministry updates, testimonies and spiritual encouragement with friends and followers.",
  },
  {
    number: "03",
    title: "Instagram Ministry",
    icon: Camera,
    description:
      "We share meaningful Bible verses, Christian messages, inspirational content and short spiritual videos to encourage people, particularly young generations, to know and follow Jesus Christ.",
  },
  {
    number: "04",
    title: "WhatsApp Ministry",
    icon: MessageCircle,
    description:
      "We share Bible verses, prayer messages, Gospel literature, Christian videos and spiritual encouragement through WhatsApp to reach individuals, families and prayer groups.",
  },
  {
    number: "05",
    title: "Email Ministry",
    icon: Mail,
    description:
      "We use email communication to share Christian messages, ministry information, spiritual resources and prayer-related communication with people who wish to remain connected with GOD’S FAMILY MINISTRY.",
  },
  {
    number: "06",
    title: "Online Gospel Meetings",
    icon: MonitorPlay,
    description:
      "We use available online communication platforms to conduct Gospel-sharing programmes, Bible teaching sessions, prayer meetings and spiritual fellowship opportunities.",
  },
  {
    number: "07",
    title: "Christian Testimonies and Spiritual Encouragement",
    icon: Heart,
    description:
      "We share testimonies of faith, God’s goodness, answered prayers and changed lives to encourage people to trust in the Lord Jesus Christ.",
  },
];

const youtubeChannels = [
  {
    number: "01",
    name: "GOD’S FAMILY INDIA",
    description: "Christian teachings, Gospel messages and ministry updates.",
  },
  {
    number: "02",
    name: "Pastor P. R. Pani",
    description: "Bible-based messages, spiritual guidance and encouragement.",
  },
  {
    number: "03",
    name: "ONLINE PRAYER TOWER INDIA",
    description:
      "Prayer programmes, Bible-based prayers and spiritual fellowship.",
  },
  {
    number: "04",
    name: "BABY BLESSING",
    description: "Prayer and encouragement for children and families.",
  },
];

const scriptures = [
  {
    reference: "PSALM 96:3",
    text: "Declare his glory among the heathen, his wonders among all people.",
  },
  {
    reference: "MARK 16:15",
    text: "And he said unto them, Go ye into all the world, and preach the gospel to every creature.",
  },
  {
    reference: "MATTHEW 24:14",
    text: "And this gospel of the kingdom shall be preached in all the world for a witness unto all nations; and then shall the end come.",
  },
  {
    reference: "ROMANS 10:17",
    text: "So then faith cometh by hearing, and hearing by the word of God.",
  },
  {
    reference: "COLOSSIANS 4:6",
    text: "Let your speech be alway with grace, seasoned with salt, that ye may know how ye ought to answer every man.",
  },
  {
    reference: "MATTHEW 5:16",
    text: "Let your light so shine before men, that they may see your good works, and glorify your Father which is in heaven.",
  },
  {
    reference: "2 TIMOTHY 4:2",
    text: "Preach the word; be instant in season, out of season; reprove, rebuke, exhort with all longsuffering and doctrine.",
  },
  {
    reference: "1 CORINTHIANS 10:31",
    text: "Whether therefore ye eat, or drink, or whatsoever ye do, do all to the glory of God.",
  },
];

const participationPoints = [
  "Subscribe to our official YouTube channels.",
  "Watch and share our Christian videos.",
  "Like and share our Gospel messages on social media.",
  "Forward Bible verses and prayer messages to friends and relatives.",
  "Share our ministry’s online programmes with others.",
  "Encourage people to read the Holy Bible and know Jesus Christ.",
  "Pray for the growth and effectiveness of our digital ministry.",
];

function PrayerContactBand({ light = false }) {
  return (
    <section
      className={`social-prayer-band ${light ? "social-prayer-band-light" : ""}`}
    >
      <div className="social-prayer-band-inner">
        <div className="social-prayer-band-heading">
          <span className="social-prayer-icon">
            <MessageCircle size={23} />
          </span>
          <div>
            <span className="social-eyebrow">WE ARE HERE TO PRAY WITH YOU</span>
            <h2>24/7 Healing Prayer Contact</h2>
            <p>
              Connect with us through WhatsApp for prayer and encouragement.
            </p>
          </div>
        </div>

        <div className="social-prayer-numbers">
          {whatsappNumbers.map((number) => (
            <a
              key={number}
              href={`https://wa.me/${number}`}
              target="_blank"
              rel="noreferrer"
              className="social-prayer-number"
            >
              <MessageCircle size={16} />+
              {number.replace(/^(\d{2})(\d{4})(\d{6})$/, "$1 $2 $3")}
              <ArrowRight size={15} />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function SocialMediaMinistry() {
  return (
    <main className="social-media-page">
      {/* Hero */}
      <section className="social-hero">
        <div className="social-hero-pattern" />
        <div className="social-hero-inner">
          <div className="social-hero-copy">
            <span className="social-hero-label">
              <Globe2 size={15} />
              GOD’S FAMILY – THE UNIVERSAL FAMILY
            </span>

            <h1>
              SOCIAL MEDIA
              <span>MINISTRY</span>
            </h1>

            <p className="social-hero-subtitle">
              Spreading the Gospel of Jesus Christ Through Digital Media
            </p>

            <div className="social-hero-verse">
              <Quote size={25} />
              <p>
                “DECLARE HIS GLORY AMONG THE HEATHEN, HIS WONDERS AMONG ALL
                PEOPLE.”
              </p>
              <span>PSALM 96:3 (KJV)</span>
            </div>

            <a href="#social-introduction" className="social-hero-button">
              Explore Our Ministry <ArrowRight size={17} />
            </a>
          </div>

          <div className="social-hero-art">
            <div className="social-orbit social-orbit-one" />
            <div className="social-orbit social-orbit-two" />
            <div className="social-screen">
              <div className="social-screen-top">
                <span />
                <span />
                <span />
              </div>
              <div className="social-screen-content">
                <div className="social-screen-cross">
                  <span />
                  <span />
                </div>
                <p>SHARE THE WORD</p>
                <small>LET THE GOSPEL REACH THE WORLD</small>
                <div className="social-screen-icons">
                  <Play />
                  <Share2 />
                  <Camera />
                  <MessageCircle />
                </div>
              </div>
            </div>
            <span className="social-floating-icon social-float-one">
              <BookOpen size={23} />
            </span>
            <span className="social-floating-icon social-float-two">
              <Heart size={23} />
            </span>
            <span className="social-floating-icon social-float-three">
              <Share2 size={23} />
            </span>
            <span className="social-hero-art-caption">
              ONE MESSAGE CAN REACH A HEART
            </span>
          </div>
        </div>
        <div className="social-hero-bottom">
          <span>FAITH</span>
          <i />
          <span>TECHNOLOGY</span>
          <i />
          <span>EVANGELISM</span>
        </div>
      </section>

      {/* Introduction */}
      <section className="social-introduction" id="social-introduction">
        <div className="social-intro-aside">
          <span className="social-intro-number">01</span>
          <span className="social-eyebrow">OUR DIGITAL CALLING</span>
          <h2>
            The Gospel
            <em>Without Borders</em>
          </h2>
          <div className="social-intro-line" />
          <p>Using modern technology to share the timeless truth of God.</p>
        </div>

        <div className="social-intro-content">
          <p>
            The Social Media Ministry of GOD’S FAMILY – The universal Family is
            dedicated to proclaiming the Gospel of our Lord Jesus Christ through
            various digital and social media platforms. Our heartfelt desire is
            to use modern technology as a powerful means of sharing God’s Word,
            spreading the message of salvation and reaching people and families
            throughout the world.
          </p>
          <p>
            Today, millions of people use the internet and social media every
            day. These platforms provide wonderful opportunities to share the
            truth of the Holy Bible, Christian teachings, powerful testimonies,
            prayer messages and spiritual encouragement with people across
            different countries, languages and communities.
          </p>
          <p>
            We believe that technology, when used wisely and responsibly for
            God’s glory, can become a valuable instrument for evangelism.
            Through our digital ministry, we desire to reach those who are
            unable to attend church services, those who are searching for
            spiritual guidance, and those who need encouragement, prayer and the
            message of God’s love.
          </p>
          <p>
            Our mission is to make the Word of God accessible to people
            everywhere and to proclaim the saving grace of Jesus Christ through
            every suitable digital opportunity.
          </p>
        </div>
      </section>

      {/* Vision */}
      <section className="social-vision">
        <div className="social-vision-heading">
          <span className="social-eyebrow">OUR PURPOSE</span>
          <h2>Our Vision</h2>
          <p>
            To spread the Gospel of Jesus Christ throughout the world through
            digital communication and social media.
          </p>
        </div>

        <div className="social-vision-content">
          <div className="social-vision-emblem">
            <Globe2 size={46} />
            <span>THE WORLD IS OUR MISSION FIELD</span>
          </div>
          <div className="social-vision-list">
            <h3>We desire to:</h3>
            {visionPoints.map((point, index) => (
              <div className="social-vision-point" key={point}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <p>{point}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <PrayerContactBand />

      {/* Activities */}
      <section className="social-activities">
        <div className="social-section-heading">
          <span className="social-eyebrow">OUR DIGITAL OUTREACH</span>
          <h2>Our Digital Evangelism Activities</h2>
          <p>
            Using different digital platforms to share God’s Word and encourage
            people in their walk with Jesus Christ.
          </p>
        </div>

        <div className="social-activities-grid">
          {digitalActivities.map((activity) => {
            const Icon = activity.icon;
            return (
              <article className="social-activity-card" key={activity.number}>
                <div className="social-activity-top">
                  <span className="social-activity-number">
                    {activity.number}
                  </span>
                  <span className="social-activity-icon">
                    <Icon size={26} />
                  </span>
                </div>
                <h3>{activity.title}</h3>
                <p>{activity.description}</p>
                <div className="social-activity-rule" />
              </article>
            );
          })}
        </div>
      </section>

      {/* Official YouTube channels */}
      <section className="social-channels">
        <div className="social-channels-heading">
          <span className="social-eyebrow">CONNECT WITH OUR CONTENT</span>
          <h2>Our Official YouTube Channels</h2>
          <p>
            We warmly invite you to visit our YouTube channels, subscribe, like,
            comment and share the videos with your family members, friends and
            others who may be blessed by the Word of God.
          </p>
        </div>

        <div className="social-channel-grid">
          {youtubeChannels.map((channel) => (
            <article className="social-channel-card" key={channel.number}>
              <div className="social-channel-number">{channel.number}</div>
              <span className="social-channel-play">
                <Play size={21} fill="currentColor" />
              </span>
              <h3>{channel.name}</h3>
              <p>{channel.description}</p>
              <span className="social-channel-label">
                <Play size={15} /> OFFICIAL CHANNEL
              </span>
            </article>
          ))}
        </div>

        <div className="social-channel-note">
          <Play size={25} />
          <p>
            Through these channels, we desire to share Christian teachings,
            Gospel messages, Bible-based prayers, testimonies and spiritual
            encouragement for the blessing of individuals and families.
          </p>
        </div>
      </section>

      <PrayerContactBand light />

      {/* Scriptures */}
      <section className="social-scriptures">
        <div className="social-section-heading">
          <span className="social-eyebrow">GOD’S WORD IS OUR FOUNDATION</span>
          <h2>The Holy Bible – Our Foundation for Social Media Evangelism</h2>
          <p>
            Our digital ministry is guided by the truth and teachings of the
            Holy Bible.
          </p>
        </div>

        <div className="social-scriptures-grid">
          {scriptures.map((verse, index) => (
            <article className="social-scripture-card" key={verse.reference}>
              <span className="social-scripture-index">
                {String(index + 1).padStart(2, "0")}
              </span>
              <BookOpen size={23} className="social-scripture-icon" />
              <h3>{verse.reference} (KJV)</h3>
              <p>“{verse.text}”</p>
            </article>
          ))}
        </div>
      </section>

      {/* Digital messenger invitation */}
      <section className="social-messenger">
        <div className="social-messenger-symbol">
          <Share2 size={43} />
          <span>
            <Heart size={17} fill="currentColor" />
          </span>
        </div>
        <div className="social-messenger-content">
          <span className="social-eyebrow">
            YOUR MESSAGE CAN MAKE A DIFFERENCE
          </span>
          <h2>Be a Digital Gospel Messenger</h2>
          <p className="social-messenger-greeting">
            Dear brothers and sisters in Christ,
          </p>
          <p>
            You do not need to travel thousands of kilometres to share the
            Gospel with someone. Through a simple message, a Bible verse, a
            Christian video or a testimony shared online, you can encourage
            someone who is living far away.
          </p>
          <p>
            A message shared with love may bring comfort to a broken heart. A
            Bible verse may strengthen someone who is discouraged. A Gospel
            video may introduce someone to the saving love of Jesus Christ.
          </p>
          <p>
            Therefore, we warmly encourage you to become a digital messenger of
            God’s Word.
          </p>

          <h3>You can participate by:</h3>
          <div className="social-participation-list">
            {participationPoints.map((point) => (
              <div className="social-participation-item" key={point}>
                <CheckCircle2 size={19} />
                <span>{point}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Support */}
      <section className="social-support">
        <div className="social-support-art">
          <div className="social-support-art-circle">
            <HandHeart size={65} />
          </div>
          <span>SHARE THE WORD</span>
          <small>SUPPORT DIGITAL EVANGELISM</small>
        </div>

        <div className="social-support-content">
          <span className="social-eyebrow">STAND WITH THIS MISSION</span>
          <h2>Support Our Social Media Ministry</h2>
          <p>
            Dear friends, maintaining and expanding a digital Gospel ministry
            requires time, dedication, technology and financial resources.
          </p>
          <p>
            Your voluntary support can help us prepare Christian videos, create
            Gospel messages, develop digital resources and reach more people
            through online platforms.
          </p>
          <p>
            If God places this ministry in your heart, we humbly request you to
            support GOD’S FAMILY MINISTRY through your prayers, encouragement,
            participation and cheerful financial contributions according to your
            willingness and ability.
          </p>
          <p>
            Your support can help us continue sharing the Word of God and
            proclaiming the Gospel of Jesus Christ to people and families
            throughout the world.
          </p>
          <p>
            We sincerely thank every prayer partner, subscriber, viewer,
            supporter and well-wisher who stands with us in this mission.
          </p>
          <Link to="/contact" className="social-support-button">
            Support Our Ministry <ArrowRight size={17} />
          </Link>
        </div>
      </section>

      <VideoContainer
        title="Social Media Ministries – Videos"
        categories={[requestedVideos.socialMediaMinistries]}
        columns={3}
      />
      {/* Closing */}
      <section className="social-closing">
        <div className="social-closing-icon">
          <Sparkles size={28} />
        </div>
        <p className="social-closing-motto">
          “SERVING GOD BY SERVING HIS PEOPLE.”
        </p>
        <h2>
          WE LOVE, WE CARE, WE SHARE AND WE PRAY FOR THE FAMILIES OF THE WORLD.
        </h2>
        <div className="social-closing-divider">
          <span />
          <Heart size={18} />
          <span />
        </div>
        <p className="social-closing-blessing">
          May every video become a message of hope, every Bible verse become a
          light to someone’s path, every testimony strengthen someone’s faith,
          and every digital platform become an instrument for the glory of our
          Almighty God.
        </p>
        <h3>GOD’S FAMILY – The universal Family</h3>
        <p className="social-closing-tagline">
          Using Digital Media to Share God’s Word, Spread His Love and Proclaim
          the Salvation of Jesus Christ.
        </p>
        <YouTubeMedia
          categories={youtubeVideoCategories}
          title="Watch Our Shorts"
          type="shorts"
          limit={3}
          columns={3}
        />
      </section>
    </main>
  );
}
