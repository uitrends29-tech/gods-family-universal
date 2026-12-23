// src/pages/Donations/Donations.jsx

import {
  Heart,
  HandHeart,
  Gift,
  Church,
  BookOpen,
  Users,
  HeartHandshake,
  Globe2,
  ShieldCheck,
  Wallet,
  Landmark,
  Smartphone,
  Mail,
  Phone,
  MapPin,
  ArrowUpRight,
  CheckCircle2,
  Quote,
  Sparkles,
  Send,
  CreditCard,
  Church as ChurchIcon,
} from "lucide-react";

import "../../styles/pages/donations/donations-page.css";
import SEO from "../../components/common/SEO";

const donationNumbers = [
  { display: "+91 8754054789", number: "918754054789" },
  { display: "+91 9677486631", number: "919677486631" },
  { display: "+91 8124013328", number: "918124013328" },
  { display: "+91 8754685724", number: "918754685724" },
];

const missionItems = [
  "Support Gospel proclamation and evangelistic outreach.",
  "Strengthen prayer and counselling ministries.",
  "Encourage Bible teaching and discipleship programs.",
  "Support Gospel literature and Christian media outreach.",
  "Encourage church planting and the strengthening of Christian fellowships.",
  "Extend love and compassion to poor and needy families.",
  "Encourage educational support for underprivileged children wherever possible.",
  "Assist vulnerable individuals and communities according to available resources.",
  "Support suitable ministry programs, camps, seminars, and spiritual gatherings.",
  "Continue serving God by serving His people.",
];

const supportAreas = [
  {
    icon: Globe2,
    title: "Gospel Outreach",
    description:
      "People who have not yet heard the Gospel and communities that need spiritual encouragement.",
  },
  {
    icon: HandHeart,
    title: "People in Need",
    description:
      "Poor and needy families, destitute people, and families facing difficult circumstances.",
  },
  {
    icon: Heart,
    title: "Compassion Ministries",
    description:
      "Blind and physically challenged individuals, people affected by leprosy, widows, and orphans.",
  },
  {
    icon: Gift,
    title: "Children and Families",
    description:
      "Children from underprivileged families and people who are suffering, rejected, or neglected.",
  },
];

const givingVerses = [
  {
    reference: "2 Corinthians 9:7",
    text: "Every man according as he purposeth in his heart, so let him give; not grudgingly, or of necessity: for God loveth a cheerful giver.",
  },
  {
    reference: "Proverbs 19:17",
    text: "He that hath pity upon the poor lendeth unto the LORD; and that which he hath given will he pay him again.",
  },
  {
    reference: "Luke 6:38",
    text: "Give, and it shall be given unto you; good measure, pressed down, and shaken together, and running over, shall men give into your bosom. For with the same measure that ye mete withal it shall be measured to you again.",
  },
  {
    reference: "Acts 20:35",
    text: "I have shewed you all things, how that so labouring ye ought to support the weak, and to remember the words of the Lord Jesus, how he said, It is more blessed to give than to receive.",
  },
  {
    reference: "Proverbs 11:25",
    text: "The liberal soul shall be made fat: and he that watereth shall be watered also himself.",
  },
  {
    reference: "1 Chronicles 29:14",
    text: "But who am I, and what is my people, that we should be able to offer so willingly after this sort? for all things come of thee, and of thine own have we given thee.",
  },
  {
    reference: "Matthew 6:3–4",
    text: "But when thou doest alms, let not thy left hand know what thy right hand doeth: That thine alms may be in secret: and thy Father which seeth in secret himself shall reward thee openly.",
  },
  {
    reference: "Hebrews 13:16",
    text: "But to do good and to communicate forget not: for with such sacrifices God is well pleased.",
  },
  {
    reference: "2 Corinthians 8:12",
    text: "For if there be first a willing mind, it is accepted according to that a man hath, and not according to that he hath not.",
  },
  {
    reference: "Philippians 4:19",
    text: "But my God shall supply all your need according to his riches in glory by Christ Jesus.",
  },
];

function DonationContactPanel({ title, subtitle }) {
  return (
    <div className="don-contact-panel">
      <div className="don-contact-icon">
        <HeartHandshake size={25} />
      </div>

      <div className="don-contact-content">
        <span className="don-contact-label">WE ARE HERE TO HELP</span>
        <h3>{title}</h3>
        {subtitle && <p>{subtitle}</p>}

        <div className="don-contact-numbers">
          {donationNumbers.map((item) => (
            <a
              href={`https://wa.me/${item.number}`}
              target="_blank"
              rel="noreferrer"
              key={item.number}
            >
              <Smartphone size={15} />
              {item.display}
              <ArrowUpRight size={14} />
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}

function BankDetailsCard({
  title,
  accountName,
  accountNumber,
  ifsc,
  swift,
  branchCode,
  micr,
  branch,
  mobile,
  address,
}) {
  return (
    <article className="don-bank-card">
      <div className="don-bank-card-heading">
        <div className="don-bank-icon">
          <Landmark size={24} />
        </div>
        <div>
          <span>BANK TRANSFER</span>
          <h3>{title}</h3>
        </div>
      </div>

      <div className="don-bank-details">
        <div className="don-bank-detail">
          <span>Account Holder Name</span>
          <strong>{accountName}</strong>
        </div>

        <div className="don-bank-detail">
          <span>Bank</span>
          <strong>State Bank of India (SBI)</strong>
        </div>

        <div className="don-bank-detail don-bank-account">
          <span>Account Number</span>
          <strong>{accountNumber}</strong>
        </div>

        <div className="don-bank-detail">
          <span>IFSC Code</span>
          <strong>{ifsc}</strong>
        </div>

        <div className="don-bank-detail">
          <span>SWIFT Code</span>
          <strong>{swift}</strong>
        </div>

        <div className="don-bank-detail">
          <span>Branch Code</span>
          <strong>{branchCode}</strong>
        </div>

        <div className="don-bank-detail">
          <span>MICR</span>
          <strong>{micr}</strong>
        </div>

        <div className="don-bank-detail don-bank-detail-full">
          <span>Branch</span>
          <strong>{branch}</strong>
        </div>

        <div className="don-bank-detail don-bank-detail-full">
          <span>Mobile Number</span>
          <a href={`https://wa.me/${mobile.replace(/\D/g, "")}`}>{mobile}</a>
        </div>
      </div>
    </article>
  );
}

function WesternUnionCard({ name, address, mobile, title }) {
  return (
    <article className="don-transfer-card">
      <div className="don-transfer-icon">
        <Send size={23} />
      </div>
      <div className="don-transfer-content">
        <span>INTERNATIONAL MONEY TRANSFER</span>
        <h3>{title}</h3>
        <p className="don-transfer-name">{name}</p>
        <div className="don-transfer-address">
          <MapPin size={17} />
          <p>{address}</p>
        </div>
        <a
          className="don-transfer-mobile"
          href={`https://wa.me/${mobile.replace(/\D/g, "")}`}
        >
          <Phone size={15} />
          {mobile}
        </a>
      </div>
    </article>
  );
}

export default function Donations() {
  return (
    <>
      <SEO
        title="Support Our Ministry"
        description="Support GOD'S FAMILY INDIA and its prayer, evangelism and compassion ministries through your voluntary contributions."
        path="/donations/donation-form"
         image="/logo.png"  
      />

      <main className="don-page">
        {/* HERO */}
        <section className="don-hero">
          <div className="don-hero-pattern" aria-hidden="true">
            <span className="don-hero-orb don-orb-one" />
            <span className="don-hero-orb don-orb-two" />
            <span className="don-hero-orb don-orb-three" />
            <span className="don-hero-star don-star-one">✦</span>
            <span className="don-hero-star don-star-two">✧</span>
            <span className="don-hero-star don-star-three">✦</span>
          </div>

          <div className="don-container don-hero-layout">
            <div className="don-hero-content">
              <span className="don-hero-kicker">
                <Heart size={15} />
                GIVE WITH LOVE · SERVE WITH FAITH
              </span>

              <p className="don-hero-overline">ONLINE PRAYER TOWER INDIA</p>

              <h1>
                SUPPORTING THE
                <span> WORK OF GOD</span>
              </h1>

              <div className="don-hero-divider">
                <span />
                <Heart size={17} />
                <span />
              </div>

              <p className="don-hero-subtitle">
                DONATION – Supporting the Work of God Through Giving,
                Partnership, and Christian Service
              </p>

              <p className="don-hero-description">
                Your voluntary contribution can help strengthen the work of the
                Gospel and extend love and compassion to people who are
                suffering, poor, needy, neglected, and vulnerable.
              </p>

              <a href="#donation-methods" className="don-primary-button">
                Explore Donation Methods
                <ArrowUpRight size={17} />
              </a>
            </div>

            <div className="don-hero-visual">
              <div className="don-hero-circle don-circle-one" />
              <div className="don-hero-circle don-circle-two" />
              <div className="don-hero-emblem">
                <div className="don-emblem-glow" />
                <div className="don-emblem-icon">
                  <HandHeart size={76} strokeWidth={1.25} />
                </div>
                <span className="don-emblem-top">GIVE WITH A</span>
                <strong>CHEERFUL HEART</strong>
                <span className="don-emblem-bottom">2 CORINTHIANS 9:7</span>
              </div>
              <div className="don-floating-note don-floating-top">
                <Sparkles size={17} />
                <span>Giving is an expression of love</span>
              </div>
              <div className="don-floating-note don-floating-bottom">
                <Heart size={17} />
                <span>Love · Care · Share</span>
              </div>
            </div>
          </div>

          <div className="don-hero-footer">
            <span>GOD’S FAMILY INDIA</span>
            <span className="don-footer-line" />
            <span>GIVING · PARTNERSHIP · SERVICE</span>
          </div>
        </section>

        {/* INTRODUCTION */}
        <section className="don-introduction don-section-space">
          <div className="don-container don-intro-layout">
            <div className="don-intro-side">
              <div className="don-intro-symbol">
                <Gift size={43} />
              </div>
              <span>GIVING WITH PURPOSE</span>
              <strong>Every willing gift matters.</strong>
            </div>

            <div className="don-intro-content">
              <span className="don-eyebrow">A HEART OF GENEROSITY</span>
              <h2>
                DONATION – <span>Supporting God’s Work</span>
              </h2>

              <p>
                ONLINE PRAYER TOWER INDIA - GOD'S FAMILY INDIA believes that
                giving is an expression of love, gratitude, faith, and
                willingness to serve Almighty God. Through the generous support
                of willing individuals, families, churches, and well-wishers, we
                desire to strengthen the work of the Gospel and extend love and
                compassion to people who are suffering, poor, needy, neglected,
                and vulnerable.
              </p>

              <p>
                Your voluntary contribution can help support various ministry
                activities, including evangelism, prayer ministry, Gospel
                literature distribution, discipleship, church planting,
                children's ministry, and love and compassion initiatives,
                subject to available resources and applicable requirements.
              </p>

              <p>
                We sincerely appreciate every person who remembers this ministry
                in prayer and every individual who willingly supports its work.
              </p>

              <p>
                We welcome voluntary financial support from individuals,
                families, churches, and well-wishers who desire to partner with
                ONLINE PRAYER TOWER INDIA - GOD'S FAMILY INDIA in its ministry
                activities.
              </p>

              <div className="don-intro-note">
                <CheckCircle2 size={20} />
                <p>
                  Every contribution should be given willingly and according to
                  one's ability. We do not wish to place pressure or compulsion
                  on anyone to donate.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* TRADITIONAL PAYMENT METHODS */}
        <section className="don-traditional-section">
          <div className="don-container don-traditional-layout">
            <div className="don-traditional-icon">
              <Wallet size={36} />
            </div>
            <div>
              <span className="don-eyebrow">TRADITIONAL PAYMENT METHODS</span>
              <h2>Through Cheques / Demand Drafts (DD) / Money Orders</h2>
              <p>
                Those who wish to support the ministry through traditional
                payment methods may use a cheque, demand draft, or money order,
                subject to applicable banking and postal regulations.
              </p>
            </div>
          </div>
        </section>

        {/* VISION */}
        <section className="don-vision-section don-section-space">
          <div className="don-container don-vision-layout">
            <div className="don-vision-art">
              <div className="don-vision-ring">
                <div className="don-vision-center">
                  <Church size={47} />
                  <span>OUR VISION</span>
                </div>
              </div>
              <span className="don-vision-decoration">✦</span>
              <span className="don-vision-decoration don-vision-decoration-two">
                ✧
              </span>
            </div>

            <div className="don-vision-content">
              <span className="don-eyebrow">OUR VISION</span>
              <h2>Encouraging Cheerful Giving and Christian Partnership</h2>
              <p>
                Our vision is to encourage cheerful giving and Christian
                partnership for the advancement of God's Kingdom, the
                proclamation of the Gospel of Jesus Christ, and the service of
                people in need.
              </p>
              <p>
                We desire to use every contribution responsibly, transparently,
                and prayerfully for the purposes for which it is received.
              </p>
            </div>
          </div>
        </section>

        {/* ONLINE DONATION CONTACTS */}
        <section className="don-online-contact-section">
          <div className="don-container">
            <div className="don-section-heading don-heading-light">
              <span className="don-eyebrow">CONNECT WITH OUR MINISTRY</span>
              <h2>ONLINE DONATION CONTACT DETAILS</h2>
              <p>
                For online donation-related enquiries, please contact us through
                WhatsApp.
              </p>
            </div>

            <div className="don-contact-grid">
              <DonationContactPanel
                title="FOR ONLINE DONATION CONTACT NUMBER"
                subtitle="WhatsApp support for online donation enquiries."
              />
              <DonationContactPanel
                title="FOR ONLINE DONATION MOBILE NUMBER"
                subtitle="Reach our ministry through any of the following WhatsApp numbers."
              />
            </div>
          </div>
        </section>

        {/* MISSION */}
        <section className="don-mission-section don-section-space">
          <div className="don-container">
            <div className="don-section-heading">
              <span className="don-eyebrow">OUR MISSION</span>
              <h2>Serving God Through Voluntary Giving</h2>
              <p>
                Through voluntary donations and ministry partnerships, we seek
                to:
              </p>
            </div>

            <div className="don-mission-grid">
              {missionItems.map((item, index) => (
                <article className="don-mission-item" key={item}>
                  <span className="don-mission-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="don-mission-check">
                    <CheckCircle2 size={18} />
                  </span>
                  <p>{item}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* WHY SUPPORT MATTERS */}
        <section className="don-impact-section don-section-space">
          <div className="don-container">
            <div className="don-section-heading">
              <span className="don-eyebrow">YOUR PARTNERSHIP MATTERS</span>
              <h2>Why Your Support Matters</h2>
              <p>
                Your voluntary support can become a meaningful contribution
                towards the work of Christian ministry.
              </p>
            </div>

            <div className="don-impact-grid">
              {supportAreas.map((area, index) => {
                const Icon = area.icon;
                return (
                  <article className="don-impact-card" key={area.title}>
                    <span className="don-impact-index">0{index + 1}</span>
                    <div className="don-impact-icon">
                      <Icon size={29} />
                    </div>
                    <h3>{area.title}</h3>
                    <p>{area.description}</p>
                  </article>
                );
              })}
            </div>

            <div className="don-impact-message">
              <HeartHandshake size={27} />
              <p>
                Through your partnership, we desire to extend the message of
                God's love and compassion to people and families who need
                encouragement, care, and support.
              </p>
            </div>
          </div>
        </section>

        {/* CHARITY CONTACTS */}
        <section className="don-charity-section">
          <div className="don-container">
            <div className="don-section-heading don-heading-light">
              <span className="don-eyebrow">CHARITY AND COMPASSION</span>
              <h2>ONLINE DONATION FOR CHARITY</h2>
              <p>
                Contact our ministry through WhatsApp for donation-related
                enquiries and information.
              </p>
            </div>

            <div className="don-contact-grid">
              <DonationContactPanel
                title="ONLINE DONATION FOR CHARITY CONTACT NUMBER"
                subtitle="WhatsApp contact details for charity donation enquiries."
              />
              <DonationContactPanel
                title="ONLINE DONATION FOR CHARITY WHATSAPP NUMBER"
                subtitle="Connect with our ministry using any number below."
              />
            </div>
          </div>
        </section>

        {/* BIBLE VERSES */}
        <section className="don-scriptures-section don-section-space">
          <div className="don-container">
            <div className="don-section-heading">
              <span className="don-eyebrow">THE WORD OF GOD</span>
              <h2>Biblical Teaching About Giving</h2>
              <p>Selected Bible verses from the King James Version (KJV).</p>
            </div>

            <div className="don-scripture-grid">
              {givingVerses.map((verse, index) => (
                <article
                  className={`don-scripture-card ${
                    index === 0 ? "don-scripture-featured" : ""
                  }`}
                  key={verse.reference}
                >
                  <div className="don-scripture-top">
                    <span>{String(index + 1).padStart(2, "0")}</span>
                    <Quote size={22} />
                  </div>
                  <p>“{verse.text}”</p>
                  <strong>{verse.reference} (KJV)</strong>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* DONATION METHODS */}
        <section className="don-methods-section" id="donation-methods">
          <div className="don-container">
            <div className="don-section-heading">
              <span className="don-eyebrow">WAYS TO SUPPORT THE MINISTRY</span>
              <h2>You Can Send Your Donation</h2>
              <p>
                You can send your donation, free will offering, thanksgiving
                offering, tithe, etc., through the details given below.
              </p>
            </div>

            <div className="don-methods-banner">
              <div className="don-methods-banner-icon">
                <CreditCard size={30} />
              </div>
              <div>
                <span>TRADITIONAL PAYMENT</span>
                <h3>Through DD / Cheque / Money Order</h3>
                <p>
                  Send your contribution to the GOD'S FAMILY address provided
                  below.
                </p>
              </div>
            </div>

            <div className="don-or-divider">
              <span />
              <strong>OR</strong>
              <span />
            </div>

            <div className="don-upi-panel">
              <div className="don-upi-icon">
                <Smartphone size={33} />
              </div>
              <div className="don-upi-content">
                <span>DIGITAL PAYMENT</span>
                <h3>Through GPay / PhonePe / Paytm / UPI</h3>
                <p>
                  Mobile Numbers: <strong>8754054789 / 9677486631</strong>
                </p>
                <div className="don-upi-links">
                  <a
                    href="https://wa.me/918754054789"
                    target="_blank"
                    rel="noreferrer"
                  >
                    <MessageCircleFallback />
                    Contact 8754054789
                    <ArrowUpRight size={15} />
                  </a>
                  <a
                    href="https://wa.me/919677486631"
                    target="_blank"
                    rel="noreferrer"
                  >
                    <MessageCircleFallback />
                    Contact 9677486631
                    <ArrowUpRight size={15} />
                  </a>
                </div>
                <small>
                  Please confirm the correct payment details with the ministry
                  before transferring funds.
                </small>
              </div>
            </div>
          </div>
        </section>

        {/* BANK DETAILS */}
        <section className="don-bank-section don-section-space">
          <div className="don-container">
            <div className="don-section-heading">
              <span className="don-eyebrow">DIRECT BANK TRANSFER</span>
              <h2>Bank Details for Direct Transaction</h2>
              <p>
                Please verify the beneficiary and account information before
                making a bank transfer.
              </p>
            </div>

            <div className="don-bank-grid">
              <BankDetailsCard
                title="SBI Account – Pranaya Ranjan Pani P"
                accountName="Pranaya Ranjan Pani P"
                accountNumber="33321029851"
                ifsc="SBIN0013074"
                swift="SBININBB473"
                branchCode="13074"
                micr="632002100"
                branch="Katpadi Branch, Vellore, Tamil Nadu State, India"
                mobile="+91 8754054789"
              />

              <BankDetailsCard
                title="SBI Account – Christadasi Pani"
                accountName="CHRISTADASI PANI"
                accountNumber="20270942294"
                ifsc="SBIN0013074"
                swift="SBININBB473"
                branchCode="13074"
                micr="632002100"
                branch="Katpadi Branch, Vellore, Tamil Nadu State, India"
                mobile="+91 9677486631"
              />
            </div>

            <div className="don-bank-note">
              <ShieldCheck size={22} />
              <p>
                Before transferring money, independently confirm the account
                holder's name, account number, IFSC, and other required banking
                details with the ministry. Do not rely on an old or forwarded
                payment message.
              </p>
            </div>
          </div>
        </section>

        {/* WESTERN UNION */}
        <section className="don-western-section don-section-space">
          <div className="don-container">
            <div className="don-section-heading">
              <span className="don-eyebrow">INTERNATIONAL TRANSFER</span>
              <h2>Western Union Money Transfer Details</h2>
              <p>
                The following recipient details were provided for international
                money transfer enquiries.
              </p>
            </div>

            <div className="don-western-grid">
              <WesternUnionCard
                title="Western Union / MoneyGram Details"
                name="Pranaya Ranjan Pani"
                address={
                  <>
                    No. 18, 3rd Main Road, Bharathinagar,
                    <br />
                    3rd Cross, Dharapadavedu, Katpadi,
                    <br />
                    Vellore – 632007, Tamil Nadu State, India.
                  </>
                }
                mobile="+91 8754054789"
              />

              <WesternUnionCard
                title="Western Union / MoneyGram Details"
                name="CHRISTADASI PANI (W/O – Pranaya Ranjan Pani)"
                address={
                  <>
                    No. 18, 3rd Main Road, Bharathinagar,
                    <br />
                    3rd Cross, Dharapadavedu, Katpadi,
                    <br />
                    Vellore – 632007, Tamil Nadu State, India.
                  </>
                }
                mobile="+91 9677486631"
              />
            </div>
          </div>
        </section>

        {/* FINAL INVITATION */}
        <section className="don-invitation-section">
          <div className="don-container don-invitation-inner">
            <div className="don-invitation-icon">
              <HeartHandshake size={45} />
            </div>
            <span className="don-eyebrow">PARTNER WITH US</span>
            <h2>Give Willingly. Serve Faithfully. Share God's Love.</h2>
            <p>
              We sincerely thank every individual, family, church, and
              well-wisher who remembers GOD'S FAMILY INDIA in prayer and
              supports its ministry activities. May every act of willing
              generosity help bring encouragement, compassion, and hope to those
              in need.
            </p>
            <div className="don-invitation-motto">
              <span>GOD’S FAMILY MINISTRY</span>
              <strong>Serving God by Serving His People</strong>
              <p>
                WE LOVE, WE CARE, WE SHARE AND WE PRAY FOR THE FAMILIES OF THE
                WORLD.
              </p>
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section className="don-contact-section don-section-space">
          <div className="don-container">
            <div className="don-section-heading">
              <span className="don-eyebrow">GET IN TOUCH</span>
              <h2>Contact GOD'S FAMILY INDIA</h2>
              <p>
                For donation enquiries and ministry partnership information.
              </p>
            </div>

            <div className="don-contact-details">
              <div className="don-contact-ministry">
                <div className="don-contact-ministry-icon">
                  <ChurchIcon size={32} />
                </div>
                <span>MINISTRY LEADERSHIP</span>
                <h3>GOD’S FAMILY INDIA</h3>
                <p>Founder Cum President</p>
                <strong>Pastor P. R. Pani</strong>
              </div>

              <div className="don-contact-information">
                <div className="don-contact-detail-heading">
                  <Phone size={19} />
                  <h3>WhatsApp / Mobile Numbers</h3>
                </div>

                <div className="don-contact-phone-grid">
                  {donationNumbers.map((item) => (
                    <a
                      href={`https://wa.me/${item.number}`}
                      key={item.number}
                      target="_blank"
                      rel="noreferrer"
                    >
                      <Smartphone size={16} />
                      {item.display}
                      <ArrowUpRight size={14} />
                    </a>
                  ))}
                </div>

                <div className="don-contact-detail-heading don-email-heading">
                  <Mail size={19} />
                  <h3>Email Address</h3>
                </div>

                <a
                  href="mailto:godsfamily2000@gmail.com"
                  className="don-email-link"
                >
                  godsfamily2000@gmail.com
                </a>
                <a
                  href="mailto:godsfamily2001@gmail.com"
                  className="don-email-link"
                >
                  godsfamily2001@gmail.com
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* CLOSING */}
        <section className="don-final-section">
          <div className="don-final-inner">
            <div className="don-final-symbol">
              <Heart size={30} />
            </div>
            <span>GOD’S FAMILY – THE UNIVERSAL FAMILY</span>
            <h2>WE LOVE. WE CARE. WE SHARE.</h2>
            <div className="don-final-divider" />
            <p>AND WE PRAY FOR THE FAMILIES OF THE WORLD.</p>
            <strong>Serving God by Serving His People</strong>
          </div>
        </section>
      </main>
    </>
  );
}

function MessageCircleFallback() {
  return <HeartHandshake size={15} />;
}
