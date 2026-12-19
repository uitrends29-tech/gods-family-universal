
import {
  Heart,
  HandHeart,
  Users,
  Baby,
  Sparkles,
  ShieldCheck,
  BookOpen,
  GraduationCap,
  BriefcaseBusiness,
  Wallet,
  HeartHandshake,
  Cross,
  Globe,
  Phone,
  MessageCircle,
  Mail,
  ArrowRight,
  CalendarDays,
  Clock,
  Video,
  Sunrise,
  HandHelping,
  Church,
  Flame,
  Sprout,
  Scale,
  HelpingHand,
} from "lucide-react";
import "../../styles/pages/fasting-prayer-meeting.css";

const prayerNumbers = [
  "+91 8754054789",
  "+91 9677486631",
  "+91 8124013328",
  "+91 8754685724",
];

const fastingPurposes = [
  {
    number: "01",
    title: "Seeking God's Presence",
    description:
      "To humble ourselves before Almighty God and seek His presence, mercy, grace and guidance.",
    icon: Cross,
  },
  {
    number: "02",
    title: "Family Blessings",
    description:
      "To pray for the peace, unity, love, protection and spiritual growth of families.",
    icon: Users,
  },
  {
    number: "03",
    title: "Divine Healing",
    description:
      "To pray for people suffering from sickness, chronic diseases, disabilities and other difficult circumstances.",
    icon: Heart,
  },
  {
    number: "04",
    title: "Gift of Child",
    description:
      "To pray for married couples longing for the blessing of children.",
    icon: Baby,
  },
  {
    number: "05",
    title: "Deliverance and Spiritual Freedom",
    description:
      "To pray for people experiencing spiritual struggles, fear, oppression and bondage.",
    icon: ShieldCheck,
  },
  {
    number: "06",
    title: "Peace and Reconciliation",
    description:
      "To pray for broken families, separated couples, misunderstandings and troubled relationships.",
    icon: HeartHandshake,
  },
  {
    number: "07",
    title: "Employment and Financial Needs",
    description:
      "To pray for people facing unemployment, financial difficulties, debts and other economic challenges.",
    icon: BriefcaseBusiness,
  },
  {
    number: "08",
    title: "Children and Youth",
    description:
      "To pray for children's protection, education, wisdom, good character and bright future.",
    icon: GraduationCap,
  },
  {
    number: "09",
    title: "Spiritual Growth",
    description:
      "To encourage believers to grow in faith, holiness, obedience, love and fellowship with God.",
    icon: Sprout,
  },
  {
    number: "10",
    title: "Evangelism and Salvation",
    description:
      "To pray for the salvation of souls and the spread of the Gospel of Jesus Christ throughout the world.",
    icon: BookOpen,
  },
  {
    number: "11",
    title: "Nations and World Peace",
    description:
      "To pray for peace, righteousness, justice and the welfare of people and nations.",
    icon: Globe,
  },
  {
    number: "12",
    title: "Those Who Are Suffering",
    description:
      "To remember the poor, needy, blind, disabled, lepers, widows, orphans and destitute people in our prayers.",
    icon: HandHeart,
  },
];

const bibleVerses = [
  {
    reference: "Matthew 6:16–18",
    text: "Moreover when ye fast, be not, as the hypocrites, of a sad countenance: for they disfigure their faces, that they may appear unto men to fast. Verily I say unto you, They have their reward. But thou, when thou fastest, anoint thine head, and wash thy face; That thou appear not unto men to fast, but unto thy Father which is in secret: and thy Father, which seeth in secret, shall reward thee openly.",
  },
  {
    reference: "Joel 2:12",
    text: "Therefore also now, saith the LORD, turn ye even to me with all your heart, and with fasting, and with weeping, and with mourning:",
  },
  {
    reference: "Ezra 8:23",
    text: "So we fasted and besought our God for this: and he was intreated of us.",
  },
  {
    reference: "Isaiah 58:6",
    text: "Is not this the fast that I have chosen? to loose the bands of wickedness, to undo the heavy burdens, and to let the oppressed go free, and that ye break every yoke?",
  },
  {
    reference: "Daniel 9:3",
    text: "And I set my face unto the Lord God, to seek by prayer and supplications, with fasting, and sackcloth, and ashes:",
  },
  {
    reference: "Acts 13:2–3",
    text: "As they ministered to the Lord, and fasted, the Holy Ghost said, Separate me Barnabas and Saul for the work whereunto I have called them. And when they had fasted and prayed, and laid their hands on them, they sent them away.",
  },
  {
    reference: "Matthew 17:21",
    text: "Howbeit this kind goeth not out but by prayer and fasting.",
  },
  {
    reference: "James 5:16",
    text: "Confess your faults one to another, and pray one for another, that ye may be healed. The effectual fervent prayer of a righteous man availeth much.",
  },
];

function FastingContactPanel({ type = "phone" }) {
  const isWhatsApp = type === "whatsapp";
  const Icon = isWhatsApp ? MessageCircle : Phone;

  return (
    <div className={`fpm-contact-panel ${isWhatsApp ? "fpm-whatsapp-panel" : ""}`}>
      <div className="fpm-contact-icon">
        <Icon size={25} />
      </div>
      <div className="fpm-contact-content">
        <span className="fpm-contact-kicker">
          {isWhatsApp ? "WHATSAPP PRAYER HELPLINE" : "PRAYER HELPLINE PHONE NUMBER"}
        </span>
        <h3>{isWhatsApp ? "Connect Through WhatsApp" : "Speak With Our Prayer Team"}</h3>
        <p>
          Contact us for fasting prayer meeting details, prayer support and
          online meeting links.
        </p>
        <div className="fpm-number-list">
          {prayerNumbers.map((number) => (
            <a
              key={number}
              href={
                isWhatsApp
                  ? `https://wa.me/${number.replace(/\D/g, "")}`
                  : `tel:${number.replace(/\s/g, "")}`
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

export default function FastingPrayerMeeting() {
  return (
    <main className="fpm-page">
      {/* Hero */}
      <section className="fpm-hero">
        <div className="fpm-hero-overlay" />
        <div className="fpm-hero-content">
          <span className="fpm-hero-kicker">
            <Flame size={17} /> ONLINE FASTING PRAYER MINISTRY
          </span>
          <h1>GOD’S FAMILY ONLINE FASTING PRAYER MINISTRY</h1>
          <div className="fpm-hero-divider" />
          <p>United in Fasting, Prayer, Faith and Fellowship</p>
          <blockquote>
            “PRAY WITHOUT CEASING.”
            <span>1 THESSALONIANS 5:17 (KJV)</span>
          </blockquote>
          <a href="#fpm-schedule" className="fpm-hero-button">
            View Fasting Schedule <ArrowRight size={17} />
          </a>
        </div>
        <div className="fpm-hero-bottom">
          <span>HUMILITY</span>
          <span>PRAYER</span>
          <span>FASTING</span>
          <span>FAITH</span>
        </div>
      </section>

      {/* Welcome */}
      <section className="fpm-welcome fpm-section">
        <div className="fpm-welcome-symbol">
          <HandHeart size={42} />
        </div>
        <div className="fpm-welcome-content">
          <span className="fpm-kicker">WELCOME TO GOD’S FAMILY</span>
          <h2>WELCOME TO GOD’S FAMILY ONLINE FASTING PRAYER MINISTRY!</h2>
          <p>
            Fasting and prayer are powerful spiritual disciplines through which
            we humble ourselves before Almighty God, seek His presence,
            strengthen our faith, and dedicate our lives and families to His
            divine will.
          </p>
          <p>
            In the midst of life's challenges, difficulties, sicknesses, family
            problems, financial struggles and spiritual battles, we invite you
            to join hands with GOD’S FAMILY in united fasting and prayer through
            Google Meet and Zoom.
          </p>
          <p>
            Our desire is to bring people and families from different places
            and nations together in the presence of God, encouraging one
            another to grow spiritually, trust in His promises, and seek His
            guidance through sincere prayer and fasting.
          </p>
          <p>
            Whether you are going through a difficult situation, praying for
            your family, seeking spiritual growth, or simply longing for a
            closer relationship with God, you are warmly invited to participate
            in our online fasting prayer meetings.
          </p>
        </div>
      </section>

      {/* Schedule */}
      <section className="fpm-schedule-section fpm-section" id="fpm-schedule">
        <div className="fpm-section-heading">
          <span className="fpm-kicker">SET ASIDE TIME FOR GOD</span>
          <h2>OUR FASTING PRAYER SCHEDULE</h2>
          <p>
            GOD’S FAMILY conducts special online fasting prayer meetings on
            the following days:
          </p>
        </div>

        <div className="fpm-schedule-layout">
          <div className="fpm-schedule-intro">
            <div className="fpm-schedule-icon">
              <CalendarDays size={31} />
            </div>
            <span>SPECIAL ONLINE MEETINGS</span>
            <h3>Join Us in United Fasting and Prayer</h3>
            <p>
              Come together in faith and fellowship as we seek God's presence,
              guidance and strength through fasting and prayer.
            </p>
            <div className="fpm-platform-label">
              <Video size={19} />
              <span>Meeting Platforms: Google Meet and Zoom</span>
            </div>
          </div>

          <div className="fpm-schedule-list">
            {[
              { day: "Every Tuesday", time: "12:00 PM to 02:00 PM", number: "01" },
              { day: "Every Thursday", time: "12:00 PM to 02:00 PM", number: "02" },
              { day: "Every Friday", time: "12:00 PM to 02:00 PM", number: "03" },
            ].map((item) => (
              <div className="fpm-schedule-row" key={item.day}>
                <span className="fpm-schedule-number">{item.number}</span>
                <div className="fpm-schedule-day">
                  <strong>{item.day}</strong>
                  <span>Fasting Prayer Meeting</span>
                </div>
                <div className="fpm-schedule-time">
                  <Clock size={17} />
                  <strong>{item.time}</strong>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="fpm-schedule-note">
          <span className="fpm-note-icon"><BookOpen size={21} /></span>
          <p>
            <strong>IMPORTANT NOTE:</strong> Kindly contact us in advance to
            receive the appropriate Google Meet or Zoom meeting link. Meeting
            links and access details may be shared according to the scheduled
            programmes.
          </p>
        </div>
      </section>

      {/* Contact panels */}
      <section className="fpm-contact-section">
        <div className="fpm-section-heading">
          <span className="fpm-kicker">24/7 HOURS PRAYER HELPLINE</span>
          <h2>CONTACT US FOR PRAYER SUPPORT</h2>
          <p>Connect with GOD’S FAMILY through phone or WhatsApp.</p>
        </div>
        <div className="fpm-contact-grid">
          <FastingContactPanel type="phone" />
          <FastingContactPanel type="whatsapp" />
        </div>
      </section>

      {/* Purpose */}
      <section className="fpm-purpose-section fpm-section">
        <div className="fpm-section-heading">
          <span className="fpm-kicker">UNITED IN FAITH AND INTERCESSION</span>
          <h2>PURPOSE OF OUR FASTING PRAYER MEETINGS</h2>
          <p>
            Our fasting prayer meetings are conducted with the following
            spiritual purposes:
          </p>
        </div>
        <div className="fpm-purpose-grid">
          {fastingPurposes.map((purpose) => {
            const Icon = purpose.icon;
            return (
              <article className="fpm-purpose-card" key={purpose.number}>
                <div className="fpm-purpose-card-top">
                  <span>{purpose.number}</span>
                  <div><Icon size={25} /></div>
                </div>
                <h3>{purpose.title}</h3>
                <p>{purpose.description}</p>
                <span className="fpm-purpose-accent" />
              </article>
            );
          })}
        </div>
      </section>

      {/* Why participate */}
      <section className="fpm-why-section">
        <div className="fpm-why-visual">
          <div className="fpm-why-symbol">
            <Flame size={58} />
          </div>
          <span>FASTING</span>
          <strong>PRAYER</strong>
          <span>FAITH AND FELLOWSHIP</span>
        </div>
        <div className="fpm-why-content">
          <span className="fpm-kicker">GROW CLOSER TO GOD</span>
          <h2>WHY SHOULD WE PARTICIPATE IN FASTING AND PRAYER?</h2>
          <p>
            Fasting is an opportunity to humble ourselves before God and
            dedicate time to prayer, worship, repentance and spiritual
            reflection. It helps us focus our hearts on God rather than
            allowing the worries and distractions of everyday life to control
            us.
          </p>
          <p>
            When we come together in fasting and prayer, we encourage one
            another, share our burdens and seek God’s wisdom and direction.
          </p>
          <p>
            We believe that every person and every family deserves love, care,
            compassion and prayer. Therefore, we welcome you to become part of
            this united prayer fellowship.
          </p>
          <div className="fpm-why-quote">
            “Let us come together with humble hearts and sincere prayers.”
          </div>
        </div>
      </section>

      {/* Second helpline strip */}
      <section className="fpm-helpline-band">
        <div>
          <span>ONLINE FASTING PRAYER SUPPORT</span>
          <h2>Let Us Pray Together</h2>
          <p>Reach us for prayer fellowship and meeting information.</p>
        </div>
        <div className="fpm-helpline-numbers">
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
      <section className="fpm-verses-section fpm-section">
        <div className="fpm-section-heading">
          <span className="fpm-kicker">THE WORD OF GOD</span>
          <h2>HOLY BIBLE VERSES ABOUT FASTING AND PRAYER (KJV)</h2>
          <p>
            Let the Scriptures encourage us to seek God with sincere hearts.
          </p>
        </div>
        <div className="fpm-verses-grid">
          {bibleVerses.map((verse, index) => (
            <article className="fpm-verse-card" key={verse.reference}>
              <div className="fpm-verse-card-top">
                <span>{String(index + 1).padStart(2, "0")}</span>
                <BookOpen size={23} />
              </div>
              <h3>{verse.reference}</h3>
              <p>“{verse.text}”</p>
            </article>
          ))}
        </div>
      </section>

      {/* Invitation */}
      <section className="fpm-invitation-section">
        <div className="fpm-invitation-inner">
          <div className="fpm-invitation-mark">
            <HeartHandshake size={43} />
          </div>
          <span className="fpm-kicker">YOU ARE NOT ALONE</span>
          <h2>A HEARTFELT INVITATION</h2>
          <h3>Dear beloved brothers and sisters in Christ,</h3>
          <p>
            Are you carrying a heavy burden in your heart? Are you praying for
            your family, children, marriage, health, employment or future? Are
            you longing for peace, spiritual strength and God's guidance in
            your life?
          </p>
          <p>
            You are not alone. Let us come together before the throne of grace
            with humble hearts and sincere prayers.
          </p>
          <p>
            Set aside these special hours to seek God through fasting and
            prayer. Let us pray for one another, encourage one another and
            stand together in faith.
          </p>
          <p className="fpm-invitation-highlight">
            Your prayer matters. Your family matters. Your life matters. You
            are precious in the sight of God.
          </p>
          <p>
            May our united prayers become an expression of faith, love,
            compassion and fellowship as we seek God's will for our lives and
            for the families of the world.
          </p>
          <a href="#fpm-contact-details" className="fpm-invitation-button">
            Contact GOD’S FAMILY <ArrowRight size={17} />
          </a>
        </div>
      </section>

      {/* Contact details */}
      <section className="fpm-details-section fpm-section" id="fpm-contact-details">
        <div className="fpm-section-heading">
          <span className="fpm-kicker">WE ARE HERE TO CONNECT WITH YOU</span>
          <h2>CONTACT GOD’S FAMILY</h2>
          <p>GOD’S FAMILY – The universal Family</p>
        </div>
        <div className="fpm-details-grid">
          <div className="fpm-details-card">
            <div className="fpm-details-icon"><Phone size={24} /></div>
            <h3>WHATSAPP / MOBILE</h3>
            {prayerNumbers.map((number) => (
              <a href={`tel:${number.replace(/\s/g, "")}`} key={number}>{number}</a>
            ))}
          </div>
          <div className="fpm-details-card">
            <div className="fpm-details-icon"><Mail size={24} /></div>
            <h3>EMAIL</h3>
            <a href="mailto:godsfamily2000@gmail.com">godsfamily2000@gmail.com</a>
            <a href="mailto:godsfamily2001@gmail.com">godsfamily2001@gmail.com</a>
          </div>
          <div className="fpm-details-card">
            <div className="fpm-details-icon"><Church size={24} /></div>
            <h3>FOUNDER CUM PRESIDENT</h3>
            <strong>Pastor P. R. Pani</strong>
            <span>GOD’S FAMILY – The universal Family</span>
          </div>
        </div>
      </section>

      {/* Support */}
      <section className="fpm-support-section">
        <div className="fpm-support-icon"><HandHelping size={46} /></div>
        <div className="fpm-support-content">
          <span className="fpm-kicker">PARTNER WITH OUR MINISTRY</span>
          <h2>SUPPORT OUR MINISTRY</h2>
          <p>
            If you are touched by our ministry and wish to support this prayer
            initiative, you are warmly invited to extend your voluntary
            financial support towards the ministry's prayer activities,
            evangelism and service to needy and suffering families.
          </p>
          <p>
            Every cheerful contribution, according to one's ability and
            willingness, is appreciated. Your support helps us continue
            serving people through prayer, compassion and the Gospel of Jesus
            Christ.
          </p>
          <blockquote>
            “God loveth a cheerful giver.”
            <span>2 Corinthians 9:7 (KJV)</span>
          </blockquote>
        </div>
      </section>

      {/* Motto */}
      <section className="fpm-closing">
        <div className="fpm-closing-inner">
          <div className="fpm-closing-icon"><Cross size={34} /></div>
          <span className="fpm-kicker">OUR MOTTO</span>
          <h2>WE LOVE, WE CARE, WE SHARE AND WE PRAY FOR THE FAMILIES OF THE WORLD.</h2>
          <h3>GOD’S FAMILY – SERVING GOD BY SERVING HIS PEOPLE.</h3>
          <p>
            May Almighty God bless you and your family with His grace, peace,
            strength and guidance. Amen.
          </p>
          <div className="fpm-founder-signature">
            <strong>Pastor P. R. Pani</strong>
            <span>Founder and President</span>
            <span>GOD’S FAMILY – The universal Family</span>
          </div>
        </div>
      </section>
    </main>
  );
}
