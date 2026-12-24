import {
  Heart,
  HandHeart,
  Sun,
  Moon,
  Sunrise,
  Users,
  Baby,
  ShieldCheck,
  Sparkles,
  Globe,
  BookOpen,
  CalendarDays,
  Clock,
  Video,
  Smartphone,
  MessageCircle,
  Phone,
  Mail,
  MapPin,
  ArrowRight,
  HeartHandshake,
  Cross,
  Send,
  Laptop,
  Church,
  Quote,
} from "lucide-react";

import "../../styles/pages/online-prayer-tower.css";
import YouTubeMedia from "../../components/common/YouTubeMedia";
import youtubeVideoCategories from "../../data/youtubeVideos";
import VideoContainer from "../../components/common/VideoContainer";
import requestedVideos from "../../data/youtubeVideos/requestedVideos";

const phoneNumbers = [
  "+918754054789",
  "+919677486631",
  "+918124013328",
  "+918754685724",
];

const prayerMeetings = [
  {
    icon: Sunrise,
    title: "Daily Morning Prayer",
    description:
      "Begin your day by seeking God's guidance, wisdom, strength and protection.",
  },
  {
    icon: Sun,
    title: "Daily Afternoon Prayer",
    description:
      "Take time to remember God, present your needs before Him and pray for others.",
  },
  {
    icon: Moon,
    title: "Daily Night Prayer",
    description:
      "End your day with thanksgiving, worship and prayer for peace and protection.",
  },
  {
    icon: Users,
    title: "Special Family Prayer",
    description:
      "Pray for married couples, children, parents and the peace and unity of families.",
  },
  {
    icon: Heart,
    title: "Healing Prayer",
    description:
      "Pray for people suffering from sickness, chronic diseases and physical difficulties.",
  },
  {
    icon: Baby,
    title: "Baby Blessing Prayer",
    description: "Pray for couples who are longing for the gift of a child.",
  },
  {
    icon: ShieldCheck,
    title: "Deliverance Prayer",
    description:
      "Pray for those experiencing spiritual struggles, fear and oppression.",
  },
  {
    icon: Sparkles,
    title: "Anointing Prayer",
    description:
      "Seek spiritual renewal, growth and the guidance of the Holy Spirit.",
  },
  {
    icon: HandHeart,
    title: "Prayer for the Needy and Suffering",
    description:
      "Remember the poor, helpless, sick, lonely, rejected and broken-hearted people of the world.",
  },
  {
    icon: Globe,
    title: "Prayer for Nations and the World",
    description:
      "Pray for peace, unity, protection and the well-being of all people.",
  },
];

const joiningSteps = [
  "Contact GOD’S FAMILY through any of the WhatsApp numbers given below.",
  "Request the Google Meet or Zoom meeting link.",
  "Receive the meeting details from our ministry.",
  "Open the meeting link at the scheduled time.",
  "Join the prayer meeting with a sincere heart and a spirit of faith.",
  "Invite your family members and friends to participate.",
];

const reasonsToJoin = [
  "To spend time in prayer and fellowship with other believers.",
  "To listen to and meditate upon the Word of God.",
  "To pray for your family and loved ones.",
  "To receive spiritual encouragement and biblical guidance.",
  "To pray for healing, peace, wisdom and strength.",
  "To develop a regular and meaningful prayer life.",
  "To remember suffering people and families throughout the world.",
  "To encourage unity, love and compassion among people.",
];

const bibleVerses = [
  {
    reference: "Matthew 18:19–20",
    text: "Again I say unto you, That if two of you shall agree on earth as touching any thing that they shall ask, it shall be done for them of my Father which is in heaven. For where two or three are gathered together in my name, there am I in the midst of them.",
  },
  {
    reference: "Acts 1:14",
    text: "These all continued with one accord in prayer and supplication, with the women, and Mary the mother of Jesus, and with his brethren.",
  },
  {
    reference: "Acts 2:42",
    text: "And they continued stedfastly in the apostles' doctrine and fellowship, and in breaking of bread, and in prayers.",
  },
  {
    reference: "Jeremiah 33:3",
    text: "Call unto me, and I will answer thee, and shew thee great and mighty things, which thou knowest not.",
  },
  {
    reference: "Philippians 4:6–7",
    text: "Be careful for nothing; but in every thing by prayer and supplication with thanksgiving let your requests be made known unto God. And the peace of God, which passeth all understanding, shall keep your hearts and minds through Christ Jesus.",
  },
  {
    reference: "1 Thessalonians 5:17–18",
    text: "Pray without ceasing. In every thing give thanks: for this is the will of God in Christ Jesus concerning you.",
  },
  {
    reference: "James 5:16",
    text: "Confess your faults one to another, and pray one for another, that ye may be healed. The effectual fervent prayer of a righteous man availeth much.",
  },
  {
    reference: "Colossians 4:2",
    text: "Continue in prayer, and watch in the same with thanksgiving;",
  },
];

function PrayerContactCard({ type }) {
  const isWhatsApp = type === "whatsapp";

  return (
    <div className="online-prayer-contact-card">
      <div className="online-prayer-contact-icon">
        {isWhatsApp ? <MessageCircle /> : <Phone />}
      </div>

      <div className="online-prayer-contact-content">
        <h3>
          {isWhatsApp
            ? "Online Prayer WhatsApp Support"
            : "24/7 Online Prayer Helpline"}
        </h3>

        <p>
          {isWhatsApp
            ? "Contact us to receive your online prayer meeting link."
            : "Call us for prayer support and meeting information."}
        </p>

        <div className="online-prayer-number-list">
          {phoneNumbers.map((number) => (
            <a
              key={number}
              href={
                isWhatsApp
                  ? `https://wa.me/${number.replace("+", "")}`
                  : `tel:${number}`
              }
              target={isWhatsApp ? "_blank" : undefined}
              rel={isWhatsApp ? "noreferrer" : undefined}
            >
              {number}
              <ArrowRight size={15} />
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function OnlinePrayerTower() {
  return (
    <main className="online-prayer-page">
      {/* HERO SECTION */}
      <section className="online-prayer-hero">
        <div className="online-prayer-hero-overlay" />

        <div className="online-prayer-hero-content">
          <span className="online-prayer-eyebrow">
            UNITED IN PRAYER • CONNECTED BY FAITH
          </span>

          <h1>GOD’S FAMILY ONLINE PRAYER TOWER</h1>

          <p>United in Prayer – Connected by Faith, Love and Hope</p>

          <div className="online-prayer-hero-quote">
            <Quote size={24} />
            <span>
              Wherever you are, let us come together in prayer and faith.
            </span>
          </div>
        </div>
      </section>

      {/* WELCOME SECTION */}
      <section className="online-prayer-welcome section-padding">
        <div className="online-prayer-welcome-inner">
          <div className="online-prayer-welcome-label">
            <Video size={19} />
            WELCOME TO GOD’S FAMILY ONLINE PRAYER MEETINGS
          </div>

          <div className="online-prayer-welcome-heading">
            <h2>
              Together in Prayer,
              <span> Beyond Every Distance</span>
            </h2>
            <div className="online-prayer-gold-line" />
          </div>

          <div className="online-prayer-welcome-copy">
            <p>Dear and beloved brothers and sisters,</p>

            <p>
              We warmly welcome you to GOD’S FAMILY ONLINE PRAYER TOWER, a
              worldwide prayer ministry dedicated to bringing people and
              families together in prayer through online platforms such as
              Google Meet and Zoom.
            </p>

            <p>
              Distance should never become a barrier to prayer. Wherever you
              live, whatever difficulties you face and whatever circumstances
              surround your life, you can join us online and lift your heart
              before Almighty God.
            </p>

            <p>
              Through our online prayer meetings, we come together to praise and
              worship God, meditate upon His Holy Word, pray for one another,
              share our burdens and encourage one another in faith. Our desire
              is to see individuals and families throughout the world
              strengthened through prayer and guided by the love and teachings
              of Jesus Christ.
            </p>
          </div>

          <div className="online-prayer-platform-strip">
            <div>
              <Video size={25} />
              <span>Google Meet</span>
            </div>
            <div>
              <Laptop size={25} />
              <span>Zoom Meetings</span>
            </div>
            <div>
              <Globe size={25} />
              <span>Worldwide Fellowship</span>
            </div>
          </div>
        </div>
      </section>

      {/* VISION */}
      <section className="online-prayer-vision section-padding">
        <div className="online-prayer-vision-inner">
          <div className="online-prayer-vision-icon">
            <Globe size={37} />
          </div>

          <div className="online-prayer-vision-content">
            <span>ONE WORLDWIDE FAMILY OF PRAYER</span>
            <h2>Our Vision</h2>

            <p>
              Our vision is to establish a worldwide family of prayer, bringing
              people together beyond geographical boundaries, languages,
              cultures and nationalities.
            </p>

            <p>
              We desire to encourage every individual and family to develop a
              deeper relationship with Almighty God, experience the comfort of
              His Word and become united in love, peace, forgiveness and
              compassion.
            </p>
          </div>
        </div>
      </section>

      {/* ONLINE PRAYER MEETINGS */}
      <section className="online-prayer-meetings section-padding">
        <div className="online-prayer-section-heading">
          <span>COME TOGETHER IN FAITH</span>
          <h2>Our Online Prayer Meetings</h2>
          <p>
            GOD’S FAMILY ONLINE PRAYER TOWER provides opportunities to
            participate in the following prayer services:
          </p>
        </div>

        <div className="online-prayer-meeting-grid">
          {prayerMeetings.map((meeting, index) => {
            const Icon = meeting.icon;

            return (
              <article
                className="online-prayer-meeting-card"
                key={meeting.title}
              >
                <div className="online-prayer-meeting-top">
                  <span>{String(index + 1).padStart(2, "0")}</span>

                  <div className="online-prayer-meeting-icon">
                    <Icon size={25} />
                  </div>
                </div>

                <h3>{meeting.title}</h3>
                <p>{meeting.description}</p>
              </article>
            );
          })}
        </div>
      </section>

      {/* PRAYERLINE CONTACT */}
      <section className="online-prayer-contact-section section-padding">
        <div className="online-prayer-section-heading">
          <span>WE ARE AVAILABLE TO PRAY WITH YOU</span>
          <h2>24/7 Prayerline Support</h2>
          <p>
            Contact our ministry to share your prayer needs or receive
            information about joining online prayer meetings.
          </p>
        </div>

        <div className="online-prayer-contact-grid">
          <PrayerContactCard type="phone" />
          <PrayerContactCard type="whatsapp" />
        </div>
      </section>

      {/* MEETING SCHEDULE */}
      <section className="online-prayer-schedule section-padding">
        <div className="online-prayer-section-heading">
          <span>SET ASIDE TIME TO PRAY</span>
          <h2>Online Prayer Meeting Schedule</h2>
          <p>
            You are warmly invited to join our regular online prayer meetings
            through Google Meet.
          </p>
        </div>

        <div className="online-prayer-schedule-layout">
          <div className="online-prayer-daily-schedule">
            <div className="online-prayer-schedule-title">
              <CalendarDays size={24} />
              <h3>Daily Online Prayer Meetings</h3>
            </div>

            <div className="online-prayer-time-row">
              <div className="online-prayer-time-icon morning">
                <Sunrise size={23} />
              </div>
              <div>
                <h4>Morning Prayer</h4>
                <p>04:00 AM – 06:00 AM</p>
              </div>
            </div>

            <div className="online-prayer-time-row">
              <div className="online-prayer-time-icon afternoon">
                <Sun size={23} />
              </div>
              <div>
                <h4>Afternoon Prayer</h4>
                <p>12:00 PM – 01:00 PM</p>
              </div>
            </div>

            <div className="online-prayer-time-row">
              <div className="online-prayer-time-icon night">
                <Moon size={23} />
              </div>
              <div>
                <h4>Night Prayer</h4>
                <p>08:00 PM – 10:00 PM</p>
              </div>
            </div>
          </div>

          <div className="online-prayer-fasting-schedule">
            <div className="online-prayer-schedule-title">
              <Cross size={24} />
              <h3>Online Fasting Prayer Meetings</h3>
            </div>

            <p className="online-prayer-fasting-intro">
              Join us in prayer and fasting on the following days:
            </p>

            <div className="online-prayer-days">
              <span>Every Tuesday</span>
              <span>Every Thursday</span>
              <span>Every Friday</span>
            </div>

            <div className="online-prayer-fasting-time">
              <Clock size={21} />
              <div>
                <span>Prayer Meeting Time</span>
                <strong>12:00 PM – 02:00 PM</strong>
              </div>
            </div>
          </div>
        </div>

        <div className="online-prayer-time-note">
          <Clock size={20} />
          <p>
            All timings are Indian Standard Time (IST). Please contact us to
            receive the Google Meet or Zoom meeting link before joining.
          </p>
        </div>
      </section>

      {/* HOW TO JOIN */}
      <section className="online-prayer-joining section-padding">
        <div className="online-prayer-joining-heading">
          <span>YOUR PLACE IS WAITING</span>
          <h2>How to Join Our Online Prayer Meetings</h2>
          <p>Joining our online prayer meetings is simple:</p>
        </div>

        <div className="online-prayer-joining-layout">
          <div className="online-prayer-steps">
            {joiningSteps.map((step, index) => (
              <div className="online-prayer-step" key={step}>
                <div className="online-prayer-step-number">
                  {String(index + 1).padStart(2, "0")}
                </div>

                <p>{step}</p>
              </div>
            ))}
          </div>

          <div className="online-prayer-joining-note">
            <div className="online-prayer-joining-note-icon">
              <Smartphone size={33} />
            </div>

            <h3>Join From Anywhere in the World</h3>

            <p>
              You may join from your home, workplace or any convenient location
              with an internet connection and a suitable device.
            </p>

            <div className="online-prayer-joining-devices">
              <Smartphone size={21} />
              <Laptop size={23} />
              <Video size={23} />
            </div>
          </div>
        </div>
      </section>

      {/* WHY JOIN */}
      <section className="online-prayer-why section-padding">
        <div className="online-prayer-why-inner">
          <div className="online-prayer-why-heading">
            <span>GROW TOGETHER IN FAITH</span>
            <h2>Why Should You Join Us?</h2>
          </div>

          <div className="online-prayer-reasons">
            {reasonsToJoin.map((reason, index) => (
              <div className="online-prayer-reason" key={reason}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <p>{reason}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRAYERLINE CONTACT AGAIN */}
      <section className="online-prayer-secondary-contact section-padding">
        <div className="online-prayer-secondary-contact-inner">
          <MessageCircle size={32} />
          <h2>Do Not Miss the Opportunity to Pray Together</h2>
          <p>
            Contact us through WhatsApp or phone to receive the online prayer
            meeting details.
          </p>

          <div className="online-prayer-secondary-number-grid">
            {phoneNumbers.map((number) => (
              <a
                href={`https://wa.me/${number.replace("+", "")}`}
                key={number}
                target="_blank"
                rel="noreferrer"
              >
                <MessageCircle size={17} />
                {number}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* BIBLICAL FOUNDATION */}
      <section className="online-prayer-bible section-padding">
        <div className="online-prayer-section-heading">
          <span>THE WORD OF GOD UNITES US</span>
          <h2>Biblical Foundation – Praying Together in Faith</h2>
          <p>
            Let these Holy Bible promises encourage us to pray continually and
            stand together in faith.
          </p>
        </div>

        <div className="online-prayer-bible-grid">
          {bibleVerses.map((verse, index) => (
            <article className="online-prayer-bible-card" key={verse.reference}>
              <div className="online-prayer-bible-card-top">
                <span>{String(index + 1).padStart(2, "0")}</span>
                <BookOpen size={23} />
              </div>

              <h3>{verse.reference} (KJV)</h3>
              <p>“{verse.text}”</p>
            </article>
          ))}
        </div>

        <YouTubeMedia
          categories={youtubeVideoCategories}
          title="Watch Our Shorts"
          type="shorts"
          limit={3}
          columns={3}
        />
      </section>

      {/* SHARE PRAYER REQUEST */}
      <section className="online-prayer-request section-padding">
        <div className="online-prayer-request-inner">
          <div className="online-prayer-request-icon">
            <HeartHandshake size={37} />
          </div>

          <span>WE WANT TO PRAY FOR YOU</span>
          <h2>Share Your Prayer Request</h2>

          <p>
            Dear friends, if you are unable to attend our online prayer meetings
            but desire prayer for yourself or your family, you are welcome to
            send your prayer requests through WhatsApp or email.
          </p>

          <p>
            We will prayerfully remember your requests and encourage you through
            the Word of God.
          </p>

          <p className="online-prayer-request-highlight">
            Do not carry your burdens alone. Let us pray together, encourage one
            another and grow together in faith and love.
          </p>

          <div className="online-prayer-request-buttons">
            <a
              href={`https://wa.me/${phoneNumbers[0].replace("+", "")}`}
              target="_blank"
              rel="noreferrer"
            >
              <MessageCircle size={18} />
              Send Prayer Request
            </a>

            <a href="mailto:godsfamily2001@gmail.com">
              <Mail size={18} />
              Email Us
            </a>
          </div>
        </div>
      </section>

      {/* CONTACT AND MEETING LINK */}
      <section className="online-prayer-contact-details section-padding">
        <div className="online-prayer-contact-details-inner">
          <div className="online-prayer-contact-details-heading">
            <span>CONNECT WITH OUR MINISTRY</span>
            <h2>Contact Us to Receive the Meeting Link</h2>
            <p>GOD’S FAMILY ONLINE PRAYER TOWER</p>
          </div>

          <div className="online-prayer-details-columns">
            <div className="online-prayer-detail-block">
              <MessageCircle size={26} />
              <h3>WhatsApp / Prayer Helpline</h3>

              {phoneNumbers.map((number) => (
                <a
                  href={`https://wa.me/${number.replace("+", "")}`}
                  key={number}
                  target="_blank"
                  rel="noreferrer"
                >
                  {number}
                </a>
              ))}
            </div>

            <div className="online-prayer-detail-block">
              <Mail size={26} />
              <h3>Email</h3>

              <a href="mailto:godsfamily2000@gmail.com">
                godsfamily2000@gmail.com
              </a>

              <a href="mailto:godsfamily2001@gmail.com">
                godsfamily2001@gmail.com
              </a>
            </div>

            <div className="online-prayer-detail-block">
              <Video size={26} />
              <h3>Online Platforms</h3>
              <p>Google Meet</p>
              <p>Zoom</p>
            </div>
          </div>
        </div>
      </section>

      {/* SUPPORT MINISTRY */}
      <section className="online-prayer-support section-padding">
        <div className="online-prayer-support-icon">
          <HandHeart size={36} />
        </div>

        <span>YOUR PRAYERS MAKE A DIFFERENCE</span>
        <h2>Join Hands With Our Prayer Ministry</h2>

        <p>
          We invite prayer partners, volunteers and people of goodwill to
          participate in our online prayer meetings and support this worldwide
          prayer ministry. Your prayers, encouragement and voluntary
          contributions will help us continue reaching more people and families.
        </p>

        <p>
          Any financial contribution is entirely voluntary and will be
          gratefully received to support the ministry's activities.
        </p>
      </section>

      <VideoContainer
        title="Online Prayer Tower – Ministry Videos"
        categories={[requestedVideos.onlinePrayerTower]}
        columns={3}
      />
      {/* CLOSING */}
      <section className="online-prayer-closing">
        <div className="online-prayer-closing-inner">
          <div className="online-prayer-closing-icon">
            <Quote size={31} />
          </div>

          <h2>COME, LET US PRAY TOGETHER!</h2>

          <p className="online-prayer-closing-message">
            May our homes become houses of prayer, our hearts become filled with
            faith, and our families become united in God's love.
          </p>

          <h3>GOD’S FAMILY – THE UNIVERSAL FAMILY</h3>

          <p className="online-prayer-closing-motto">
            “Serving God by Serving His People.”
          </p>

          <p className="online-prayer-closing-statement">
            WE LOVE, WE CARE, WE SHARE AND WE PRAY FOR THE FAMILIES OF THE
            WORLD.
          </p>

          <div className="online-prayer-closing-divider" />

          <strong>Pastor P. R. Pani</strong>
          <span>Founder and President</span>
          <span>GOD’S FAMILY – The universal Family</span>
        </div>
      </section>
    </main>
  );
}
