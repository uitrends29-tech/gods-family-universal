import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Heart,
  HeartHandshake,
  MessageCircle,
  Phone,
  ShieldCheck,
  Users,
  HandHeart,
  Mail,
  Globe2,
  Church,
  Send,
  Sparkles,
  Quote,
  Smartphone,
  MapPin,
} from "lucide-react";
import { Link } from "react-router-dom";
import "../../styles/pages/multiple-ministries/whatsapp-ministry-page.css";
const whatsappSpiritualGroups = [
  "GOD’S FAMILY Andhra/Telangana State",
  "GOD’S FAMILY Arunachal Pradesh",
  "GOD’S FAMILY Assam State",
  "GOD’S FAMILY Bihar Goa State",
  "GOD’S FAMILY Chhattisgarh State",
  "GOD’S FAMILY Delhi Goa State",
  "GOD’S FAMILY Goa State",
  "GOD’S FAMILY Gujarat State",
  "GOD’S FAMILY Haryana State",
  "GOD’S FAMILY Himachal Pradesh",
  "GOD’S FAMILY Jammu & Kashmir State",
  "GOD’S FAMILY Jharkhand State",
  "GOD’S FAMILY Karnataka State",
  "GOD’S FAMILY Kerala State",
  "GOD’S FAMILY Madhya Pradesh",
  "GOD’S FAMILY Maharashtra Goa State",
  "GOD’S FAMILY Manipur State",
  "GOD’S FAMILY Meghalaya State",
  "GOD’S FAMILY Mizoram State",
  "GOD’S FAMILY Nagaland State",
  "GOD’S FAMILY Odisha State",
  "GOD’S FAMILY Punjab State",
  "GOD’S FAMILY Rajasthan State",
  "GOD’S FAMILY Sikkim Goa State",
  "GOD’S FAMILY Tamilnadu State",
  "GOD’S FAMILY Uttar Pradesh",
  "GOD’S FAMILY Uttarakhand State",
  "GOD’S FAMILY West Bengal",
  "GOD’S FAMILY – Baby Blessing",
  "GOD’S FAMILY – My Own Family",
];

const whatsappNumbers = [
  "918754054789",
  "919677486631",
  "918124013328",
  "918754685724",
];

const emails = ["godsfamily2000@gmail.com", "godsfamily2001@gmail.com"];

const visionPoints = [
  "Sharing God’s Word, Bible verses and spiritual messages.",
  "Sharing prayer requests and praying for one another.",
  "Encouraging families facing difficult circumstances.",
  "Sharing Christian testimonies and faith-building messages.",
  "Participating in online prayer meetings and ministry programmes.",
  "Promoting love, unity, peace, care and compassion.",
  "Encouraging people to grow spiritually and strengthen their faith.",
];

const missionPoints = [
  "Receive prayer requests from individuals and families.",
  "Pray for people facing sickness, suffering and difficult circumstances.",
  "Encourage families experiencing misunderstandings, conflicts and separation.",
  "Pray for married couples longing for the gift of children.",
  "Support people facing fear, anxiety, loneliness and emotional burdens.",
  "Pray for children, students and young people for wisdom, education and a bright future.",
  "Remember unemployed people and those experiencing financial difficulties.",
  "Encourage people who desire to know Jesus Christ and grow spiritually.",
  "Share God’s Word and Bible-based encouragement.",
  "Pray for the poor, needy, disabled, blind, widows, orphans and suffering people.",
];

const prayerNeeds = [
  {
    title: "Healing Prayer",
    description:
      "Sickness, chronic diseases, disabilities and health challenges.",
    icon: Heart,
  },
  {
    title: "Baby Blessing",
    description: "Couples longing for the gift of a child.",
    icon: Users,
  },
  {
    title: "Family Blessing",
    description: "Love, unity, peace and harmony in families.",
    icon: HeartHandshake,
  },
  {
    title: "Marriage and Relationships",
    description: "Troubled marriages and family reconciliation.",
    icon: Heart,
  },
  {
    title: "Deliverance Prayer",
    description: "Spiritual struggles, fear and oppression.",
    icon: ShieldCheck,
  },
  {
    title: "Anointing and Spiritual Growth",
    description: "A deeper relationship with God.",
    icon: Sparkles,
  },
  {
    title: "Children’s Blessing",
    description: "Children’s protection, education and future.",
    icon: Users,
  },
  {
    title: "Employment and Business",
    description: "Job opportunities, career and business needs.",
    icon: Globe2,
  },
  {
    title: "Financial Difficulties",
    description: "Poverty, debts and economic hardships.",
    icon: HandHeart,
  },
  {
    title: "Peace and Comfort",
    description: "Grief, loneliness, disappointment and emotional pain.",
    icon: HeartHandshake,
  },
  {
    title: "Salvation",
    description: "Knowing Jesus Christ and receiving eternal life.",
    icon: BookOpen,
  },
  {
    title: "Special Prayer Requests",
    description: "Any other personal, family or spiritual needs.",
    icon: MessageCircle,
  },
];

const steps = [
  "Save any one of our GOD’S FAMILY WhatsApp contact numbers.",
  "Send us a WhatsApp message describing your prayer request.",
  "Mention your name and prayer need, if you wish.",
  "Our ministry team will remember your request in prayer.",
  "You may also share Bible verses and spiritual messages with your family and friends.",
];

const scriptures = [
  {
    reference: "JEREMIAH 33:3",
    text: "Call unto me, and I will answer thee, and shew thee great and mighty things, which thou knowest not.",
  },
  {
    reference: "PSALM 34:17",
    text: "The righteous cry, and the LORD heareth, and delivereth them out of all their troubles.",
  },
  {
    reference: "PHILIPPIANS 4:6–7",
    text: "Be careful for nothing; but in every thing by prayer and supplication with thanksgiving let your requests be made known unto God. And the peace of God, which passeth all understanding, shall keep your hearts and minds through Christ Jesus.",
  },
  {
    reference: "1 PETER 5:7",
    text: "Casting all your care upon him; for he careth for you.",
  },
  {
    reference: "JAMES 5:16",
    text: "Confess your faults one to another, and pray one for another, that ye may be healed. The effectual fervent prayer of a righteous man availeth much.",
  },
  {
    reference: "PSALM 50:15",
    text: "And call upon me in the day of trouble: I will deliver thee, and thou shalt glorify me.",
  },
  {
    reference: "MATTHEW 11:28",
    text: "Come unto me, all ye that labour and are heavy laden, and I will give you rest.",
  },
  {
    reference: "ROMANS 12:12",
    text: "Rejoicing in hope; patient in tribulation; continuing instant in prayer.",
  },
];

function WhatsAppContactCard({ number, index, compact = false }) {
  const formatted = `+91 ${number.slice(2, 6)} ${number.slice(6, 10)} ${number.slice(10)}`;

  return (
    <a
      className={`whatsapp-contact-card ${compact ? "whatsapp-contact-card-compact" : ""}`}
      href={`https://wa.me/${number}`}
      target="_blank"
      rel="noreferrer"
    >
      <span className="whatsapp-contact-index">0{index + 1}</span>
      <span className="whatsapp-contact-icon">
        <MessageCircle size={21} />
      </span>
      <span className="whatsapp-contact-details">
        <strong>{formatted}</strong>
        <small>WhatsApp Prayer Support</small>
      </span>
      <ArrowRight size={17} className="whatsapp-contact-arrow" />
    </a>
  );
}

function WhatsAppContactSection({ alternate = false }) {
  return (
    <section
      className={`whatsapp-contact-section ${alternate ? "whatsapp-contact-section-alt" : ""}`}
    >
      <div className="whatsapp-contact-inner">
        <div className="whatsapp-contact-heading">
          <span className="whatsapp-section-kicker">
            WE ARE HERE TO PRAY FOR YOU
          </span>
          <h2>24/7 WhatsApp Prayer Support</h2>
          <p>
            Whatever you are going through, you are welcome to share your prayer
            request with GOD’S FAMILY.
          </p>
        </div>
        <div className="whatsapp-contact-grid">
          {whatsappNumbers.map((number, index) => (
            <WhatsAppContactCard key={number} number={number} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default function WhatsAppMinistry() {
  return (
    <main className="whatsapp-ministry-page">
      {/* Hero */}
      <section className="whatsapp-hero">
        <div className="whatsapp-hero-decoration whatsapp-hero-decoration-one" />
        <div className="whatsapp-hero-decoration whatsapp-hero-decoration-two" />

        <div className="whatsapp-hero-inner">
          <div className="whatsapp-hero-content">
            <span className="whatsapp-hero-label">
              <HeartHandshake size={16} />
              GOD’S FAMILY – THE UNIVERSAL FAMILY
            </span>

            <span className="whatsapp-hero-overline">WHATSAPP MINISTRY</span>
            <h1>
              GOD’S FAMILY
              <span>PHONE AND WHATSAPP</span>
              PRAYER SUPPORT
            </h1>
            <p className="whatsapp-hero-tagline">
              A CARING PRAYER FELLOWSHIP – WE ARE HERE TO PRAY FOR YOU!
            </p>

            <div className="whatsapp-hero-verse">
              <Quote size={27} />
              <p>
                “Call unto me, and I will answer thee, and shew thee great and
                mighty things, which thou knowest not.”
              </p>
              <strong>JEREMIAH 33:3 (KJV)</strong>
            </div>

            <a href="#whatsapp-contacts" className="whatsapp-hero-button">
              <MessageCircle size={18} />
              Contact Us for Prayer
              <ArrowRight size={17} />
            </a>
          </div>

          <div className="whatsapp-hero-visual">
            <div className="whatsapp-hero-ring whatsapp-hero-ring-one" />
            <div className="whatsapp-hero-ring whatsapp-hero-ring-two" />
            <div className="whatsapp-phone-art">
              <div className="whatsapp-phone-speaker" />
              <div className="whatsapp-phone-screen">
                <div className="whatsapp-phone-header">
                  <span className="whatsapp-phone-avatar">
                    <Heart size={20} />
                  </span>
                  <span>
                    <strong>GOD’S FAMILY</strong>
                    <small>Prayer Support</small>
                  </span>
                </div>
                <div className="whatsapp-phone-message">
                  <p>Welcome to our prayer fellowship.</p>
                  <small>We are here to pray for you.</small>
                </div>
                <div className="whatsapp-phone-message whatsapp-phone-message-right">
                  <p>Please pray for my family.</p>
                  <small>Prayer request</small>
                </div>
                <div className="whatsapp-phone-message">
                  <p>You are remembered in our prayers.</p>
                  <small>GOD’S FAMILY</small>
                </div>
                <div className="whatsapp-phone-input">
                  <span>Send a prayer request...</span>
                  <Send size={15} />
                </div>
              </div>
            </div>
            <span className="whatsapp-hero-floating whatsapp-floating-heart">
              <Heart size={22} />
            </span>
            <span className="whatsapp-hero-floating whatsapp-floating-bible">
              <BookOpen size={23} />
            </span>
            <span className="whatsapp-hero-floating whatsapp-floating-pray">
              <HandHeart size={23} />
            </span>
            <div className="whatsapp-hero-visual-caption">
              <span />
              PRAYER • CARE • FELLOWSHIP
              <span />
            </div>
          </div>
        </div>
      </section>

      {/* Welcome */}
      <section className="whatsapp-welcome">
        <div className="whatsapp-welcome-aside">
          <span className="whatsapp-section-kicker">YOU ARE NOT ALONE</span>
          <h2>Welcome to GOD’S FAMILY Phone and WhatsApp Ministry</h2>
          <div className="whatsapp-gold-rule" />
          <p>Let us stand together in faith, hope and love.</p>
        </div>
        <div className="whatsapp-welcome-content">
          <p className="whatsapp-welcome-lead">
            Are you going through a difficult time? Is your heart burdened with
            worries, sickness, family problems, financial struggles, loneliness
            or spiritual challenges? Do you need someone to pray with you and
            encourage you through God’s Word?
          </p>
          <p>
            You are not alone! GOD’S FAMILY is committed to praying for
            individuals and families across India and throughout the world,
            offering spiritual encouragement, prayer support and guidance
            through the love of our Lord Jesus Christ.
          </p>
          <p>
            We warmly invite you to contact us through phone or WhatsApp and
            share your prayer requests. Whatever your situation may be, we would
            be happy to remember you and your family in our prayers.
          </p>
          <p>
            You do not have to carry every burden alone. Let us pray together in
            faith, hope and love!
          </p>
          <div className="whatsapp-welcome-note">
            <Heart size={21} />
            <span>You are welcome. Your prayer request matters.</span>
          </div>
        </div>
      </section>

      {/* State-wise groups */}
      <section className="whatsapp-state-section">
        <div className="whatsapp-state-heading">
          <span className="whatsapp-section-kicker">
            ONE NATION • ONE FAMILY IN CHRIST
          </span>
          <h2>Our State-Wise WhatsApp Fellowship Groups</h2>
          <h3>UNITING PEOPLE ACROSS INDIA</h3>
          <p>
            GOD’S FAMILY is a growing nationwide WhatsApp prayer fellowship
            connecting thousands of people from different states of India!
          </p>
        </div>

        <div className="whatsapp-state-content">
          <div className="whatsapp-india-card">
            <div className="whatsapp-india-map-symbol">
              <MapPin size={54} />
              <Globe2 size={28} />
            </div>
            <span>INDIA</span>
            <strong>UNITED IN PRAYER</strong>
            <small>ONE UNIVERSAL FAMILY</small>
          </div>

          <div className="whatsapp-state-copy">
            <p>
              With a vision of bringing people together as one Universal Family
              in the love of Almighty God, we have established various WhatsApp
              groups under the names of different Indian states.
            </p>
            <p>
              Each state has its own dedicated GOD’S FAMILY WhatsApp fellowship
              group, providing an opportunity for people from that particular
              state to connect, share spiritual messages, receive prayer
              encouragement and participate in our ministry activities.
            </p>
            <div className="whatsapp-example-card">
              <span className="whatsapp-example-icon">
                <Users size={23} />
              </span>
              <div>
                <span className="whatsapp-section-kicker">FOR EXAMPLE</span>
                <h3>GOD’S FAMILY ODISHA</h3>
                <p>
                  A dedicated WhatsApp fellowship group for people from Odisha,
                  bringing together thousands of members to share God’s Word,
                  prayer requests, spiritual messages and Christian fellowship.
                </p>
              </div>
            </div>
            <p>
              Similarly, we have state-wise WhatsApp groups representing
              different states of India, with the vision of connecting people
              from every corner of our nation.
            </p>
          </div>
        </div>

        <div className="whatsapp-state-vision">
          <Globe2 size={27} />
          <p>
            OUR VISION IS TO BRING PEOPLE FROM ALL STATES OF INDIA TOGETHER AS
            ONE FAMILY IN CHRIST!
          </p>
        </div>

        <div className="whatsapp-state-benefits">
          <h3>Through these groups, we encourage:</h3>
          <div className="whatsapp-state-benefit-grid">
            {visionPoints.map((point, index) => (
              <div className="whatsapp-state-benefit" key={point}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <p>{point}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="whatsapp-state-invite">
          <p>
            We warmly invite you, your family members, relatives and friends to
            become part of the appropriate GOD’S FAMILY state-wise WhatsApp
            fellowship group.
          </p>
          <strong>
            LET US UNITE INDIA THROUGH PRAYER, LOVE, FAITH AND THE WORD OF GOD!
          </strong>
        </div>
      </section>

      <div id="whatsapp-contacts">
        <WhatsAppContactSection />
      </div>

      <section className="wa-section">
        <div className="container">
          <div className="wa-section-heading">
            <h2>WhatsApp Spiritual Groups for Prayer and Counseling</h2>
            <p>
              If you wish to join our WhatsApp Spiritual Group, kindly contact
              us through WhatsApp and share your
              <strong> Name, District Name and State Name</strong>, so that we
              can add you according to your state or region.
            </p>
            <p>
              Kindly note that each person should join only one or two WhatsApp
              groups, not multiple groups.
            </p>
          </div>

          <div className="wa-group-rules">
            <h3>Important Notice and Group Rules</h3>
            <p>
              These WhatsApp Spiritual Groups are created for prayer requests
              and testimonies only. They are not intended for personal chatting
              or calls with other members.
            </p>
            <ul>
              <li>
                Personal calls and private messaging with members are
                prohibited.
              </li>
              <li>
                Personal chatting and unrelated discussions are not permitted.
              </li>
              <li>Please respect the privacy and boundaries of all members.</li>
              <li>
                Members who violate the group rules may be removed and blocked
                from further participation.
              </li>
            </ul>
          </div>

          <div className="wa-state-groups-heading">
            <h3>Names of Our WhatsApp Spiritual Groups</h3>
          </div>

          <div className="wa-state-groups-grid">
            {whatsappSpiritualGroups.map((group, index) => (
              <div className="wa-state-group-card" key={group}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <p>{group}</p>
              </div>
            ))}
          </div>

          <div className="wa-group-help">
            <h3>Unable to Join a WhatsApp Spiritual Group?</h3>
            <p>
              If you are unable to join the WhatsApp Spiritual Group, kindly
              call or message us through our official Phone/WhatsApp contact
              numbers.
            </p>
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="whatsapp-mission">
        <div className="whatsapp-mission-heading">
          <span className="whatsapp-section-kicker">WHAT WE STAND FOR</span>
          <h2>Our Mission</h2>
          <p>
            Our mission is to reach people wherever they are and provide prayer
            support and spiritual encouragement.
          </p>
          <p>Through phone calls and WhatsApp communication, we aim to:</p>
        </div>

        <div className="whatsapp-mission-list">
          {missionPoints.map((point, index) => (
            <div className="whatsapp-mission-item" key={point}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <p>{point}</p>
              <CheckCircle2 size={18} />
            </div>
          ))}
        </div>
      </section>

      {/* Prayer needs */}
      <section className="whatsapp-needs">
        <div className="whatsapp-section-heading">
          <span className="whatsapp-section-kicker">
            WE CARE ABOUT YOUR NEEDS
          </span>
          <h2>Prayer Support for Your Needs</h2>
          <p>You may contact GOD’S FAMILY for prayer concerning:</p>
        </div>

        <div className="whatsapp-needs-grid">
          {prayerNeeds.map((need, index) => {
            const Icon = need.icon;
            return (
              <article className="whatsapp-need-card" key={need.title}>
                <div className="whatsapp-need-top">
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <Icon size={25} />
                </div>
                <h3>{need.title}</h3>
                <p>{need.description}</p>
              </article>
            );
          })}
        </div>
        <p className="whatsapp-medical-note">
          Prayer can offer spiritual comfort and encouragement. Please continue
          appropriate medical treatment and seek qualified professional care
          when needed.
        </p>
      </section>

      {/* How to send */}
      <section className="whatsapp-howto">
        <div className="whatsapp-howto-intro">
          <span className="whatsapp-section-kicker">
            WE WOULD BE HAPPY TO HEAR FROM YOU
          </span>
          <h2>How to Send Your Prayer Request</h2>
          <p>
            Connecting with our prayer fellowship is simple. Follow these steps
            to send your prayer request through WhatsApp.
          </p>
          <div className="whatsapp-howto-icon">
            <Smartphone size={45} />
            <MessageCircle size={25} />
          </div>
        </div>

        <div className="whatsapp-howto-steps">
          {steps.map((step, index) => (
            <div className="whatsapp-howto-step" key={step}>
              <span>{index + 1}</span>
              <p>{step}</p>
            </div>
          ))}
          <div className="whatsapp-language-note">
            <Globe2 size={20} />
            <p>
              You are welcome to communicate in English or any language in which
              you are comfortable.
            </p>
          </div>
          <div className="whatsapp-privacy-note">
            <ShieldCheck size={20} />
            <p>
              Please share only the personal information necessary for your
              prayer request. Your privacy and dignity deserve respect.
            </p>
          </div>
        </div>
      </section>

      {/* Contact details */}
      <section className="whatsapp-contact-details-section">
        <div className="whatsapp-contact-details-heading">
          <span className="whatsapp-section-kicker">WE ARE HERE FOR YOU</span>
          <h2>Contact Us for Prayer Support</h2>
          <p>GOD’S FAMILY – THE UNIVERSAL FAMILY</p>
        </div>

        <div className="whatsapp-contact-details-layout">
          <div className="whatsapp-contact-details-main">
            <div className="whatsapp-contact-details-title">
              <MessageCircle size={25} />
              <h3>WhatsApp / Mobile Numbers</h3>
            </div>
            <div className="whatsapp-contact-detail-list">
              {whatsappNumbers.map((number, index) => (
                <WhatsAppContactCard
                  key={number}
                  number={number}
                  index={index}
                  compact
                />
              ))}
            </div>
          </div>

          <div className="whatsapp-email-panel">
            <span className="whatsapp-email-icon">
              <Mail size={29} />
            </span>
            <h3>Email Addresses</h3>
            {emails.map((email) => (
              <a href={`mailto:${email}`} key={email}>
                {email}
                <ArrowRight size={15} />
              </a>
            ))}
            <p>
              You may send your prayer requests through WhatsApp or email.
              Responses may take some time depending on the availability of our
              ministry team.
            </p>
          </div>
        </div>

        <div className="whatsapp-emergency-note">
          <ShieldCheck size={21} />
          <p>
            For urgent medical, safety or other emergencies, please contact the
            appropriate local emergency or professional service.
          </p>
        </div>
      </section>

      {/* Scriptures */}
      <section className="whatsapp-scriptures">
        <div className="whatsapp-section-heading">
          <span className="whatsapp-section-kicker">
            STRENGTH AND COMFORT FROM GOD’S WORD
          </span>
          <h2>Holy Bible Verses About Prayer and God’s Care</h2>
          <p>Selected promises and encouragement from the Holy Bible (KJV).</p>
        </div>

        <div className="whatsapp-scriptures-grid">
          {scriptures.map((verse, index) => (
            <article className="whatsapp-scripture-card" key={verse.reference}>
              <span className="whatsapp-scripture-number">
                {String(index + 1).padStart(2, "0")}
              </span>
              <BookOpen size={23} />
              <h3>{verse.reference} (KJV)</h3>
              <p>“{verse.text}”</p>
            </article>
          ))}
        </div>
      </section>

      <WhatsAppContactSection alternate />

      {/* Invitation */}
      <section className="whatsapp-invitation">
        <div className="whatsapp-invitation-mark">
          <HeartHandshake size={45} />
        </div>
        <div className="whatsapp-invitation-content">
          <span className="whatsapp-section-kicker">
            A PERSONAL MESSAGE TO YOU
          </span>
          <h2>A Heartfelt Invitation</h2>
          <h3>Dear Beloved Brothers and Sisters,</h3>
          <p>
            Perhaps you are silently suffering with a burden that nobody else
            understands. Perhaps you have been praying for years for your
            family, children, health, marriage, employment or future. Perhaps
            you simply need someone to stand with you in prayer.
          </p>
          <p>
            Please do not hesitate to contact GOD’S FAMILY. Share your prayer
            request with us, and let us remember you and your family before
            Almighty God.
          </p>
          <p>
            We also warmly invite you to join our state-wise WhatsApp fellowship
            groups and become part of this growing spiritual family. Wherever
            you are in India, there is a place for you in our prayer fellowship.
          </p>
          <p>
            We may not always have answers to every problem, but we believe in
            the power of prayer, the comfort of God’s Word and the importance of
            standing together in love and compassion.
          </p>
          <div className="whatsapp-invitation-highlight">
            <Quote size={24} />
            <p>
              A prayer shared with love can bring encouragement to a troubled
              heart. A word of hope can strengthen a weary soul.
            </p>
          </div>
          <a href="#whatsapp-contacts" className="whatsapp-invitation-button">
            Send Your Prayer Request <ArrowRight size={17} />
          </a>
        </div>
      </section>

      {/* Support */}
      <section className="whatsapp-support">
        <div className="whatsapp-support-visual">
          <div className="whatsapp-support-circle">
            <HandHeart size={65} />
          </div>
          <span>PRAYER • EVANGELISM • COMPASSION</span>
        </div>
        <div className="whatsapp-support-content">
          <span className="whatsapp-section-kicker">
            PARTICIPATE IN OUR MISSION
          </span>
          <h2>Support GOD’S FAMILY Ministry</h2>
          <p>
            GOD’S FAMILY is dedicated to prayer, evangelism, spiritual
            encouragement and compassionate service to people and families in
            need.
          </p>
          <p>
            If you are blessed by our ministry and wish to participate in this
            mission, you are warmly invited to support us through your prayers,
            voluntary contributions and generous support.
          </p>
          <p>
            Your cheerful support can help us continue our prayer ministry,
            maintain our WhatsApp fellowship activities, share the Gospel of
            Jesus Christ and extend love and compassion to needy and suffering
            families.
          </p>
          <div className="whatsapp-support-verse">
            “God loveth a cheerful giver.”
            <strong>2 CORINTHIANS 9:7 (KJV)</strong>
          </div>
          <Link to="/contact" className="whatsapp-support-button">
            Connect with Our Ministry <ArrowRight size={17} />
          </Link>
        </div>
      </section>

      {/* Closing */}
      <section className="whatsapp-closing">
        <div className="whatsapp-closing-heart">
          <Heart size={28} />
        </div>
        <span className="whatsapp-section-kicker">OUR MOTTO</span>
        <h2>
          WE LOVE, WE CARE, WE SHARE AND WE PRAY FOR THE FAMILIES OF THE WORLD.
        </h2>
        <div className="whatsapp-closing-divider">
          <span />
          <Heart size={18} />
          <span />
        </div>
        <h3>GOD’S FAMILY – SERVING GOD BY SERVING HIS PEOPLE.</h3>
        <p className="whatsapp-founder-title">Founder Cum President</p>
        <p className="whatsapp-founder-name">Pastor P. R. Pani</p>
        <p className="whatsapp-closing-blessing">
          May Almighty God bless you, your family and all your loved ones. May
          His grace, mercy, peace and love remain with you always.
        </p>
        <strong className="whatsapp-amen">AMEN!</strong>
      </section>
    </main>
  );
}
