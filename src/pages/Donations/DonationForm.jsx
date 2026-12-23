import { useState } from "react";
import {
  HeartHandshake,
  HandHeart,
  BookOpen,
  Landmark,
  Globe2,
  Smartphone,
  UserRound,
  FileText,
  ShieldCheck,
  CheckCircle2,
  Send,
  Heart,
  MessageCircle,
  Mail,
  MapPin,
  Gift,
} from "lucide-react";
import "../../styles/pages/donations/donation-form-page.css";
import SEO from "../../components/common/SEO";

const purposes = [
  "General Donation",
  "Prayer and Counselling Ministry",
  "Evangelism Ministry",
  "Follow-Up Ministry",
  "Soul Winning Ministry",
  "Discipleship Ministry",
  "Church Planting Ministry",
  "Sunday School Programmes",
  "Love and Compassion Ministry",
  "Meetings and Programmes",
  "Other",
];

const initialForm = {
  fullName: "",
  fatherName: "",
  spouseName: "",
  age: "",
  occupation: "",
  stateCountry: "",
  permanentAddress: "",
  mobile: "",
  email: "",
  prayerRequest: "",
};

const indianOptions = [
  "Monthly 300/- Rupees",
  "Monthly 500/- Rupees",
  "Monthly 1,000/- Rupees",
  "Quarterly 1,500/- Rupees",
  "Quarterly 3,000/- Rupees",
  "Yearly 6,000/- Rupees",
  "Yearly 12,000/- Rupees",
  "Prayer Tower Building 10,000/- Rs.",
  "Church Building 10,000/- Rs.",
  "Missionary Support 5000/- Rs.",
  "Gospel Preaching 3,000/- Rupees",
  "Support Poor Children 5000/- Rs.",
];

const internationalOptions = [
  "Baby Blessing (Gift of Child) Monthly $50",
  "Children Blessing - Monthly $50",
  "Family Blessing - Monthly $100",
  "General Donation - Monthly $50",
  "General Donation - Quarterly $150",
  "General Donation - Yearly $600",
  "Thanks Giving Offering - $100",
  "Prayer Tower Building - $500",
  "Church Building - $500",
  "Missionary Support Monthly - $100",
  "Gospel Preaching Monthly - $100",
  "Support Orphan Children Monthly - $100",
  "Support Disabled Children Monthly - $100",
  "Support Lepers Family Monthly - $100",
];

const bankAccounts = [
  {
    name: "Pranaya Ranjan Pani P",
    account: "33321029851",
    mobile: "+918754054789",
    westernName: "Pranaya Ranjan Pani",
    relation: "",
  },
  {
    name: "CHRISTADASI PANI",
    account: "20270942294",
    mobile: "+919677486631",
    westernName: "CHRISTADASI PANI",
    relation: "W/O - Pranaya Ranjan Pani",
  },
];

const ministryReasons = [
  {
    title: "Prayer and Counselling Ministry",
    description:
      "Extend prayer support, spiritual counselling and encouragement to individuals and families facing difficult situations.",
    icon: HeartHandshake,
  },
  {
    title: "Evangelism Ministry",
    description:
      "Share the Good News of Jesus Christ through village outreach, Gospel literature and social media.",
    icon: Globe2,
  },
  {
    title: "Follow-Up Ministry",
    description:
      "Encourage new believers through personal visits, telephone calls, WhatsApp communication and Bible study.",
    icon: MessageCircle,
  },
  {
    title: "Soul Winning Ministry",
    description:
      "Share the message of salvation and encourage people to follow Jesus Christ.",
    icon: Heart,
  },
  {
    title: "Discipleship Ministry",
    description:
      "Help believers grow in faith through Bible teaching, prayer and spiritual guidance.",
    icon: BookOpen,
  },
  {
    title: "Church Planting Ministry",
    description:
      "Support prayer fellowships, local congregations and church-building initiatives according to available resources.",
    icon: Landmark,
  },
  {
    title: "Sunday School Ministry",
    description:
      "Help children learn the Word of God and grow in Christian values.",
    icon: Gift,
  },
  {
    title: "Love and Compassion Ministry",
    description:
      "Extend practical care and assistance to poor families, widows, orphans, blind and disabled persons, people affected by leprosy and other vulnerable individuals.",
    icon: HandHeart,
  },
  {
    title: "Meetings and Programmes",
    description:
      "Organise prayer meetings, fasting prayers, Bible studies, worship gatherings and special spiritual programmes.",
    icon: UserRound,
  },
];

const bibleVerses = [
  {
    reference: "2 Corinthians 9:7 (KJV)",
    verse:
      "Every man according as he purposeth in his heart, so let him give; not grudgingly, or of necessity: for God loveth a cheerful giver.",
  },
  {
    reference: "Proverbs 19:17 (KJV)",
    verse:
      "He that hath pity upon the poor lendeth unto the LORD; and that which he hath given will he pay him again.",
  },
  {
    reference: "Luke 6:38 (KJV)",
    verse:
      "Give, and it shall be given unto you; good measure, pressed down, and shaken together, and running over, shall men give into your bosom. For with the same measure that ye mete withal it shall be measured to you again.",
  },
  {
    reference: "Acts 20:35 (KJV)",
    verse:
      "I have shewed you all things, how that so labouring ye ought to support the weak, and to remember the words of the Lord Jesus, how he said, It is more blessed to give than to receive.",
  },
  {
    reference: "Proverbs 11:25 (KJV)",
    verse:
      "The liberal soul shall be made fat: and he that watereth shall be watered also himself.",
  },
  {
    reference: "1 Chronicles 29:14 (KJV)",
    verse:
      "But who am I, and what is my people, that we should be able to offer so willingly after this sort? for all things come of thee, and of thine own have we given thee.",
  },
  {
    reference: "Hebrews 13:16 (KJV)",
    verse:
      "But to do good and to communicate forget not: for with such sacrifices God is well pleased.",
  },
  {
    reference: "2 Corinthians 9:8 (KJV)",
    verse:
      "And God is able to make all grace abound toward you; that ye, always having all sufficiency in all things, may abound to every good work:",
  },
];

function SectionHeading({ eyebrow, title, description, icon: Icon }) {
  return (
    <div className="df-section-heading">
      <span className="df-section-icon">
        <Icon size={23} />
      </span>
      <div>
        {eyebrow && <span className="df-eyebrow">{eyebrow}</span>}
        <h2>{title}</h2>
        {description && <p>{description}</p>}
      </div>
    </div>
  );
}

function DonationFormFields() {
  const [residency, setResidency] = useState("india");
  const [form, setForm] = useState(initialForm);
  const [selectedOptions, setSelectedOptions] = useState([]);
  const [sending, setSending] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  const options = residency === "india" ? indianOptions : internationalOptions;

  const update = (event) => {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));

    setSuccess("");
    setError("");
  };

  const handleOptionChange = (option) => {
    setSelectedOptions((previous) =>
      previous.includes(option)
        ? previous.filter((item) => item !== option)
        : [...previous, option],
    );

    setError("");
    setSuccess("");
  };

  const changeResidency = (type) => {
    setResidency(type);
    setForm({ ...initialForm });
    setSelectedOptions([]);
    setSuccess("");
    setError("");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!selectedOptions.length) {
      setError("Please select at least one donation option.");
      return;
    }

    setSending(true);
    setError("");
    setSuccess("");

    try {
      const response = await fetch("/api/send-email.php", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          formType: "donation",
          residency,
          ...form,
          selectedOptions,
        }),
      });

      const result = await response.json();

      if (!response.ok || result.success !== true) {
        throw new Error(
          result.message ||
            "Unable to submit your donation form. Please try again.",
        );
      }

      setSuccess(
        "Thank you for your voluntary contribution and support. Your details have been submitted successfully. May the Almighty God bless you and your family. Amen.",
      );

      setForm({ ...initialForm });
      setSelectedOptions([]);
    } catch (err) {
      console.error("Donation form error:", err);

      setError(
        err.message || "Unable to submit your donation form. Please try again.",
      );
    } finally {
      setSending(false);
    }
  };

  return (
    <form className="df-form" onSubmit={handleSubmit}>
      {/* <div className="df-form-header">
        <span className="df-eyebrow">ONLINE DONATION FORM</span>
        <h2>Donation Information</h2>
        <p>
          We warmly invite you to complete the following Donation Form if you
          wish to support GOD'S FAMILY MINISTRY.
        </p>
      </div> */}

      {/* RESIDENCY SELECTOR */}

      <div className="df-residency">
        <button
          type="button"
          className={residency === "india" ? "active" : ""}
          onClick={() => changeResidency("india")}
        >
          <Smartphone size={20} />
          <span>
            <strong>Indian Residency</strong>
            <small>Donation Form – INR</small>
          </span>
          {residency === "india" && <CheckCircle2 size={20} />}
        </button>

        <button
          type="button"
          className={residency === "international" ? "active" : ""}
          onClick={() => changeResidency("international")}
        >
          <Globe2 size={20} />
          <span>
            <strong>People Abroad</strong>
            <small>Donation Form – USD</small>
          </span>
          {residency === "international" && <CheckCircle2 size={20} />}
        </button>
      </div>

      {/* PERSONAL INFORMATION */}

      <div className="df-form-block">
        <h3>
          <UserRound size={19} />
          Personal Information
        </h3>

        <div className="df-fields">
          <label>
            Full Name *
            <input
              name="fullName"
              value={form.fullName}
              onChange={update}
              required
              placeholder="Write your full name"
            />
          </label>

          <label>
            Father Name *
            <input
              name="fatherName"
              value={form.fatherName}
              onChange={update}
              required
              placeholder="Write your father name"
            />
          </label>

          <label>
            Spouse Name
            <input
              name="spouseName"
              value={form.spouseName}
              onChange={update}
              placeholder="Your spouse name (if married)"
            />
          </label>

          <label>
            Age *
            <input
              type="number"
              name="age"
              value={form.age}
              onChange={update}
              min="1"
              required
              placeholder="Write your age"
            />
          </label>

          <label>
            Occupation *
            <input
              name="occupation"
              value={form.occupation}
              onChange={update}
              required
              placeholder="Write your occupation"
            />
          </label>

          <label>
            State & Country Name *
            <input
              name="stateCountry"
              value={form.stateCountry}
              onChange={update}
              required
              placeholder="Write your state and country"
            />
          </label>

          <label className="df-field-wide">
            Permanent Address *
            <textarea
              name="permanentAddress"
              value={form.permanentAddress}
              onChange={update}
              rows="3"
              required
              placeholder="Write your permanent address"
            />
          </label>

          <label>
            Mobile Number *
            <input
              type="tel"
              name="mobile"
              value={form.mobile}
              onChange={update}
              required
              placeholder="Write your mobile number"
            />
          </label>

          <label>
            Email ID {residency === "international" && "*"}
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={update}
              required={residency === "international"}
              placeholder="Write your email ID"
            />
          </label>

          <label className="df-field-wide">
            Prayer Request *
            <textarea
              name="prayerRequest"
              value={form.prayerRequest}
              onChange={update}
              rows="4"
              required
              placeholder="Write your prayer request in brief"
            />
          </label>
        </div>
      </div>

      {/* DONATION OPTIONS */}

      <div className="df-form-block">
        <div className="df-options-heading">
          <div>
            <h3>
              <HandHeart size={19} />
              Membership Subscription / Donation
            </h3>
            <p>Select one or more donation options.</p>
          </div>

          <span className="df-selected-count">
            {selectedOptions.length} Selected
          </span>
        </div>

        <div className="df-options-grid">
          {options.map((option) => (
            <label className="df-option" key={option}>
              <input
                type="checkbox"
                checked={selectedOptions.includes(option)}
                onChange={() => handleOptionChange(option)}
              />

              <span className="df-option-check">
                <CheckCircle2 size={17} />
              </span>

              <span>{option}</span>
            </label>
          ))}
        </div>
      </div>

      {/* FORM RESPONSE */}

      {error && (
        <p className="df-error" role="alert">
          {error}
        </p>
      )}

      {success && (
        <p className="df-success" role="status">
          {success}
        </p>
      )}

      {/* SUBMIT */}

      <button className="df-submit" type="submit" disabled={sending}>
        {sending ? "Submitting..." : "Submit Donation Form"}
        {!sending && <Send size={18} />}
      </button>

      <p className="df-submit-note">
        Submitting this form informs the ministry about your contribution. It
        does not itself process a payment.
      </p>
    </form>
  );
}

function BankDetails() {
  return (
    <section className="df-bank-section">
      <SectionHeading
        eyebrow="AUTHORISED PAYMENT INFORMATION"
        title="Bank Details for Direct Transaction"
        description="You can send your donation or free-will offering through the following details."
        icon={Landmark}
      />

      <div className="df-bank-grid">
        {bankAccounts.map((account) => (
          <article className="df-bank-card" key={account.account}>
            <div className="df-bank-card-title">
              <Landmark size={21} />
              <h3>{account.name}</h3>
            </div>
            <div className="df-bank-row">
              <span>Bank</span>
              <strong>State Bank of India (SBI)</strong>
            </div>
            <div className="df-bank-row">
              <span>Account Number</span>
              <strong>{account.account}</strong>
            </div>
            <div className="df-bank-row">
              <span>IFSC</span>
              <strong>SBIN0013074</strong>
            </div>
            <div className="df-bank-row">
              <span>SWIFT Code</span>
              <strong>SBININBB473</strong>
            </div>
            <div className="df-bank-row">
              <span>Branch Code</span>
              <strong>13074</strong>
            </div>
            <div className="df-bank-row">
              <span>MICR</span>
              <strong>632002100</strong>
            </div>
            <div className="df-bank-row">
              <span>CIF No.</span>
              <strong>86955694425</strong>
            </div>
            <div className="df-bank-row">
              <span>Branch</span>
              <strong>Katpadi Branch, Vellore, Tamil Nadu, India</strong>
            </div>
            <div className="df-bank-row">
              <span>Mobile</span>
              <strong>{account.mobile}</strong>
            </div>
          </article>
        ))}
      </div>

      <div className="df-western-grid">
        {bankAccounts.map((account) => (
          <article className="df-western-card" key={account.account}>
            <Globe2 size={22} />
            <h3>Western Union Money and MoneyGram Details</h3>
            <strong>{account.westernName}</strong>
            {account.relation && <p>{account.relation}</p>}
            <address>
              No. 18, 3rd Main Road Bharathinagar,
              <br />
              3rd Cross, Dharapadavedu, Katpadi,
              <br />
              Vellore-632007, Tamil Nadu State,
              <br />
              India.
            </address>
            <p>
              <strong>Mobile No.: {account.mobile}</strong>
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}

export default function DonationForm() {
  return (
    <>
      <SEO
        title="Support Our Ministry"
        description="Support GOD’S FAMILY – The Universal Family and its prayer, evangelism and compassion ministries through your voluntary contributions."
        path="/donations/donation-form"
        image="/logo.png"
      />
      <main className="donation-page">
        {/* FIRST VIEW: INVITATION ON THE LEFT AND DONATION FORM ON THE RIGHT */}
        <section className="df-top-layout df-container" id="donation-application">
          <aside className="df-top-intro">
            <span className="df-eyebrow">GOD’S FAMILY – THE UNIVERSAL FAMILY</span>
            <h2>KINDLY JOIN WITH US</h2>
            <p>
              To Share GOD’S Truth, Power, Glory, Holiness, Righteousness, Love,
              Care and Compassion and Message of Salvation and Eternal Hope to
              the Sick, Blind, Lepers, Beggars, Physically Challenged, Orphan,
              Childless Women, Fatherless, Motherless, Widow, Prisoner,
              Destitute, Persecuted, Rejected, Neglected, Backward, Downtrodden,
              Poor, Needy, Helpless and Broken-Hearted People and Families of
              The WORLD.
            </p> <br/>
            <p className="form-title">KINDLY FILL THIS DONATION FORM</p>
            <div className="df-top-support">
              <span className="df-eyebrow">SUPPORT OUR MINISTRY</span>
              <p>
                Thank you for considering a voluntary donation to GOD’S FAMILY
                MINISTRY. We appreciate your willingness to partner with us in
                prayer and in the work of Gospel proclamation, spiritual
                encouragement, and love and compassion.
              </p>
              <p>
                Your support helps us reach poor and needy families, children,
                widows, orphaned people and others who need care and
                encouragement.
              </p>
              <div className="df-top-note">
                <HeartHandshake size={19} />
                <div>
                  <strong>Every Contribution Matters</strong>
                  <p>
                    Become a blessing to someone in need through your prayers
                    and voluntary support.
                  </p>
                </div>
              </div>
            </div>
          </aside>

          <section className="df-form-section">
            <div className="df-form-intro">
              <span className="df-eyebrow">YOUR SUPPORT MAKES A DIFFERENCE</span>
              <h2>KINDLY FILL THIS DONATION FORM</h2>
              <p>
                Complete the following form to let us know how you wish to
                support GOD’S FAMILY MINISTRY.
              </p>
            </div>
            <DonationFormFields />
          </section>
        </section>

        <div className="df-container df-page-content">
          <section className="df-contact-strip">
            <div>
              <span className="df-eyebrow">INTERNATIONAL PRAYER SUPPORT</span>
              <h2>We are here to connect with you.</h2>
              <p>Prayer support contact number – WhatsApp / Phone</p>
            </div>
            <div className="df-contact-numbers">
              {[
                "+918754054789",
                "+919677486631",
                "+918124013328",
                "+918754685724",
              ].map((number) => (
                <a
                  key={number}
                  href={`https://wa.me/${number.replace("+", "")}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  <MessageCircle size={17} /> {number}
                </a>
              ))}
            </div>
          </section>

          <div className="df-content-columns">
            <div className="df-content-left">
          <section className="df-welcome">
            <span className="df-eyebrow">A HEARTFELT INVITATION</span>
            <h2>Dear Beloved Brothers and Sisters in Christ,</h2>
            <p>
              Greetings to you in the precious name of our Lord and Saviour
              Jesus Christ!
            </p>
            <p>
              We sincerely thank God for touching your heart and inspiring you
              to support the mission and activities of GOD’S FAMILY – The
              Universal Family.
            </p>
            <p>
              GOD’S FAMILY MINISTRY is committed to sharing the Gospel of Jesus
              Christ, praying for suffering individuals and families,
              strengthening broken homes, encouraging the needy, and extending
              love and compassion to people who are facing difficulties in life.
            </p>
            <p>
              Through your voluntary and generous contributions, you can become
              a valuable part of these efforts. Your support can help us extend
              our prayer ministry, evangelistic activities, follow-up
              programmes, discipleship, church planting, Sunday School
              programmes, and Love and Compassion Ministry.
            </p>
            <p>
              Every contribution, whether small or large, is sincerely
              appreciated. What matters is not the amount you give, but the
              love, faith and willingness with which you give.
            </p>
          </section>

          <section className="df-reasons-section">
            <SectionHeading
              eyebrow="PARTNER WITH OUR MISSION"
              title="Why Should You Support GOD’S FAMILY MINISTRY?"
              description="Your generous contribution may help us to:"
              icon={HandHeart}
            />
            <div className="df-reasons-grid">
              {ministryReasons.map((item, index) => {
                const Icon = item.icon;
                return (
                  <article className="df-reason-card" key={item.title}>
                    <span className="df-reason-number">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="df-reason-icon">
                      <Icon size={23} />
                    </span>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </article>
                );
              })}
            </div>
            <p className="df-reasons-ending">
              Your support will help us reach more people with the love, hope
              and message of Jesus Christ.
            </p>
          </section>


          <section className="df-bible-section">
            <SectionHeading
              eyebrow="GIVING WITH A WILLING HEART"
              title="Biblical Teaching About Giving"
              description="The Holy Bible teaches us to give willingly, cheerfully and generously. Christian giving should come from a loving and grateful heart, not from compulsion or pressure."
              icon={BookOpen}
            />
            <div className="df-verses-grid">
              {bibleVerses.map((item, index) => (
                <article className="df-verse-card" key={item.reference}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <p>“{item.verse}”</p>
                  <strong>{item.reference}</strong>
                </article>
              ))}
            </div>
          </section>

          <section className="df-donor-information">
            <SectionHeading
              eyebrow="PLEASE READ BEFORE GIVING"
              title="Important Information for Donors"
              icon={ShieldCheck}
            />
            <ol>
              <li>
                All donations are completely voluntary and should be given
                according to one's willingness and ability.
              </li>
              <li>
                No person is required to make a donation to receive prayer,
                counselling or spiritual support from GOD’S FAMILY MINISTRY.
              </li>
              <li>
                Donations do not guarantee healing, miracles, financial
                prosperity or any particular spiritual outcome.
              </li>
              <li>
                Please verify the ministry's authorised payment details before
                transferring money.
              </li>
              <li>
                If you have already made a donation, kindly provide the
                transaction reference number so that we can identify and
                acknowledge your contribution.
              </li>
              <li>
                Donation receipts and any applicable tax-related documentation
                will be issued only in accordance with the ministry's actual
                procedures and applicable laws. Please contact us to confirm
                eligibility before making a donation for tax purposes.
              </li>
              <li>
                We are committed to using contributions responsibly for the
                ministry's activities and charitable purposes, subject to
                available resources and applicable requirements.
              </li>
            </ol>
          </section>

          <section className="df-generosity">
            <span className="df-generosity-icon">
              <HeartHandshake size={30} />
            </span>
            <span className="df-eyebrow">LOVE · PRAYER · COMPASSION</span>
            <h2>Your Generosity Can Become a Blessing to Someone</h2>
            <p>Dear Beloved Friends,</p>
            <p>
              Somewhere in the world, a family may be waiting for encouragement.
              A poor child may be longing for educational support. A lonely
              widow may be hoping for someone to care. A sick person may be
              waiting for prayer and comfort. A family in distress may need
              someone to listen, guide and encourage them.
            </p>
            <p>
              Together, through love, prayer, compassion and generous hearts, we
              can reach out to such people and remind them that they are not
              forgotten.
            </p>
            <p>
              Your contribution can become a means of extending kindness,
              sharing hope and supporting the work of God's Kingdom.
            </p>
            <p>
              We humbly request you to join hands with us in this noble mission.
              Give cheerfully, pray faithfully and participate willingly
              according to the blessings and resources God has entrusted to you.
            </p>
            <strong>
              May the Lord bless you and your family with His grace, peace and
              guidance.
            </strong>
          </section>

            </div>

            <div className="df-content-right">
          <BankDetails />

          <section className="df-payment-methods">
            <SectionHeading
              eyebrow="WAYS TO CONTRIBUTE"
              title="You Can Send Your Donation / Free Will Offering"
              icon={Smartphone}
            />
            <div className="df-payment-cards">
              <article>
                <span>
                  <Landmark size={25} />
                </span>
                <h3>DD / Cheque / Money Order</h3>
                <p>
                  Send your donation to the GOD’S FAMILY address mentioned
                  below.
                </p>
              </article>
              <article>
                <span>
                  <Smartphone size={25} />
                </span>
                <h3>GPay / PhonePe / Paytm / UPI</h3>
                <p>Mobile No.: 8754054789 / 9677486631</p>
                <a href="tel:+918754054789">Contact for payment verification</a>
              </article>
            </div>
          </section>

          <section className="df-ministry-contact">
            <SectionHeading
              eyebrow="WE WELCOME YOUR CONNECTION"
              title="Contact GOD’S FAMILY MINISTRY"
              icon={MapPin}
            />
            <h3>GOD’S FAMILY – THE UNIVERSAL FAMILY</h3>
            <p className="df-motto-small">Serving God by Serving His People.</p>
            <p>
              <strong>Founder Cum President: Pastor P. R. Pani</strong>
            </p>
            <div className="df-contact-details">
              <div>
                <MapPin size={22} />
                <section>
                  <h4>Prayer Tower Address</h4>
                  <p>
                    Indira Super Specialty Hospital, Silk Mill,
                    <br />
                    Near Millennium Plaza and Rangalaya Hotel,
                    <br />
                    Katpadi Road, Vellore – 632007,
                    <br />
                    Tamil Nadu, India.
                  </p>
                </section>
              </div>
              <div>
                <Smartphone size={22} />
                <section>
                  <h4>Mobile / WhatsApp</h4>
                  {[
                    "+91 8754054789",
                    "+91 9677486631",
                    "+91 8124013328",
                    "+91 8754685724",
                  ].map((number) => (
                    <p key={number}>
                      <a href={`tel:${number.replaceAll(" ", "")}`}>{number}</a>
                    </p>
                  ))}
                </section>
              </div>
              <div>
                <Mail size={22} />
                <section>
                  <h4>Email</h4>
                  <p>
                    <a href="mailto:godsfamily2000@gmail.com">
                      godsfamily2000@gmail.com
                    </a>
                  </p>
                  <p>
                    <a href="mailto:godsfamily2001@gmail.com">
                      godsfamily2001@gmail.com
                    </a>
                  </p>
                </section>
              </div>
            </div>
          </section>

            </div>
          </div>

          <section className="df-final-message">
            <span className="df-eyebrow">OUR MINISTRY MOTTO</span>
            <h2>
              WE LOVE, WE CARE, WE SHARE AND WE PRAY FOR THE FAMILIES OF THE
              WORLD.
            </h2>
            <p>“Serving God by Serving His People.”</p>
            <strong>
              THANK YOU FOR YOUR LOVE, PRAYERS AND GENEROUS SUPPORT!
            </strong>
            <p>
              May the Almighty God bless you abundantly and make you a blessing
              to many others.
            </p>
            <span className="df-glory">
              To God Alone Be All the Glory! Amen.
            </span>
          </section>
        </div>
      </main>
    </>
  );
}
