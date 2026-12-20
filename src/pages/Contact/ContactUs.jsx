
import {
  Mail,
  Phone,
  MapPin,
  HeartHandshake,
  Landmark,
  Globe,
  Smartphone,
} from "lucide-react";

import "../../styles/pages/Contact.css";
import ContactForm from "../../components/forms/ContactForm";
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

      {spouse && <p className="transfer-relation">W/O - Pranaya Ranjan Pani</p>}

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

export default function ContactUs() {
  return (
    <main className="contact-page">
      {/* <SEO
        title="Contact Us | GOD'S FAMILY INDIA"
        description="Contact GOD'S FAMILY INDIA for prayer support, spiritual guidance, counselling, fellowship and ministry enquiries."
        path="/about-us/contact-us"
      /> */}

      <section className="contact-hero">
        <div className="container">
          <span className="contact-eyebrow">GOD’S FAMILY INDIA</span>

          <h1>CONTACT GOD'S FAMILY MINISTRY</h1>

          <p>
            We warmly invite you to connect with GOD'S FAMILY MINISTRY for
            prayer, spiritual guidance, counselling, fellowship, ministry
            partnership and support. Whether you need prayer, desire to grow
            spiritually, wish to serve God, or want to partner with us in
            reaching the needy and spreading the Gospel, we are here to connect
            with you. Your prayers, fellowship and partnership are valuable to
            us. Stay connected and become a part of God's global family!
          </p>

          <h3>Serving God by Serving His People.</h3>
        </div>
      </section>

      <section className="section contact-form-section">
        <div className="container contact-grid">
          <div className="contact-info">
            <span className="contact-eyebrow">GET IN TOUCH</span>
            <h2>We Are Here to Connect With You</h2>

            <p>
              Right Now Kindly Fill This Online Contact Form and Submit; and
              Get Life Time Prayer Support.
            </p>

            <div className="contact-info-item">
              <Phone />
              <div>
                <h3>Phone / WhatsApp</h3>
                <p>+91 87540 54789</p>
                <p>+91 96774 86631</p>
              </div>
            </div>

            <div className="contact-info-item">
              <Mail />
              <div>
                <h3>Email</h3>
                <p>godsfamily2001@gmail.com</p>
              </div>
            </div>

            <div className="contact-info-item">
              <MapPin />
              <div>
                <h3>Ministry</h3>
                <p>ONLINE PRAYER TOWER INDIA - GOD’S FAMILY INDIA</p>
                <p>Pastor P. R. Pani</p>
                <p>Founder Cum President</p>
              </div>
            </div>
          </div>

          <ContactForm />
        </div>
      </section>

      <section className="section contact-donation-section">
        <div className="container">
          <div className="contact-section-heading">
            <span className="contact-eyebrow">BE A BLESSING</span>
            <h2>Support God's Family Ministry</h2>

            <p>
              We humbly request your generous prayers and financial support
              for GOD'S FAMILY MINISTRY. Your cheerful donations help us
              spread the Gospel of Jesus Christ, support poor and needy
              families, care for vulnerable people, and extend God's love
              and compassion to the suffering.
            </p>
          </div>

          <div className="upi-donation-card">
            <div className="upi-card-icon">
              <Smartphone size={30} />
            </div>

            <div className="upi-card-content">
              <span className="donation-card-label">QUICK DONATION</span>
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
            <span className="contact-eyebrow">BANKING DETAILS</span>
            <h2>Direct Bank Transfer</h2>
            <p>Select the recipient's account for bank transfers.</p>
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
            <span className="contact-eyebrow">INTERNATIONAL DONATIONS</span>
            <h2>Western Union & MoneyGram</h2>
            <p>Recipient details for international money transfers.</p>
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
            <h3>Thank You for Your Love, Prayers and Generous Support!</h3>
            <p>
              May the Almighty GOD be with you always and bless you more. Amen.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
