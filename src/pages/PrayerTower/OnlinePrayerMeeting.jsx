import {
  Heart,
  HandHeart,
  Users,
  Baby,
  Sparkles,
  ShieldCheck,
  BookOpen,
  GraduationCap,
  HeartHandshake,
  Sun,
  Sunrise,
  Moon,
  CalendarDays,
  Clock,
  Video,
  Phone,
  MessageCircle,
  Mail,
  ArrowRight,
  Cross,
  Globe,
  Headphones,
  Handshake,
  Church,
} from "lucide-react";
import { Link } from "react-router-dom";
import "../../styles/pages/online-prayer-meeting.css";
import VideoContainer from "../../components/common/VideoContainer";
import requestedVideos from "../../data/youtubeVideos/requestedVideos";

const prayerNumbers = [
  "+91 8754054789",
  "+91 9677486631",
  "+91 8124013328",
  "+91 8754685724",
];

const prayerServices = [
  {
    number: "01",
    title: "Daily Prayer Support",
    description:
      "Regular prayer for individuals, families, communities and nations.",
    icon: Sun,
  },
  {
    number: "02",
    title: "Healing Prayer",
    description:
      "Prayer for people suffering from sickness, chronic diseases, physical weaknesses and infirmities.",
    icon: Heart,
  },
  {
    number: "03",
    title: "Baby Blessing Prayer",
    description:
      "Special prayer and encouragement for childless couples and families longing for the gift of a child.",
    icon: Baby,
  },
  {
    number: "04",
    title: "Anointing Prayer",
    description:
      "Prayer for spiritual growth, faith and the gifts of the Holy Spirit.",
    icon: Sparkles,
  },
  {
    number: "05",
    title: "Deliverance Prayer",
    description:
      "Prayer and biblical encouragement for those struggling with sinful bondage, fear and spiritual difficulties.",
    icon: ShieldCheck,
  },
  {
    number: "06",
    title: "Family Blessing Prayer",
    description:
      "Prayer for love, peace, unity, forgiveness and divine protection in families.",
    icon: Users,
  },
  {
    number: "07",
    title: "Spiritual Counselling",
    description:
      "Biblical guidance and encouragement for people facing spiritual and personal challenges.",
    icon: BookOpen,
  },
  {
    number: "08",
    title: "Prayer for Salvation",
    description:
      "Prayer and teaching to encourage people to know Jesus Christ and receive the message of salvation.",
    icon: Cross,
  },
  {
    number: "09",
    title: "Prayer for Education and Career",
    description:
      "Prayer for wisdom, studies, employment, business and future opportunities.",
    icon: GraduationCap,
  },
  {
    number: "10",
    title: "Prayer for Peace and Comfort",
    description:
      "Prayer for people experiencing grief, loneliness, anxiety and emotional difficulties.",
    icon: HeartHandshake,
  },
];

const dailySchedule = [
  {
    day: "Every day",
    prayer: "Morning Prayer",
    time: "04:00 AM – 06:00 AM",
    icon: Sunrise,
  },
  {
    day: "Every day",
    prayer: "Afternoon Prayer",
    time: "12:00 PM – 01:00 PM",
    icon: Sun,
  },
  {
    day: "Every day",
    prayer: "Night Prayer",
    time: "08:00 PM – 10:00 PM",
    icon: Moon,
  },
];

const fastingSchedule = [
  {
    day: "Every Tuesday",
    prayer: "Fasting Prayer",
    time: "12:00 PM – 02:00 PM",
  },
  {
    day: "Every Thursday",
    prayer: "Fasting Prayer",
    time: "12:00 PM – 02:00 PM",
  },
  {
    day: "Every Friday",
    prayer: "Fasting Prayer",
    time: "12:00 PM – 02:00 PM",
  },
];

const bibleVerses = [
  {
    reference: "Matthew 18:19",
    text: "Again I say unto you, That if two of you shall agree on earth as touching any thing that they shall ask, it shall be done for them of my Father which is in heaven.",
  },
  {
    reference: "Matthew 18:20",
    text: "For where two or three are gathered together in my name, there am I in the midst of them.",
  },
  {
    reference: "Jeremiah 33:3",
    text: "Call unto me, and I will answer thee, and shew thee great and mighty things, which thou knowest not.",
  },
  {
    reference: "1 Thessalonians 5:17",
    text: "Pray without ceasing.",
  },
  {
    reference: "James 5:16",
    text: "Confess your faults one to another, and pray one for another, that ye may be healed. The effectual fervent prayer of a righteous man availeth much.",
  },
  {
    reference: "Philippians 4:6–7",
    text: "Be careful for nothing; but in every thing by prayer and supplication with thanksgiving let your requests be made known unto God. And the peace of God, which passeth all understanding, shall keep your hearts and minds through Christ Jesus.",
  },
  {
    reference: "Psalm 55:17",
    text: "Evening, and morning, and at noon, will I pray, and cry aloud: and he shall hear my voice.",
  },
];

function PrayerContactPanel({ type = "phone" }) {
  const isWhatsApp = type === "whatsapp";
  const Icon = isWhatsApp ? MessageCircle : Phone;

  return (
    <div
      className={`opm-contact-panel ${isWhatsApp ? "opm-whatsapp-panel" : "opm-phone-panel"}`}
    >
      <div className="opm-contact-icon">
        <Icon size={25} />
      </div>

      <div className="opm-contact-content">
        <span className="opm-contact-label">
          {isWhatsApp
            ? "WHATSAPP PRAYER SUPPORT"
            : "ONLINE PRAYER PHONE SUPPORT"}
        </span>
        <h3>
          {isWhatsApp
            ? "Connect With Us on WhatsApp"
            : "Speak With Our Prayer Team"}
        </h3>
        <p>
          {isWhatsApp
            ? "Send your prayer request or contact us for online meeting details."
            : "Call us for prayer support, spiritual encouragement and meeting information."}
        </p>

        <div className="opm-number-list">
          {prayerNumbers.map((number) => (
            <a
              href={
                isWhatsApp
                  ? `https://wa.me/${number.replace(/\D/g, "")}`
                  : `tel:${number.replace(/\s/g, "")}`
              }
              key={number}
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

export default function OnlinePrayerMeeting() {
  return (
    <main className="opm-page">
      {/* Hero */}
      <section className="opm-hero">
        <div className="opm-hero-overlay" />
        <div className="opm-hero-content">
          <span className="opm-eyebrow">
            <Globe size={16} /> 24/7 ONLINE PRAYER SUPPORT
          </span>
          <h1>WELCOME TO GOD’S FAMILY ONLINE PRAYER TOWER</h1>
          <div className="opm-hero-line" />
          <p>United in Prayer, Connected by Faith, Love and Hope</p>
          <a href="#opm-schedule" className="opm-hero-button">
            View Prayer Schedule <ArrowRight size={17} />
          </a>
        </div>
        <div className="opm-hero-bottom">
          <span>PRAYER</span>
          <span>FAITH</span>
          <span>LOVE</span>
          <span>FELLOWSHIP</span>
        </div>
      </section>

      {/* Welcome */}
      <section className="opm-welcome opm-section">
        <div className="opm-welcome-mark">
          <Cross size={34} />
        </div>
        <div className="opm-welcome-content">
          <span className="opm-section-kicker">
            A WORLDWIDE PRAYER MINISTRY
          </span>
          <h2>Connected Through Prayer, Strengthened Through Faith</h2>
          <p>
            We warmly welcome you to the GOD’S FAMILY ONLINE PRAYER TOWER, an
            online Christian prayer ministry dedicated to sharing the Word of
            God, proclaiming the Gospel of Jesus Christ and praying for people
            and families throughout the world.
          </p>
          <p>
            Through Google Meet, Zoom, mobile calls and WhatsApp, we desire to
            connect with people from different places and provide opportunities
            for prayer, biblical encouragement, spiritual counselling and
            Christian fellowship.
          </p>
          <p>
            Distance should never discourage anyone from seeking prayer and
            fellowship. Wherever you are, you are warmly invited to join our
            online prayer meetings and share your prayer requests with us.
          </p>
        </div>
      </section>

      {/* Online platforms */}
      <section className="opm-platform-strip">
        <div className="opm-platform-heading">
          <span>PRAY WITH US FROM ANYWHERE</span>
          <h2>Stay Connected in Prayer</h2>
        </div>
        <div className="opm-platform-item">
          <Video size={25} />
          <div>
            <strong>Google Meet</strong>
            <span>Online prayer meetings</span>
          </div>
        </div>
        <div className="opm-platform-item">
          <Headphones size={25} />
          <div>
            <strong>Zoom</strong>
            <span>Prayer and fellowship</span>
          </div>
        </div>
        <div className="opm-platform-item">
          <MessageCircle size={25} />
          <div>
            <strong>WhatsApp</strong>
            <span>Prayer requests and support</span>
          </div>
        </div>
        <div className="opm-platform-item">
          <Phone size={25} />
          <div>
            <strong>Mobile Calls</strong>
            <span>Personal prayer support</span>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="opm-services opm-section">
        <div className="opm-section-heading">
          <span className="opm-section-kicker">HOW WE PRAY FOR YOU</span>
          <h2>OUR ONLINE PRAYER SERVICES</h2>
          <p>
            We provide prayer and spiritual encouragement for the following
            needs:
          </p>
        </div>

        <div className="opm-services-grid">
          {prayerServices.map((service) => {
            const Icon = service.icon;
            return (
              <article className="opm-service-card" key={service.number}>
                <div className="opm-service-top">
                  <span className="opm-service-number">{service.number}</span>
                  <div className="opm-service-icon">
                    <Icon size={25} />
                  </div>
                </div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <span className="opm-card-line" />
              </article>
            );
          })}
        </div>
      </section>

      {/* Contact panels */}
      <section className="opm-contact-section">
        <div className="opm-contact-heading">
          <span className="opm-section-kicker">
            WE ARE HERE TO PRAY WITH YOU
          </span>
          <h2>ONLINE PRAYER AND COUNSELLING CONTACT</h2>
          <p>Reach our prayer team through phone or WhatsApp.</p>
        </div>
        <div className="opm-contact-panels">
          <PrayerContactPanel type="phone" />
          <PrayerContactPanel type="whatsapp" />
        </div>
      </section>

      {/* Daily schedule */}
      <section className="opm-schedule opm-section" id="opm-schedule">
        <div className="opm-section-heading">
          <span className="opm-section-kicker">JOIN US IN PRAYER</span>
          <h2>GOOGLE MEET ONLINE PRAYER MEETING SCHEDULE</h2>
          <p>
            We warmly invite you to participate in our regular online prayer
            meetings.
          </p>
        </div>

        <div className="opm-schedule-layout">
          <div className="opm-schedule-main">
            <div className="opm-schedule-title">
              <div>
                <Sunrise size={25} />
              </div>
              <div>
                <span>DAILY SCHEDULE</span>
                <h3>DAILY PRAYER MEETINGS</h3>
              </div>
            </div>
            <div className="opm-schedule-table-wrap">
              <table className="opm-schedule-table">
                <thead>
                  <tr>
                    <th>Day</th>
                    <th>Prayer Meeting</th>
                    <th>Time</th>
                  </tr>
                </thead>
                <tbody>
                  {dailySchedule.map((item) => {
                    const Icon = item.icon;
                    return (
                      <tr key={item.prayer}>
                        <td>{item.day}</td>
                        <td>
                          <span className="opm-table-prayer">
                            <Icon size={18} />
                            {item.prayer}
                          </span>
                        </td>
                        <td className="opm-table-time">{item.time}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          <div className="opm-fasting-card">
            <div className="opm-fasting-icon">
              <Cross size={27} />
            </div>
            <span className="opm-fasting-kicker">SPECIAL PRAYER TIME</span>
            <h3>GOOGLE MEET ONLINE FASTING PRAYER SCHEDULE</h3>
            <h4>SPECIAL FASTING PRAYER MEETINGS</h4>
            <div className="opm-fasting-list">
              {fastingSchedule.map((item) => (
                <div className="opm-fasting-row" key={item.day}>
                  <span>{item.day}</span>
                  <strong>{item.time}</strong>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="opm-schedule-note">
          <Clock size={20} />
          <p>
            <strong>All meeting times are Indian Standard Time (IST).</strong>
            Kindly contact us in advance to receive the appropriate Google Meet
            or Zoom meeting link. Meeting links and access details may be shared
            according to the scheduled programmes.
          </p>
        </div>
      </section>

      {/* Contact numbers strip */}
      <section className="opm-number-band">
        <div className="opm-number-band-content">
          <span>ONLINE PRAYER HELPLINE / WHATSAPP NUMBERS</span>
          <h2>We Would Be Glad to Hear From You</h2>
          <p>
            Contact us for prayer support, counselling and online meeting
            details.
          </p>
        </div>
        <div className="opm-number-band-list">
          {prayerNumbers.map((number) => (
            <a
              href={`https://wa.me/${number.replace(/\D/g, "")}`}
              key={number}
              target="_blank"
              rel="noreferrer"
            >
              <MessageCircle size={17} /> {number}
            </a>
          ))}
        </div>
      </section>

      {/* Bible verses */}
      <section className="opm-verses opm-section">
        <div className="opm-section-heading">
          <span className="opm-section-kicker">
            STRENGTHENED BY THE WORD OF GOD
          </span>
          <h2>HOLY BIBLE VERSES – PRAYER AND FAITH</h2>
          <p>
            God hears the prayers of His people. Let us come to Him in faith.
          </p>
        </div>
        <div className="opm-verses-grid">
          {bibleVerses.map((verse, index) => (
            <article className="opm-verse-card" key={verse.reference}>
              <span className="opm-verse-index">
                {String(index + 1).padStart(2, "0")}
              </span>
              <BookOpen size={22} className="opm-verse-icon" />
              <h3>{verse.reference}</h3>
              <p>“{verse.text}”</p>
            </article>
          ))}
        </div>
      </section>

      {/* Become a prayer partner */}
      <section className="opm-partner-section">
        <div className="opm-partner-decoration">
          <HandHeart size={70} />
        </div>
        <div className="opm-partner-content">
          <span className="opm-section-kicker">JOIN HANDS WITH US</span>
          <h2>BECOME A PRAYER PARTNER AND SUPPORT OUR ONLINE MINISTRY</h2>
          <h3>Dear Precious Friends,</h3>
          <p>
            GOD’S FAMILY ONLINE PRAYER TOWER desires to reach people and
            families across the world through continuous prayer, online
            fellowship, biblical teaching and spiritual encouragement.
          </p>
          <p>
            We warmly invite you to become a regular participant in our online
            prayer meetings and join us in praying for the needs of individuals,
            families and nations.
          </p>
          <p>
            We also invite you to become a Prayer Partner, Ministry Member or
            Financial Supporter.
          </p>
          <p>
            Your prayers and voluntary financial contributions will help us
            maintain our online prayer services, expand our ministry outreach,
            share the Gospel and support our charitable activities for poor,
            needy and suffering people.
          </p>
          <p>
            Your generous support, however small or large, will be deeply
            appreciated. Please give cheerfully and willingly according to your
            ability.
          </p>
          <p>
            Let us unite in prayer, faith and love and become a blessing to the
            people and families of the world.
          </p>
          <a href="#opm-contact-details" className="opm-partner-button">
            Contact Our Ministry <ArrowRight size={17} />
          </a>
        </div>
      </section>

      {/* Contact details */}
      <section
        className="opm-contact-details opm-section"
        id="opm-contact-details"
      >
        <div className="opm-contact-details-heading">
          <span className="opm-section-kicker">CONTACT AND CONNECT</span>
          <h2>GOD’S FAMILY ONLINE PRAYER TOWER</h2>
          <p>We welcome your prayer requests and fellowship.</p>
        </div>

        <div className="opm-details-grid">
          <div className="opm-details-block">
            <div className="opm-details-icon">
              <Phone size={23} />
            </div>
            <h3>ONLINE PRAYER HELPLINE</h3>
            {prayerNumbers.map((number) => (
              <a href={`tel:${number.replace(/\s/g, "")}`} key={number}>
                {number}
              </a>
            ))}
          </div>
          <div className="opm-details-block">
            <div className="opm-details-icon">
              <Mail size={23} />
            </div>
            <h3>EMAIL</h3>
            <a href="mailto:godsfamily2000@gmail.com">
              godsfamily2000@gmail.com
            </a>
            <a href="mailto:godsfamily2001@gmail.com">
              godsfamily2001@gmail.com
            </a>
          </div>
          <div className="opm-details-block">
            <div className="opm-details-icon">
              <Video size={23} />
            </div>
            <h3>ONLINE MEETING PLATFORMS</h3>
            <span>Google Meet</span>
            <span>Zoom</span>
            <span>Mobile Calls and WhatsApp</span>
          </div>
        </div>
      </section>
      <VideoContainer
        title="Online Prayer Meeting – Videos"
        categories={[requestedVideos.onlinePrayerMeeting]}
        columns={3}
      />
      {/* Closing */}
      <section className="opm-closing">
        <div className="opm-closing-inner">
          <Church size={32} />
          <span className="opm-closing-kicker">
            GOD’S FAMILY – THE UNIVERSAL FAMILY
          </span>
          <h2>
            WE LOVE, WE CARE, WE SHARE AND WE PRAY FOR THE FAMILIES OF THE
            WORLD.
          </h2>
          <p>
            May the Almighty God bless you, your family and all the works of
            your hands.
          </p>
          <p className="opm-closing-praise">
            TO GOD BE ALL THE GLORY, HONOUR AND PRAISE. AMEN!
          </p>
          <div className="opm-closing-author">
            <strong>Pastor P. R. Pani</strong>
            <span>Founder and President</span>
            <span>GOD’S FAMILY – The universal Family</span>
          </div>
        </div>
      </section>
    </main>
  );
}
