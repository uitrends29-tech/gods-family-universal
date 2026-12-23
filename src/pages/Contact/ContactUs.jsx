
import {
  Mail,
  Phone,
  MapPin,
  HeartHandshake,
  Landmark,
  Globe,
  Smartphone,
  Heart,
  HandHeart,
  ShieldCheck,
  BookOpen,
  MessageCircle,
  Church,
} from "lucide-react";

import "../../styles/pages/Contact.css";
import ContactForm from "../../components/forms/ContactForm";
import SEO from "../../components/common/SEO";
// import SEO from "../../components/common/SEO";

function BankAccountCard({ name, account, mobile, number }) {
  return (
    <div className="donation-account-card">
      <div className="account-card-top">
        <div className="account-icon">
          <Landmark size={23} />
        </div>
        <span className="account-type">BANK ACCOUNT {number}</span>
      </div>

      <h3>{name}</h3>

      <div className="account-number-box">
        <span>ACCOUNT NUMBER</span>
        <strong>{account}</strong>
      </div>

      <div className="account-info-grid">
        <div>
          <span>IFSC CODE</span>
          <strong>SBIN0013074</strong>
        </div>
        <div>
          <span>SWIFT CODE</span>
          <strong>SBININBB473</strong>
        </div>
        <div>
          <span>BRANCH CODE</span>
          <strong>13074</strong>
        </div>
        <div>
          <span>MICR</span>
          <strong>632002100</strong>
        </div>
      </div>

      <div className="account-branch">
        <MapPin size={17} />
        <span>Katpadi Branch, Vellore, Tamil Nadu, India</span>
      </div>

      <a href={`tel:${mobile}`} className="account-contact">
        <Phone size={16} /> {mobile}
      </a>
    </div>
  );
}

function TransferCard({ name, mobile, spouse = false }) {
  return (
    <div className="transfer-detail-card">
      <div className="transfer-icon">
        <Globe size={24} />
      </div>

      <span className="donation-card-label">TRANSFER RECIPIENT</span>
      <h3>{name}</h3>

      {spouse && (
        <p className="transfer-relation">
          W/O - Pranaya Ranjan Pani
        </p>
      )}

      <div className="transfer-address">
        <MapPin size={18} />
        <p>
          No. 18, 3rd Main Road, Bharathinagar, 3rd Cross,
          Dharapadavedu, Katpadi, Vellore - 632007,
          Tamil Nadu State, India.
        </p>
      </div>

      <a href={`tel:${mobile}`} className="account-contact">
        <Phone size={16} /> {mobile}
      </a>
    </div>
  );
}

const prayerNeeds = [
  "Divine healing and good health.",
  "Deliverance from spiritual bondages, fear, evil influences and harmful habits.",
  "Freedom from the power of darkness through Jesus Christ.",
  "Baby Blessing – the precious gift of a child.",
  "Children's wisdom, health, protection and bright future.",
  "Family peace, love, unity and restoration.",
  "Job, business, financial and other family needs.",
];

const hopeVerses = [
  {
    reference: "Matthew 11:28 (KJV)",
    text: "Come unto me, all ye that labour and are heavy laden, and I will give you rest.",
  },
  {
    reference: "Psalm 34:17 (KJV)",
    text: "The righteous cry, and the LORD heareth, and delivereth them out of all their troubles.",
  },
  {
    reference: "James 5:16 (KJV)",
    text: "Confess your faults one to another, and pray one for another, that ye may be healed. The effectual fervent prayer of a righteous man availeth much.",
  },
  {
    reference: "1 Peter 5:7 (KJV)",
    text: "Casting all your care upon him; for he careth for you.",
  },
  {
    reference: "Philippians 4:13 (KJV)",
    text: "I can do all things through Christ which strengtheneth me.",
  },
];

function ContactUs() {
  return (
    <main className="contact-page">

      <SEO
        title="Contact Us | GOD'S FAMILY INDIA"
        description="Contact GOD'S FAMILY INDIA for prayer support, spiritual guidance, counselling, fellowship and ministry enquiries."
        path="/about-us/contact-us"
         image="/logo.jpg"
      />

      {/* HERO SECTION */}

      <section className="contact-hero">
        <div className="container">
          <span className="contact-eyebrow">
            GOD’S FAMILY INDIA
          </span>

          <h1>CONTACT US</h1>

          <h2>
            We Are Here to Pray With You – You Are Not Alone!
          </h2>

          <blockquote>
            “Call unto me, and I will answer thee, and shew thee
            great and mighty things, which thou knowest not.”
            <strong> — Jeremiah 33:3 (KJV)</strong>
          </blockquote>
        </div>
      </section>

      {/* CONTACT INTRODUCTION */}

      <section className="section contact-intro-section">
        <div className="container">

          <div className="contact-intro-content">
            <p>
              Are you suffering from sickness, pain, family problems,
              childlessness, fear, spiritual struggles or difficult
              circumstances? Are you longing for healing, deliverance,
              a Baby Blessing, Children Blessing or peace and unity
              in your family?
            </p>

            <p>
              Whatever your situation may be, do not lose hope.
              GOD’S FAMILY MINISTRY warmly welcomes you. We are here
              to listen, encourage you and pray with you through
              personal prayer, telephone prayer, online prayer and
              fasting prayer programmes.
            </p>

            <p>
              We receive prayer requests every day through phone
              calls, WhatsApp, email, Facebook, Instagram and our
              website. We also arrange hospital and home visits for
              sick and bedridden people, subject to availability.
            </p>
          </div>

        </div>
      </section>

      {/* WE PRAY FOR */}

      <section className="section contact-prayer-needs-section">
        <div className="container">

          <div className="contact-section-heading">
            <span className="contact-eyebrow">
              YOU ARE NOT ALONE
            </span>

            <h2>WE PRAY FOR</h2>

            <p>
              Whatever your need or situation, we are ready to
              stand with you in prayer and faith.
            </p>
          </div>

          <div className="contact-prayer-needs-grid">
            {prayerNeeds.map((need, index) => (
              <div className="contact-prayer-need-card" key={index}>
                <div className="contact-prayer-need-icon">
                  <Heart size={21} />
                </div>

                <p>{need}</p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* GOD'S WORD OUR HOPE */}

      <section className="section contact-scripture-section">
        <div className="container">

          <div className="contact-section-heading">
            <span className="contact-eyebrow">
              FAITH AND ENCOURAGEMENT
            </span>

            <h2>GOD’S WORD – OUR HOPE</h2>
          </div>

          <div className="contact-scripture-grid">
            {hopeVerses.map((verse, index) => (
              <div
                className="contact-scripture-card"
                key={index}
              >
                <BookOpen size={25} />

                <h3>{verse.reference}</h3>

                <p>“{verse.text}”</p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* CONTACT DETAILS AND FORM */}

      <section className="section contact-form-section">
        <div className="container contact-grid">

          <div className="contact-info">
            <span className="contact-eyebrow">
              PRAYER SUPPORT
            </span>

            <h2>CONTACT GOD’S FAMILY – PRAYER SUPPORT</h2>

            <p>
              Dear friend, do not suffer in silence. Share your
              prayer request with us. Let us pray together, trust
              in God's grace and seek His guidance for your life
              and family.
            </p>

            <div className="contact-info-item">
              <Phone />

              <div>
                <h3>WhatsApp / Phone</h3>

                <p>+91 8754054789</p>
                <p>+91 9677486631</p>
                <p>+91 8124013328</p>
                <p>+91 8754685724</p>
              </div>
            </div>

            <div className="contact-info-item">
              <Mail />

              <div>
                <h3>Email</h3>

                <p>godsfamily2000@gmail.com</p>
                <p>godsfamily2001@gmail.com</p>
              </div>
            </div>

            <div className="contact-info-item">
              <Globe />

              <div>
                <h3>Website and Social Media</h3>

                <p>
                  You may also contact us through our website,
                  Facebook and Instagram.
                </p>
              </div>
            </div>

            <div className="contact-info-item">
              <MapPin />

              <div>
                <h3>Postal and Courier Address</h3>

                <p>
                  GOD’S FAMILY INDIA,
                  At – Indira Super Speciality Hospital,
                  Near Silk Mill Bus Stop, Gandhinagar,
                  Katpadi Road, Vellore,
                  Tamil Nadu State – 632006.
                </p>
              </div>
            </div>

            <div className="contact-info-item">
              <Church />

              <div>
                <h3>GOD’S FAMILY MINISTRY</h3>

                <p>Serving God by Serving His People</p>

                <p>
                  We Love, We Care, We Share and We Pray
                  for the Families of the World.
                </p>
              </div>
            </div>

          </div>

          <ContactForm />

        </div>
      </section>

      {/* MEDICAL CARE NOTICE */}

      <section className="section contact-medical-notice-section">
        <div className="container">

          <div className="contact-medical-notice">
            <ShieldCheck size={27} />

            <div>
              <h3>Important Health Advisory</h3>

              <p>
                Prayer support is not a substitute for medical
                treatment or emergency care. Please continue
                appropriate medical care and seek urgent
                professional help when needed.
              </p>

              <p>
                As Jesus Christ said in Matthew 9:12 (KJV):
                “But when Jesus heard that, he said unto them,
                They that be whole need not a physician,
                but they that are sick.”
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* DONATION SECTION - EXISTING PAYMENT DETAILS RETAINED */}

      <section className="section contact-donation-section">
        <div className="container">

          <div className="contact-section-heading">
            <span className="contact-eyebrow">BE A BLESSING</span>

            <h2>Support God's Family Ministry</h2>

            <p>
              We humbly request your generous prayers and financial
              support for GOD'S FAMILY MINISTRY. Your cheerful
              donations help us spread the Gospel of Jesus Christ,
              support poor and needy families, care for vulnerable
              people, and extend God's love and compassion to the
              suffering.
            </p>
          </div>

          <div className="upi-donation-card">

            <div className="upi-card-icon">
              <Smartphone size={30} />
            </div>

            <div className="upi-card-content">
              <span className="donation-card-label">
                QUICK DONATION
              </span>

              <h3>Donate Through UPI</h3>

              <p>GPay / PhonePe / Paytm</p>

              <div className="upi-number-list">
                <a href="tel:+918754054789">
                  <Phone size={17} />
                  +91 87540 54789
                </a>

                <a href="tel:+919677486631">
                  <Phone size={17} />
                  +91 96774 86631
                </a>
              </div>
            </div>

          </div>

          <div className="donation-section-title">
            <span className="contact-eyebrow">
              BANKING DETAILS
            </span>

            <h2>Direct Bank Transfer</h2>

            <p>
              Select the recipient's account for bank transfers.
            </p>
          </div>

          <div className="donation-account-grid">

            <BankAccountCard
              number="01"
              name="Pranaya Ranjan Pani P"
              account="33321029851"
              mobile="+918754054789"
            />

            <BankAccountCard
              number="02"
              name="Christadasi Pani"
              account="20270942294"
              mobile="+919677486631"
            />

          </div>

          <div className="donation-section-title international-title">
            <span className="contact-eyebrow">
              INTERNATIONAL DONATIONS
            </span>

            <h2>Western Union & MoneyGram</h2>

            <p>
              Recipient details for international money transfers.
            </p>
          </div>

          <div className="donation-transfer-grid">

            <TransferCard
              name="Pranaya Ranjan Pani"
              mobile="+918754054789"
            />

            <TransferCard
              name="Christadasi Pani"
              mobile="+919677486631"
              spouse
            />

          </div>

          <div className="donation-thankyou">
            <HeartHandshake size={34} />

            <h3>
              Thank You for Your Love, Prayers and Generous Support!
            </h3>

            <p>
              May the Almighty GOD be with you always and bless
              you more. Amen.
            </p>
          </div>

        </div>
      </section>

    </main>
  );
}

export default ContactUs;
