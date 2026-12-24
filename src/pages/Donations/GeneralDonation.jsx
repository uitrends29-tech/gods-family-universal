// src/pages/Donations/GeneralDonation.jsx

import {
  Heart,
  HandHeart,
  Gift,
  BookOpen,
  Church,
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
  Cross,
  MessageCircle,
  Baby,
  HeartPulse,
  GraduationCap,
  Building2,
  ClipboardCheck,
  BookHeart,
} from "lucide-react";

import "../../styles/pages/donations/general-donation-page.css";
import VideoContainer from "../../components/common/VideoContainer";
import requestedVideos from "../../data/youtubeVideos/requestedVideos";

const contacts = [
  { display: "+91 8754054789", number: "918754054789" },
  { display: "+91 9677486631", number: "919677486631" },
  { display: "+91 8124013328", number: "918124013328" },
  { display: "+91 8754685724", number: "918754685724" },
];

const ministries = [
  {
    number: "01",
    icon: HeartHandshake,
    title: "Prayer and Counselling Ministry",
    description:
      "Supporting prayer meetings, fasting prayer programmes, spiritual counselling and encouragement for individuals and families facing difficult circumstances.",
  },
  {
    number: "02",
    icon: Globe2,
    title: "Evangelism Ministry",
    description:
      "Sharing the Gospel of Jesus Christ through village outreach, personal evangelism, Gospel literature and suitable media platforms.",
  },
  {
    number: "03",
    icon: Users,
    title: "Follow-Up Ministry",
    description:
      "Encouraging new believers and supporting individuals and families through prayer, Bible study, fellowship and spiritual guidance.",
  },
  {
    number: "04",
    icon: Cross,
    title: "Soul Winning Ministry",
    description:
      "Encouraging people to know Jesus Christ, understand the message of salvation and grow in Christian faith.",
  },
  {
    number: "05",
    icon: BookOpen,
    title: "Discipleship Ministry",
    description:
      "Supporting Bible teaching, spiritual development and the growth of believers in Christian character and service.",
  },
  {
    number: "06",
    icon: Church,
    title: "Church Planting and Building Churches",
    description:
      "Encouraging the establishment, development, renovation and improvement of suitable places of worship, subject to available resources and necessary permissions.",
  },
  {
    number: "07",
    icon: Baby,
    title: "Sunday School and Children's Ministry",
    description:
      "Encouraging children to learn the Holy Bible, develop Christian values and grow in the knowledge of Jesus Christ.",
  },
  {
    number: "08",
    icon: HandHeart,
    title: "Love and Compassion Ministry",
    description:
      "Reaching out to poor, needy, blind, physically disabled, sick, widowed, orphaned and disadvantaged individuals and families through appropriate compassionate assistance.",
  },
  {
    number: "09",
    icon: Users,
    title: "Meetings and Programmes",
    description:
      "Supporting prayer gatherings, Bible studies, worship meetings, family fellowships and special spiritual programmes.",
  },
];

const donorVerses = [
  {
    reference: "2 Corinthians 9:7",
    text: "Every man according as he purposeth in his heart, so let him give; not grudgingly, or of necessity: for God loveth a cheerful giver.",
  },
  {
    reference: "2 Corinthians 9:6",
    text: "But this I say, He which soweth sparingly shall reap also sparingly; and he which soweth bountifully shall reap also bountifully.",
  },
  {
    reference: "Proverbs 11:25",
    text: "The liberal soul shall be made fat: and he that watereth shall be watered also himself.",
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
    reference: "Proverbs 19:17",
    text: "He that hath pity upon the poor lendeth unto the LORD; and that which he hath given will he pay him again.",
  },
  {
    reference: "1 Chronicles 29:14",
    text: "But who am I, and what is my people, that we should be able to offer so willingly after this sort? for all things come of thee, and of thine own have we given thee.",
  },
  {
    reference: "Philippians 4:19",
    text: "But my God shall supply all your need according to his riches in glory by Christ Jesus.",
  },
];

const donorInstructions = [
  "Please contact the ministry before sending a cheque, demand draft or money order.",
  "Confirm the correct payee name and postal address before making the payment.",
  "Mention your full name and contact details wherever appropriate.",
  "Clearly indicate the purpose of your contribution, if you wish to support a particular ministry activity.",
  "Keep the transaction receipt or postal acknowledgement for your records.",
  "Inform the ministry after sending your contribution so that it can be checked and acknowledged.",
  "Kindly do not share sensitive banking information, PINs, passwords or OTPs with anyone.",
];

function HelpContactPanel({ title, subtitle }) {
  return (
    <div className="gd-help-panel">
      <div className="gd-help-icon">
        <MessageCircle size={25} />
      </div>

      <div className="gd-help-content">
        <span className="gd-help-label">24×7 ONLINE HELP</span>
        <h3>{title}</h3>
        {subtitle && <p>{subtitle}</p>}

        <div className="gd-help-number-grid">
          {contacts.map((contact) => (
            <a
              key={contact.number}
              href={`https://wa.me/${contact.number}`}
              target="_blank"
              rel="noreferrer"
            >
              <Smartphone size={15} />
              {contact.display}
              <ArrowUpRight size={14} />
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}

function GeneralBankCard({ title, accountName, accountNumber, mobile }) {
  return (
    <article className="gd-bank-card">
      <div className="gd-bank-card-header">
        <div className="gd-bank-icon">
          <Landmark size={25} />
        </div>
        <div>
          <span>STATE BANK OF INDIA</span>
          <h3>{title}</h3>
        </div>
      </div>

      <div className="gd-bank-card-body">
        <div className="gd-bank-row gd-bank-beneficiary">
          <span>Account Holder Name</span>
          <strong>{accountName}</strong>
        </div>

        <div className="gd-bank-row gd-bank-account-number">
          <span>SBI Account Number</span>
          <strong>{accountNumber}</strong>
        </div>

        <div className="gd-bank-row">
          <span>IFSC Code</span>
          <strong>SBIN0013074</strong>
        </div>

        <div className="gd-bank-row">
          <span>SWIFT Code</span>
          <strong>SBININBB473</strong>
        </div>

        <div className="gd-bank-row">
          <span>Branch Code</span>
          <strong>13074</strong>
        </div>

        <div className="gd-bank-row">
          <span>MICR</span>
          <strong>632002100</strong>
        </div>

        <div className="gd-bank-row gd-bank-row-full">
          <span>Branch Name</span>
          <strong>Katpadi Branch, Vellore, Tamil Nadu State, India</strong>
        </div>

        <div className="gd-bank-row gd-bank-row-full">
          <span>Mobile Number</span>
          <a href={`https://wa.me/${mobile.replace(/\D/g, "")}`}>{mobile}</a>
        </div>
      </div>
    </article>
  );
}

function InternationalTransferCard({ name, relationship, mobile }) {
  return (
    <article className="gd-international-card">
      <div className="gd-international-heading">
        <div className="gd-international-icon">
          <Globe2 size={24} />
        </div>
        <div>
          <span>INTERNATIONAL MONEY TRANSFER</span>
          <h3>Western Union / MoneyGram Details</h3>
        </div>
      </div>

      <div className="gd-international-body">
        <span className="gd-recipient-label">RECIPIENT NAME</span>
        <h4>{name}</h4>
        {relationship && <p className="gd-relationship">{relationship}</p>}

        <div className="gd-postal-address">
          <MapPin size={19} />
          <p>
            No. 18, 3rd Main Road, Bharathinagar,
            <br />
            3rd Cross, Dharapadavedu, Katpadi,
            <br />
            Vellore – 632007, Tamil Nadu State,
            <br />
            India.
          </p>
        </div>

        <a
          className="gd-international-mobile"
          href={`https://wa.me/${mobile.replace(/\D/g, "")}`}
        >
          <Phone size={16} />
          {mobile}
        </a>
      </div>
    </article>
  );
}

function DonorContactList() {
  return (
    <div className="gd-donor-contact-list">
      {contacts.map((contact) => (
        <a
          key={contact.number}
          href={`https://wa.me/${contact.number}`}
          target="_blank"
          rel="noreferrer"
        >
          <Smartphone size={16} />
          {contact.display}
          <ArrowUpRight size={14} />
        </a>
      ))}
    </div>
  );
}

export default function GeneralDonation() {
  return (
    <main className="gd-page">
      {/* HERO */}
      <section className="gd-hero">
        <div className="gd-hero-decoration" aria-hidden="true">
          <span className="gd-hero-circle gd-hero-circle-one" />
          <span className="gd-hero-circle gd-hero-circle-two" />
          <span className="gd-hero-star gd-hero-star-one">✦</span>
          <span className="gd-hero-star gd-hero-star-two">✧</span>
          <span className="gd-hero-star gd-hero-star-three">✦</span>
        </div>

        <div className="gd-container gd-hero-layout">
          <div className="gd-hero-content">
            <span className="gd-hero-kicker">
              <Heart size={15} />
              GENERAL DONATIONS
            </span>

            <p className="gd-hero-overline">
              GOD’S FAMILY – THE UNIVERSAL FAMILY
            </p>

            <h1>
              YOUR GENEROSITY
              <span> MAKES A DIFFERENCE</span>
            </h1>

            <div className="gd-hero-divider">
              <span />
              <Heart size={17} />
              <span />
            </div>

            <h2>Your Generosity Can Help Us Serve God by Serving His People</h2>

            <p className="gd-hero-verse">
              “God loveth a cheerful giver.”
              <strong>2 Corinthians 9:7 (KJV)</strong>
            </p>

            <p className="gd-hero-description">
              Together, let us share God's love, extend compassion to the needy
              and bring hope to families around the world.
            </p>

            <a href="#gd-why-support" className="gd-hero-button">
              Discover How Your Support Helps
              <ArrowUpRight size={17} />
            </a>
          </div>

          <div className="gd-hero-visual">
            <div className="gd-hero-visual-ring gd-ring-one" />
            <div className="gd-hero-visual-ring gd-ring-two" />

            <div className="gd-hero-emblem">
              <div className="gd-emblem-inner">
                <HandHeart size={76} strokeWidth={1.2} />
                <span>GIVE WITH</span>
                <strong>A JOYFUL HEART</strong>
                <small>2 CORINTHIANS 9:7</small>
              </div>
            </div>

            <div className="gd-hero-floating gd-floating-one">
              <HeartHandshake size={18} />
              <span>Love and Compassion</span>
            </div>

            <div className="gd-hero-floating gd-floating-two">
              <Gift size={18} />
              <span>Voluntary Giving</span>
            </div>
          </div>
        </div>

        <div className="gd-hero-bottom">
          <span>GIVING</span>
          <span />
          <span>PARTNERSHIP</span>
          <span />
          <span>CHRISTIAN SERVICE</span>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="gd-introduction gd-section-space">
        <div className="gd-container gd-intro-layout">
          <div className="gd-intro-aside">
            <div className="gd-intro-aside-symbol">
              <Gift size={44} />
            </div>
            <span>GIVING WITH LOVE</span>
            <h3>Every willing contribution can help extend hope.</h3>
            <div className="gd-intro-aside-line" />
            <p>GOD’S FAMILY – Serving God by Serving His People</p>
          </div>

          <div className="gd-intro-content">
            <span className="gd-eyebrow">WELCOME TO GENERAL DONATIONS</span>
            <h2>
              Be a Part of <span>God’s Work</span>
            </h2>

            <p>
              GOD’S FAMILY is a Christian ministry committed to serving God by
              serving His people through prayer, evangelism, spiritual guidance,
              discipleship, church development and love and compassion
              activities.
            </p>

            <p>
              Our heartfelt desire is to reach people and families who are
              suffering, struggling and in need of spiritual encouragement and
              practical assistance. We seek to share the Gospel of Jesus Christ,
              pray for those in distress, encourage families and extend
              compassionate support to vulnerable people wherever possible.
            </p>

            <p>
              To continue and develop these ministry activities, we welcome the
              voluntary support of individuals, families, churches, Christian
              organisations, prayer partners and well-wishers who share our
              vision and mission.
            </p>

            <p>
              Your generous contribution, whether small or large, can help us
              continue our work and reach more people with the love, hope and
              message of Jesus Christ.
            </p>

            <div className="gd-intro-highlight">
              <Heart size={21} />
              <p>
                We sincerely believe that giving should come from a willing and
                joyful heart. Therefore, we invite you to support GOD’S FAMILY
                through voluntary donations according to your ability and
                willingness.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* WHY SUPPORT */}
      <section className="gd-why-section gd-section-space" id="gd-why-support">
        <div className="gd-container">
          <div className="gd-section-heading">
            <span className="gd-eyebrow">YOUR SUPPORT HAS PURPOSE</span>
            <h2>Why Support GOD’S FAMILY?</h2>
            <p>
              Your generous support can help us carry forward various ministry
              activities, including:
            </p>
          </div>

          <div className="gd-ministry-grid">
            {ministries.map((ministry) => {
              const Icon = ministry.icon;

              return (
                <article className="gd-ministry-card" key={ministry.number}>
                  <div className="gd-ministry-card-top">
                    <span>{ministry.number}</span>
                    <div className="gd-ministry-icon">
                      <Icon size={27} />
                    </div>
                  </div>

                  <h3>{ministry.title}</h3>
                  <div className="gd-ministry-card-line" />
                  <p>{ministry.description}</p>
                </article>
              );
            })}
          </div>

          <div className="gd-why-closing">
            <HandHeart size={27} />
            <p>
              Your contribution may help support one or more of these activities
              according to the needs of the ministry, available resources and
              applicable requirements.
            </p>
          </div>
        </div>
      </section>

      {/* 24X7 HELP CONTACT */}
      <section className="gd-help-section">
        <div className="gd-container">
          <div className="gd-section-heading gd-heading-light">
            <span className="gd-eyebrow">WE ARE HERE TO HELP</span>
            <h2>24×7 Hours Online Help Contact Details</h2>
            <p>
              For general donation enquiries and payment instructions, contact
              GOD’S FAMILY through WhatsApp.
            </p>
          </div>

          <div className="gd-help-grid">
            <HelpContactPanel
              title="24×7 HOURS ONLINE HELP CONTACT NUMBER"
              subtitle="WhatsApp contact numbers for donation enquiries."
            />
            <HelpContactPanel
              title="24×7 HOURS ONLINE HELP PHONE NUMBER"
              subtitle="You may reach our ministry using any of these WhatsApp numbers."
            />
          </div>
        </div>
      </section>

      {/* HOW TO SEND DONATION */}
      <section className="gd-method-section gd-section-space">
        <div className="gd-container">
          <div className="gd-section-heading">
            <span className="gd-eyebrow">GENERAL DONATION PROCESS</span>
            <h2>How to Send Your General Donation</h2>
            <p>
              Those who wish to support GOD’S FAMILY through traditional banking
              methods may send their voluntary contributions by:
            </p>
          </div>

          <div className="gd-method-grid">
            <article className="gd-method-card">
              <span className="gd-method-number">01</span>
              <div className="gd-method-icon">
                <CreditCard size={30} />
              </div>
              <h3>Cheque</h3>
              <p>Send a cheque after confirming the correct payee details.</p>
            </article>

            <article className="gd-method-card">
              <span className="gd-method-number">02</span>
              <div className="gd-method-icon">
                <Landmark size={30} />
              </div>
              <h3>Demand Draft (DD)</h3>
              <p>
                Confirm the officially authorised payee name before issuing a
                DD.
              </p>
            </article>

            <article className="gd-method-card">
              <span className="gd-method-number">03</span>
              <div className="gd-method-icon">
                <Send size={30} />
              </div>
              <h3>Money Order</h3>
              <p>
                Contact the ministry for the correct postal address and
                instructions.
              </p>
            </article>
          </div>

          <div className="gd-method-warning">
            <ShieldCheck size={25} />
            <p>
              Before sending your donation, kindly contact GOD’S FAMILY to
              obtain the correct payee details, postal address and any necessary
              instructions. Please ensure that cheques or demand drafts are
              issued in the officially confirmed name of the ministry or its
              authorised receiving entity. Do not send cash or financial
              instruments to an unverified person or address.
            </p>
          </div>
        </div>
      </section>

      {/* DONOR INSTRUCTIONS */}
      <section className="gd-instructions-section gd-section-space">
        <div className="gd-container gd-instructions-layout">
          <div className="gd-instructions-heading">
            <span className="gd-eyebrow">PLEASE READ CAREFULLY</span>
            <h2>Important Instructions for Donors</h2>
            <p>
              To ensure that every contribution can be properly identified and
              acknowledged, kindly follow these instructions.
            </p>

            <div className="gd-instructions-art">
              <div className="gd-instructions-art-circle">
                <ClipboardCheck size={62} />
              </div>
              <span>RESPONSIBILITY</span>
              <strong>HONESTY · TRANSPARENCY · CARE</strong>
            </div>
          </div>

          <div className="gd-instructions-list">
            {donorInstructions.map((instruction, index) => (
              <div className="gd-instruction-item" key={instruction}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <CheckCircle2 size={19} />
                <p>{instruction}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="gd-container">
          <div className="gd-transparency-note">
            <ShieldCheck size={23} />
            <p>
              We value every donor and are committed to treating all
              contributions with responsibility, honesty and transparency.
            </p>
          </div>
        </div>
      </section>

      {/* SECOND CONTACT BLOCK */}
      <section className="gd-help-section gd-help-section-alt">
        <div className="gd-container">
          <div className="gd-section-heading gd-heading-light">
            <span className="gd-eyebrow">CONTACT OUR MINISTRY</span>
            <h2>24×7 Online Help and WhatsApp Support</h2>
            <p>
              Please contact us for donation details, payee confirmation and
              postal instructions.
            </p>
          </div>

          <div className="gd-help-grid">
            <HelpContactPanel
              title="24×7 HOURS ONLINE HELP WHATSAPP NUMBER"
              subtitle="WhatsApp support for general donation enquiries."
            />
            <HelpContactPanel
              title="24×7 HOURS ONLINE HELP MOBILE NUMBER"
              subtitle="Connect with GOD’S FAMILY through these contact numbers."
            />
          </div>
        </div>
      </section>

      {/* BIBLE VERSES */}
      <section className="gd-scriptures-section gd-section-space">
        <div className="gd-container">
          <div className="gd-section-heading">
            <span className="gd-eyebrow">HOLY BIBLE VERSES</span>
            <h2>Giving With a Cheerful Heart</h2>
            <p>Encouragement from the Holy Bible – King James Version (KJV).</p>
          </div>

          <div className="gd-scripture-grid">
            {donorVerses.map((verse, index) => (
              <article
                className={`gd-scripture-card ${
                  index === 0 ? "gd-scripture-featured" : ""
                }`}
                key={verse.reference}
              >
                <div className="gd-scripture-top">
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

      {/* DONOR PRAYER */}
      <section className="gd-prayer-section">
        <div className="gd-prayer-pattern" aria-hidden="true">
          <span>✦</span>
          <span>✧</span>
          <span>✦</span>
        </div>

        <div className="gd-container gd-prayer-inner">
          <div className="gd-prayer-icon">
            <BookHeart size={38} />
          </div>

          <span className="gd-eyebrow">A PRAYER OF GRATITUDE</span>
          <h2>Our Prayer for Our Donors and Supporters</h2>

          <div className="gd-prayer-text">
            <p className="gd-prayer-greeting">Heavenly Father,</p>

            <p>
              We thank You for every person who remembers GOD’S FAMILY MINISTRY
              in their prayers and extends support towards its activities.
            </p>

            <p>
              Lord, bless every donor, prayer partner, volunteer and
              well-wisher. You know their families, their responsibilities,
              their needs and the circumstances of their lives.
            </p>

            <p>
              Give them wisdom, strength, peace and encouragement. Guide them in
              every decision and help them remain faithful in love, kindness and
              generosity.
            </p>

            <p>
              Bless the resources entrusted to this ministry and help us use
              them wisely, honestly and responsibly for the purposes of Your
              Kingdom and the service of humanity.
            </p>

            <p>
              May every ministry activity bring comfort to the suffering, hope
              to the discouraged, encouragement to families and glory to Your
              holy name.
            </p>

            <p>
              Teach us to serve with humility, give with joy and love without
              expecting anything in return.
            </p>

            <p className="gd-prayer-ending">
              In the precious name of our Lord and Saviour Jesus Christ, we
              pray. Amen.
            </p>
          </div>
        </div>
      </section>

      {/* SUPPORT INVITATION */}
      <section className="gd-invitation-section gd-section-space">
        <div className="gd-container gd-invitation-layout">
          <div className="gd-invitation-art">
            <div className="gd-invitation-art-ring">
              <div className="gd-invitation-art-center">
                <HeartHandshake size={58} />
              </div>
            </div>
            <span className="gd-invitation-star gd-invitation-star-one">✦</span>
            <span className="gd-invitation-star gd-invitation-star-two">✧</span>
          </div>

          <div className="gd-invitation-content">
            <span className="gd-eyebrow">PARTNER WITH GOD’S FAMILY</span>
            <h2>Support GOD’S FAMILY – Your Generosity Makes a Difference</h2>

            <p className="gd-invitation-greeting">
              Dear Friends and Well-Wishers,
            </p>

            <p>
              We warmly invite you to become a part of the GOD’S FAMILY mission
              through your voluntary donations.
            </p>

            <p>
              Your support can help us continue our efforts in prayer,
              evangelism, discipleship, church development, children's ministry
              and compassionate service.
            </p>

            <p>
              Whether you contribute a small amount or a larger amount, your
              willingness to participate is sincerely appreciated.
            </p>

            <div className="gd-voluntary-note">
              <ShieldCheck size={23} />
              <p>
                Please remember: All donations are voluntary. No one is required
                to contribute, and no spiritual blessing or particular outcome
                is promised in exchange for a donation.
              </p>
            </div>

            <p>
              For donation-related enquiries, payee details and postal
              instructions, kindly contact us directly.
            </p>
          </div>
        </div>
      </section>

      {/* DONATION PAYMENT METHODS */}
      <section
        className="gd-payment-section gd-section-space"
        id="gd-payment-details"
      >
        <div className="gd-container">
          <div className="gd-section-heading">
            <span className="gd-eyebrow">DONATION PAYMENT INFORMATION</span>
            <h2>Ways to Send Your Donation</h2>
            <p>
              You can send your donation, free will offering, thanksgiving
              offering, tithe, etc., through the methods listed below.
            </p>
          </div>

          <div className="gd-payment-traditional">
            <div className="gd-payment-icon">
              <Wallet size={32} />
            </div>
            <div>
              <span>TRADITIONAL PAYMENT METHOD</span>
              <h3>Through DD / Cheque / Money Order</h3>
              <p>To the confirmed GOD’S FAMILY postal address.</p>
            </div>
          </div>

          <div className="gd-payment-or">
            <span />
            <strong>OR</strong>
            <span />
          </div>

          <div className="gd-payment-upi">
            <div className="gd-payment-icon">
              <Smartphone size={32} />
            </div>
            <div className="gd-payment-upi-content">
              <span>DIGITAL PAYMENT METHOD</span>
              <h3>Through GPay / PhonePe / Paytm / UPI</h3>
              <p>
                Mobile Numbers: <strong>8754054789 / 9677486631</strong>
              </p>
              <p className="gd-payment-reminder">
                Kindly confirm the official payment details before making a
                transfer.
              </p>
              <div className="gd-payment-contact-links">
                <a
                  href="https://wa.me/918754054789"
                  target="_blank"
                  rel="noreferrer"
                >
                  <MessageCircle size={16} />
                  WhatsApp 8754054789
                  <ArrowUpRight size={14} />
                </a>
                <a
                  href="https://wa.me/919677486631"
                  target="_blank"
                  rel="noreferrer"
                >
                  <MessageCircle size={16} />
                  WhatsApp 9677486631
                  <ArrowUpRight size={14} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BANK DETAILS */}
      <section className="gd-bank-section gd-section-space">
        <div className="gd-container">
          <div className="gd-section-heading">
            <span className="gd-eyebrow">DIRECT BANK TRANSACTION</span>
            <h2>Bank Details for Direct Transaction</h2>
            <p>
              Please verify the beneficiary details with GOD’S FAMILY before
              making a transfer.
            </p>
          </div>

          <div className="gd-bank-grid">
            <GeneralBankCard
              title="Pranaya Ranjan Pani P"
              accountName="Pranaya Ranjan Pani P"
              accountNumber="33321029851"
              mobile="+91 8754054789"
            />

            <GeneralBankCard
              title="Christadasi Pani"
              accountName="CHRISTADASI PANI"
              accountNumber="20270942294"
              mobile="+91 9677486631"
            />
          </div>

          <div className="gd-bank-important">
            <ShieldCheck size={23} />
            <p>
              Please independently confirm the account holder's name, account
              number, IFSC and other required banking information before
              transferring funds. Never share your PIN, password or OTP.
            </p>
          </div>
        </div>
      </section>

      {/* WESTERN UNION / MONEYGRAM */}
      <section className="gd-international-section gd-section-space">
        <div className="gd-container">
          <div className="gd-section-heading">
            <span className="gd-eyebrow">INTERNATIONAL MONEY TRANSFER</span>
            <h2>Western Union / MoneyGram Details</h2>
            <p>
              Please confirm the recipient details and current transfer
              requirements with the ministry and your money-transfer provider
              before sending funds.
            </p>
          </div>

          <div className="gd-international-grid">
            <InternationalTransferCard
              name="Pranaya Ranjan Pani"
              mobile="+91 8754054789"
            />

            <InternationalTransferCard
              name="CHRISTADASI PANI"
              relationship="W/O – Pranaya Ranjan Pani"
              mobile="+91 9677486631"
            />
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section className="gd-contact-section gd-section-space">
        <div className="gd-container">
          <div className="gd-section-heading">
            <span className="gd-eyebrow">WE WELCOME YOUR CONNECTION</span>
            <h2>Contact Us for Donation Details</h2>
            <p>
              For donation enquiries, payee details and postal instructions,
              kindly contact our ministry directly.
            </p>
          </div>

          <div className="gd-contact-card">
            <div className="gd-contact-ministry">
              <div className="gd-contact-ministry-icon">
                <Church size={34} />
              </div>
              <span>MINISTRY INFORMATION</span>
              <h3>GOD’S FAMILY MINISTRY</h3>
              <p>Founder Cum President</p>
              <strong>Pastor P. R. Pani</strong>
            </div>

            <div className="gd-contact-information">
              <div className="gd-contact-heading">
                <Phone size={19} />
                <h3>Mobile / WhatsApp</h3>
              </div>

              <DonorContactList />

              <div className="gd-contact-heading gd-contact-email-heading">
                <Mail size={19} />
                <h3>Email Address</h3>
              </div>

              <a href="mailto:godsfamily2000@gmail.com">
                godsfamily2000@gmail.com
              </a>
              <a href="mailto:godsfamily2001@gmail.com">
                godsfamily2001@gmail.com
              </a>
            </div>
          </div>
        </div>
      </section>
      <VideoContainer
        title="Ministry Videos"
        categories={[requestedVideos.generalDonations]}
        columns={3}
      />

      {/* CLOSING */}
      <section className="gd-closing-section">
        <div className="gd-closing-inner">
          <div className="gd-closing-heart">
            <Heart size={30} />
          </div>

          <span>GOD’S FAMILY – THE UNIVERSAL FAMILY</span>

          <h2>WE LOVE, WE CARE, WE SHARE</h2>
          <p className="gd-closing-motto">
            AND WE PRAY FOR THE FAMILIES OF THE WORLD.
          </p>

          <div className="gd-closing-divider" />

          <h3>GOD’S FAMILY – SERVING GOD BY SERVING HIS PEOPLE</h3>

          <p className="gd-closing-message">
            YOUR PRAYERS STRENGTHEN US. YOUR ENCOURAGEMENT INSPIRES US. YOUR
            GENEROSITY HELPS US SERVE.
          </p>

          <p className="gd-closing-blessing">
            Together, let us share God's love, extend compassion to the needy
            and bring hope to families around the world.
          </p>
        </div>
      </section>
    </main>
  );
}
