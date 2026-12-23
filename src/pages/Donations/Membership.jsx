import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Church,
  Heart,
  HeartHandshake,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Sparkles,
  Users,
  Wallet,
} from "lucide-react";

import "../../styles/pages/donations/membership-page.css";
import MembershipApplicationForm from "./MembershipForm";
import SEO from "../../components/common/SEO";

const contacts = [
  { number: "+91 8754054789", link: "918754054789" },
  { number: "+91 9677486631", link: "919677486631" },
  { number: "+91 8124013328", link: "918124013328" },
  { number: "+91 8754685724", link: "918754685724" },
];

const membershipTypes = [
  {
    number: "01",
    title: "Individual Membership",
    description:
      "For individuals who wish to associate with GOD’S FAMILY, participate in prayer and fellowship activities and support its mission.",
    icon: Users,
  },
  {
    number: "02",
    title: "Family Membership",
    description:
      "For families who wish to participate together in prayer, Bible study, fellowship and compassionate service.",
    icon: HeartHandshake,
  },
  {
    number: "03",
    title: "Prayer Partner Membership",
    description:
      "For individuals who wish to support the ministry primarily through regular prayer, intercession and spiritual encouragement.",
    icon: Heart,
  },
  {
    number: "04",
    title: "Volunteer Membership",
    description:
      "For individuals who are willing to contribute their time, abilities and skills towards suitable ministry activities.",
    icon: Church,
  },
  {
    number: "05",
    title: "Life Membership",
    description:
      "For individuals who wish to maintain a long-term association with GOD’S FAMILY, subject to the ministry’s approved membership terms and conditions.",
    icon: Sparkles,
  },
];

const scriptures = [
  {
    reference: "1 Corinthians 12:27",
    verse: "Now ye are the body of Christ, and members in particular.",
  },
  {
    reference: "Ephesians 4:3",
    verse: "Endeavouring to keep the unity of the Spirit in the bond of peace.",
  },
  {
    reference: "Romans 12:5",
    verse:
      "So we, being many, are one body in Christ, and every one members one of another.",
  },
  {
    reference: "Galatians 6:2",
    verse: "Bear ye one another's burdens, and so fulfil the law of Christ.",
  },
  {
    reference: "Hebrews 10:24",
    verse:
      "And let us consider one another to provoke unto love and to good works:",
  },
  {
    reference: "Colossians 3:14",
    verse:
      "And above all these things put on charity, which is the bond of perfectness.",
  },
  {
    reference: "Acts 2:42",
    verse:
      "And they continued stedfastly in the apostles' doctrine and fellowship, and in breaking of bread, and in prayers.",
  },
  {
    reference: "Psalm 133:1",
    verse:
      "Behold, how good and how pleasant it is for brethren to dwell together in unity!",
  },
];

function MembershipContacts() {
  return (
    <div className="mem-contact-grid">
      {contacts.map((contact) => (
        <a
          href={`https://wa.me/${contact.link}`}
          target="_blank"
          rel="noreferrer"
          key={contact.link}
          className="mem-contact-link"
        >
          <MessageCircle size={18} />
          <span>{contact.number}</span>
          <ArrowRight size={15} />
        </a>
      ))}
    </div>
  );
}

export default function Membership() {
  return (
    <>
      <SEO
        title="Become a Member"
        description="Become a member of GOD'S FAMILY INDIA and participate in supporting Christian ministry and compassionate service."
        path="/membership"
         image="/logo.jpg"

      />
      <main className="mem-page">
        {/* HERO */}
        <section className="mem-hero">
          <div className="mem-hero-pattern" />
          <div className="mem-container mem-hero-layout">
            <div className="mem-hero-content">
              <span className="mem-kicker">
                GOD’S FAMILY – THE UNIVERSAL FAMILY
              </span>

              <h1>
                BECOME A<span> MEMBER OF</span>
                GOD’S FAMILY
              </h1>

              <h2>Join Hands with Us in Prayer, Love, Faith and Service</h2>

              <blockquote className="mem-hero-verse">
                “For we are members of his body, of his flesh, and of his
                bones.”
                <cite>— Ephesians 5:30 (KJV)</cite>
              </blockquote>

              <a href="#membership-application" className="mem-hero-button">
                Apply for Membership <ArrowRight size={17} />
              </a>
            </div>

            <div className="mem-hero-art">
              <div className="mem-hero-ring mem-ring-one" />
              <div className="mem-hero-ring mem-ring-two" />
              <div className="mem-hero-emblem">
                <Users size={57} strokeWidth={1.2} />
                <span>ONE FAMILY</span>
                <small>UNITED IN CHRIST</small>
              </div>
              <div className="mem-hero-floating">
                <Heart size={18} />
                LOVE • FAITH • SERVICE
              </div>
            </div>
          </div>
          <div className="mem-hero-bottom">
            <span>PRAYER</span>
            <i />
            <span>FELLOWSHIP</span>
            <i />
            <span>COMPASSION</span>
            <i />
            <span>SERVICE</span>
          </div>
        </section>

        {/* INTRODUCTION */}
        <section className="mem-intro mem-section">
          <div className="mem-container mem-intro-layout">
            <div className="mem-intro-side">
              <div className="mem-intro-icon">
                <HeartHandshake size={46} />
              </div>
              <span>UNITED IN CHRIST</span>
              <h2>One Family. One Faith. One Mission.</h2>
            </div>

            <div className="mem-intro-content">
              <span className="mem-eyebrow">WELCOME TO OUR FELLOWSHIP</span>
              <h2>Become Part of GOD’S FAMILY</h2>
              <p>
                GOD’S FAMILY is a Christian ministry committed to serving God by
                serving His people through prayer, evangelism, spiritual
                counselling, follow-up, soul winning, discipleship, church
                planting, children’s ministry, meetings and programmes, and love
                and compassion activities.
              </p>
              <p>
                Our vision is to bring people and families closer to God, share
                the Gospel of Jesus Christ, strengthen Christian fellowship and
                extend love and compassion to those who are suffering and in
                need.
              </p>
              <p>
                We warmly invite individuals, families, prayer partners,
                pastors, church leaders, missionaries, volunteers and
                well-wishers who share our vision and mission to become members
                of GOD’S FAMILY.
              </p>
              <p>
                Membership provides an opportunity to identify with our
                ministry, participate in suitable activities, support our
                mission and grow together in Christian faith and fellowship.
              </p>
              <p className="mem-intro-highlight">
                Let us become one family in Christ, united in prayer,
                strengthened by faith and committed to serving humanity.
              </p>
            </div>
          </div>
        </section>

        {/* MEMBERSHIP VISION */}
        <section className="mem-vision mem-section">
          <div className="mem-container mem-vision-layout">
            <div className="mem-section-heading">
              <span className="mem-eyebrow">OUR MEMBERSHIP VISION</span>
              <h2>A Fellowship Built on Faith and Love</h2>
              <span className="mem-heading-line" />
            </div>

            <p>
              Our desire is to develop a loving and prayerful fellowship of
              believers who encourage one another, grow in the Word of God and
              work together to fulfil the mission of Jesus Christ.
            </p>
            <p>
              We believe that every member can contribute something meaningful
              through prayer, encouragement, time, talents, skills, voluntary
              service or financial support.
            </p>
            <div className="mem-vision-highlight">
              <Heart size={25} />
              <p>
                You do not need to be wealthy, influential or highly educated to
                become a blessing to others. A sincere heart, willingness to
                serve and love for God and humanity are valuable gifts.
              </p>
            </div>
          </div>
        </section>

        {/* MEMBERSHIP TYPES */}
        <section className="mem-types mem-section">
          <div className="mem-container">
            <div className="mem-section-heading">
              <span className="mem-eyebrow">FIND YOUR PLACE IN OUR FAMILY</span>
              <h2>Types of Membership</h2>
              <p>
                GOD’S FAMILY may provide the following membership categories,
                subject to the ministry’s approved membership policy.
              </p>
              <span className="mem-heading-line" />
            </div>

            <div className="mem-types-grid">
              {membershipTypes.map((item) => {
                const Icon = item.icon;
                return (
                  <article className="mem-type-card" key={item.number}>
                    <span className="mem-type-number">{item.number}</span>
                    <div className="mem-type-icon">
                      <Icon size={28} />
                    </div>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </article>
                );
              })}
            </div>

            <div className="mem-policy-note">
              <ShieldCheck size={23} />
              <p>
                The availability, eligibility, fees or voluntary contributions,
                and benefits of each category will be communicated by the
                ministry before membership is confirmed.
              </p>
            </div>
          </div>
        </section>

        {/* APPLICATION FORM */}
        <section
          className="mem-application mem-section"
          id="membership-application"
        >
          <div className="mem-container">
            <div className="mem-section-heading">
              <span className="mem-eyebrow">TAKE THE NEXT STEP</span>
              <h2>Membership Application Form</h2>
              <p>
                Kindly complete the form below to express your interest in
                becoming part of GOD’S FAMILY. Our ministry will review your
                application and contact you.
              </p>
              <span className="mem-heading-line" />
            </div>

            <MembershipApplicationForm />
          </div>
        </section>

        {/* CONTACT PRAYER SUPPORT */}
        <section className="mem-prayer-contact mem-section">
          <div className="mem-container">
            <div className="mem-prayer-contact-heading">
              <span className="mem-eyebrow">WE ARE HERE TO PRAY WITH YOU</span>
              <h2>International Prayer Help</h2>
              <p>
                For prayer support and membership enquiries, you may contact
                GOD’S FAMILY through the WhatsApp numbers below.
              </p>
            </div>

            <div className="mem-prayer-contact-boxes">
              <div className="mem-prayer-contact-box">
                <MessageCircle size={25} />
                <h3>International Prayer Help Contact Number</h3>
                <MembershipContacts />
              </div>

              <div className="mem-prayer-contact-box">
                <Phone size={25} />
                <h3>International Prayer Help Phone Number</h3>
                <MembershipContacts />
              </div>
            </div>
          </div>
        </section>

        {/* SCRIPTURES */}
        <section className="mem-scriptures mem-section">
          <div className="mem-container">
            <div className="mem-section-heading">
              <span className="mem-eyebrow">HOLY BIBLE VERSES – KJV</span>
              <h2>Unity and Fellowship in Christ</h2>
              <span className="mem-heading-line" />
            </div>

            <div className="mem-scriptures-grid">
              {scriptures.map((item, index) => (
                <article className="mem-scripture-card" key={item.reference}>
                  <span className="mem-scripture-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <BookOpen size={22} />
                  <h3>{item.reference}</h3>
                  <p>“{item.verse}”</p>
                  <span className="mem-scripture-version">
                    KING JAMES VERSION
                  </span>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* INVITATION */}
        <section className="mem-invitation mem-section">
          <div className="mem-container mem-invitation-layout">
            <div>
              <span className="mem-eyebrow">A HEARTFELT INVITATION</span>
              <h2>Dear Brothers and Sisters in Christ,</h2>
              <p>
                Are you looking for a Christian fellowship where you can grow in
                faith, participate in prayer, study God’s Word and serve people
                in need?
              </p>
              <p>
                Do you have a heart to pray for suffering families, share the
                Gospel, encourage new believers or extend compassion to the poor
                and disadvantaged?
              </p>
              <p>We warmly welcome you to become a member of GOD’S FAMILY.</p>
              <p>
                You can become a valuable part of this mission through your
                prayers, encouragement, time, talents, voluntary service and
                fellowship.
              </p>
              <p>
                Let us stand together as one family in Christ, support one
                another and share the everlasting love of Jesus with the world.
              </p>
              <div className="mem-invitation-highlight">
                YOU ARE NOT JUST JOINING A MINISTRY; YOU ARE BECOMING PART OF A
                FAMILY UNITED IN FAITH, LOVE, PRAYER AND SERVICE.
              </div>
              <a
                href="#membership-application"
                className="mem-invitation-button"
              >
                Join GOD’S FAMILY <ArrowRight size={17} />
              </a>
            </div>

            <div className="mem-invitation-art">
              <div className="mem-invitation-circle">
                <Users size={62} />
                <span>TOGETHER</span>
                <small>IN CHRIST</small>
              </div>
            </div>
          </div>
        </section>

        {/* PRAYER FOR MEMBERS */}
        <section className="mem-prayer mem-section">
          <div className="mem-container">
            <div className="mem-prayer-card">
              <div className="mem-prayer-icon">
                <Heart size={30} />
              </div>
              <span className="mem-eyebrow">OUR PRAYER FOR OUR MEMBERS</span>
              <h2>A Prayer for Every Member</h2>

              <div className="mem-prayer-text">
                <p>Heavenly Father,</p>
                <p>
                  We thank You for every individual and family who desires to
                  become part of GOD’S FAMILY. Bless every member and prayer
                  partner. Strengthen their faith, guide their decisions,
                  protect their families and fill their hearts with Your love
                  and peace.
                </p>
                <p>
                  Help us to remain united in Christ, faithful in prayer,
                  sincere in service and compassionate towards those who are
                  suffering.
                </p>
                <p>
                  Give every member wisdom to use their talents and abilities
                  for good purposes. Teach us to encourage one another, forgive
                  one another and work together in humility and love.
                </p>
                <p>
                  May GOD’S FAMILY become a blessing to individuals, families,
                  churches and communities through the grace of our Lord Jesus
                  Christ.
                </p>
                <p>In His precious name, we pray. Amen.</p>
              </div>
            </div>
          </div>
        </section>

        {/* CONTACT DETAILS */}
        <section className="mem-contact-section mem-section">
          <div className="mem-container">
            <div className="mem-section-heading">
              <span className="mem-eyebrow">
                WE WOULD LOVE TO HEAR FROM YOU
              </span>
              <h2>Contact Us for Membership Enquiries</h2>
              <span className="mem-heading-line" />
            </div>

            <div className="mem-contact-panel">
              <div className="mem-contact-panel-header">
                <div className="mem-contact-logo">
                  <Users size={35} />
                </div>
                <div>
                  <h3>GOD’S FAMILY MINISTRY</h3>
                  <p>Founder Cum President: Pastor P. R. Pani</p>
                </div>
              </div>

              <div className="mem-contact-panel-body">
                <h4>
                  <MessageCircle size={19} /> Mobile / WhatsApp
                </h4>
                <MembershipContacts />

                <div className="mem-email-block">
                  <h4>
                    <Mail size={19} /> Email
                  </h4>
                  <a href="mailto:godsfamily2000@gmail.com">
                    godsfamily2000@gmail.com
                  </a>
                  <a href="mailto:godsfamily2001@gmail.com">
                    godsfamily2001@gmail.com
                  </a>
                </div>
              </div>

              <div className="mem-contact-motto">
                “WE LOVE, WE CARE, WE SHARE AND WE PRAY FOR THE FAMILIES OF THE
                WORLD.”
                <strong>
                  GOD’S FAMILY – SERVING GOD BY SERVING HIS PEOPLE
                </strong>
              </div>
            </div>
          </div>
        </section>

        {/* DONATION INFORMATION */}
        <section className="mem-donation mem-section">
          <div className="mem-container">
            <div className="mem-section-heading">
              <span className="mem-eyebrow">SUPPORT THE MINISTRY</span>
              <h2>Voluntary Donations and Offerings</h2>
              <p>
                Come, join hands with us. Let us pray together, grow together,
                love together and serve humanity together in the name of Jesus
                Christ.
              </p>
              <span className="mem-heading-line" />
            </div>

            <div className="mem-donation-note">
              <Wallet size={26} />
              <p>
                You can send your donation, free-will offering, thanksgiving
                offering or tithe through the methods below. Financial
                contributions are voluntary and are not a compulsory condition
                of membership.
              </p>
            </div>

            <div className="mem-payment-methods">
              <div>
                <span>01</span>
                <h3>DD / Cheque / Money Order</h3>
                <p>
                  Through DD, cheque or money order to the officially confirmed
                  GOD’S FAMILY address. Please contact the ministry to confirm
                  payee and delivery details before sending.
                </p>
              </div>
              <div>
                <span>02</span>
                <h3>GPay / PhonePe / Paytm / UPI</h3>
                <p>Mobile numbers: 8754054789 / 9677486631</p>
              </div>
            </div>

            <div className="mem-bank-grid">
              <article className="mem-bank-card">
                <div className="mem-bank-card-heading">
                  <Wallet size={22} />
                  <h3>Bank Detail for Direct Transaction – 1</h3>
                </div>
                <h4>Pranaya Ranjan Pani P</h4>
                <dl>
                  <div>
                    <dt>SBI A/C No.</dt>
                    <dd>33321029851</dd>
                  </div>
                  <div>
                    <dt>IFSC</dt>
                    <dd>SBIN0013074</dd>
                  </div>
                  <div>
                    <dt>SWIFT Code</dt>
                    <dd>SBININBB473</dd>
                  </div>
                  <div>
                    <dt>Branch Code</dt>
                    <dd>13074</dd>
                  </div>
                  <div>
                    <dt>MICR</dt>
                    <dd>632002100</dd>
                  </div>
                  <div>
                    <dt>CIF No.</dt>
                    <dd>86955694425</dd>
                  </div>
                  <div>
                    <dt>Branch</dt>
                    <dd>Katpadi Branch, Vellore, Tamil Nadu, India</dd>
                  </div>
                  <div>
                    <dt>Mobile</dt>
                    <dd>+91 8754054789</dd>
                  </div>
                </dl>
              </article>

              <article className="mem-bank-card">
                <div className="mem-bank-card-heading">
                  <Wallet size={22} />
                  <h3>Bank Detail for Direct Transaction – 2</h3>
                </div>
                <h4>CHRISTADASI PANI</h4>
                <dl>
                  <div>
                    <dt>SBI A/C No.</dt>
                    <dd>20270942294</dd>
                  </div>
                  <div>
                    <dt>IFSC</dt>
                    <dd>SBIN0013074</dd>
                  </div>
                  <div>
                    <dt>SWIFT Code</dt>
                    <dd>SBININBB473</dd>
                  </div>
                  <div>
                    <dt>Branch Code</dt>
                    <dd>13074</dd>
                  </div>
                  <div>
                    <dt>MICR</dt>
                    <dd>632002100</dd>
                  </div>
                  <div>
                    <dt>CIF No.</dt>
                    <dd>86955694425</dd>
                  </div>
                  <div>
                    <dt>Branch</dt>
                    <dd>Katpadi Branch, Vellore, Tamil Nadu, India</dd>
                  </div>
                  <div>
                    <dt>Mobile</dt>
                    <dd>+91 9677486631</dd>
                  </div>
                </dl>
              </article>
            </div>

            <div className="mem-remittance-grid">
              <article className="mem-remittance-card">
                <h3>Western Union / MoneyGram Details – 1</h3>
                <strong>Pranaya Ranjan Pani</strong>
                <p>
                  No. 18, 3rd Main Road Bharathinagar,
                  <br />
                  3rd Cross, Dharapadavedu, Katpadi,
                  <br />
                  Vellore-632007, Tamil Nadu State, India.
                </p>
                <p>Mobile: +91 8754054789</p>
              </article>

              <article className="mem-remittance-card">
                <h3>Western Union / MoneyGram Details – 2</h3>
                <strong>CHRISTADASI PANI</strong>
                <p>
                  W/O – Pranaya Ranjan Pani
                  <br />
                  No. 18, 3rd Main Road Bharathinagar,
                  <br />
                  3rd Cross, Dharapadavedu, Katpadi,
                  <br />
                  Vellore-632007, Tamil Nadu State, India.
                </p>
                <p>Mobile: +91 9677486631</p>
              </article>
            </div>

            <div className="mem-bank-warning">
              <ShieldCheck size={22} />
              <p>
                Please contact GOD’S FAMILY to verify the current payment
                details and beneficiary name before transferring funds. Never
                share your UPI PIN, banking password or OTP with anyone.
              </p>
            </div>
          </div>
        </section>

        {/* CLOSING */}
        <section className="mem-closing">
          <div className="mem-container mem-closing-inner">
            <HeartHandshake size={42} />
            <h2>
              COME, JOIN HANDS WITH US. LET US PRAY TOGETHER, GROW TOGETHER,
              LOVE TOGETHER AND SERVE HUMANITY TOGETHER IN THE NAME OF JESUS
              CHRIST.
            </h2>
            <span />
            <p>GOD’S FAMILY – SERVING GOD BY SERVING HIS PEOPLE</p>
            <strong>
              WE LOVE, WE CARE, WE SHARE AND WE PRAY FOR THE FAMILIES OF THE
              WORLD.
            </strong>
          </div>
        </section>
      </main>
    </>
  );
}
