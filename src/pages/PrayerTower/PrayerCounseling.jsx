import {
  ArrowRight,
  BookOpen,
  BriefcaseBusiness,
  Cross,
  GraduationCap,
  HandHeart,
  Headphones,
  Heart,
  HeartHandshake,
  Lightbulb,
  Mail,
  MessageCircle,
  Phone,
  Quote,
  RefreshCcw,
  ShieldCheck,
  Users,
  Video,
  Wallet,
} from "lucide-react";

import "../../styles/pages/prayer-counseling.css";
import VideoContainer from "../../components/common/VideoContainer";
import requestedVideos from "../../data/youtubeVideos/requestedVideos";

const prayerNumbers = [
  "+918754054789",
  "+919677486631",
  "+918124013328",
  "+918754685724",
];

const counselingAreas = [
  {
    number: "01",
    icon: Heart,
    title: "Personal and Spiritual Life",
    description:
      "Guidance for those who desire to grow in faith, develop a deeper relationship with God, overcome spiritual discouragement and live according to biblical principles.",
  },
  {
    number: "02",
    icon: Users,
    title: "Family Problems and Relationships",
    description:
      "Prayer and biblical encouragement for families experiencing misunderstandings, disagreements, lack of communication, separation and other relationship difficulties.",
  },
  {
    number: "03",
    icon: HeartHandshake,
    title: "Marriage and Married Life",
    description:
      "Guidance for married couples seeking love, mutual respect, faithfulness, patience, forgiveness and peace in their married life.",
  },
  {
    number: "04",
    icon: GraduationCap,
    title: "Children and Young People",
    description:
      "Spiritual encouragement for children, students and young people concerning education, discipline, good character, friendships, responsibilities and future decisions.",
  },
  {
    number: "05",
    icon: ShieldCheck,
    title: "Fear, Worry and Discouragement",
    description:
      "Prayer and encouragement for people struggling with fear, loneliness, disappointment, uncertainty and emotional burdens.",
  },
  {
    number: "06",
    icon: BriefcaseBusiness,
    title: "Employment, Career and Business",
    description:
      "Biblical encouragement for people seeking employment, career direction, business opportunities and wisdom in their professional lives.",
  },
  {
    number: "07",
    icon: Wallet,
    title: "Financial Difficulties",
    description:
      "Prayerful guidance for those facing financial challenges, debts, poverty and difficult economic circumstances, encouraging responsible decisions and wise stewardship.",
  },
  {
    number: "08",
    icon: RefreshCcw,
    title: "Forgiveness and Reconciliation",
    description:
      "Encouragement to practise forgiveness, humility, patience, kindness and reconciliation wherever possible.",
  },
  {
    number: "09",
    icon: Cross,
    title: "Salvation and Eternal Life",
    description:
      "Sharing the Gospel of Jesus Christ and explaining the biblical message of repentance, faith, salvation and eternal life.",
  },
  {
    number: "10",
    icon: BookOpen,
    title: "Christian Living and Spiritual Growth",
    description:
      "Encouragement to develop a life of prayer, worship, holiness, love, compassion, obedience and service to others.",
  },
];

const bibleVerses = [
  {
    reference: "Proverbs 3:5–6",
    text: "Trust in the LORD with all thine heart; and lean not unto thine own understanding. In all thy ways acknowledge him, and he shall direct thy paths.",
  },
  {
    reference: "Psalm 32:8",
    text: "I will instruct thee and teach thee in the way which thou shalt go: I will guide thee with mine eye.",
  },
  {
    reference: "Psalm 119:105",
    text: "Thy word is a lamp unto my feet, and a light unto my path.",
  },
  {
    reference: "James 1:5",
    text: "If any of you lack wisdom, let him ask of God, that giveth to all men liberally, and upbraideth not; and it shall be given him.",
  },
  {
    reference: "Proverbs 11:14",
    text: "Where no counsel is, the people fall: but in the multitude of counsellors there is safety.",
  },
  {
    reference: "Isaiah 41:10",
    text: "Fear thou not; for I am with thee: be not dismayed; for I am thy God: I will strengthen thee; yea, I will help thee; yea, I will uphold thee with the right hand of my righteousness.",
  },
  {
    reference: "Philippians 4:6–7",
    text: "Be careful for nothing; but in every thing by prayer and supplication with thanksgiving let your requests be made known unto God. And the peace of God, which passeth all understanding, shall keep your hearts and minds through Christ Jesus.",
  },
  {
    reference: "2 Timothy 3:16–17",
    text: "All scripture is given by inspiration of God, and is profitable for doctrine, for reproof, for correction, for instruction in righteousness: That the man of God may be perfect, thoroughly furnished unto all good works.",
  },
];

const joiningSteps = [
  "Send us a message through WhatsApp or email.",
  "Briefly explain the concern for which you need prayer or guidance.",
  "Let us know whether you would prefer a phone conversation or online meeting.",
  "Our ministry team will respond according to availability.",
  "You may also request prayer through Google Meet or Zoom, subject to meeting arrangements.",
];

function PrayerContactPanel({ type = "phone", title }) {
  const isWhatsApp = type === "whatsapp";

  return (
    <div className="counseling-contact-panel">
      <div
        className={`counseling-contact-icon ${
          isWhatsApp ? "whatsapp-icon" : "phone-icon"
        }`}
      >
        {isWhatsApp ? <MessageCircle size={27} /> : <Phone size={27} />}
      </div>

      <div className="counseling-contact-content">
        <h3>{title}</h3>
        <p>
          {isWhatsApp
            ? "Contact us through WhatsApp for prayer and biblical guidance."
            : "Call our prayer and counselling helpline for support."}
        </p>

        <div className="counseling-number-list">
          {prayerNumbers.map((number) => (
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
              <span>{number}</span>
              <ArrowRight size={15} />
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}

function PrayerCounseling() {
  return (
    <main className="prayer-counseling-page">
      {/* HERO */}
      <section className="counseling-hero">
        <div className="counseling-hero-overlay" />

        <div className="counseling-hero-content">
          <span className="counseling-eyebrow">
            GOD’S FAMILY – THE UNIVERSAL FAMILY
          </span>

          <h1>GOD’S FAMILY PRAYER AND COUNSELING</h1>

          <p>
            Biblical Guidance, Prayerful Support and Encouragement for Every
            Heart
          </p>

          <div className="counseling-hero-verse">
            <Quote size={22} />
            <span>
              “THY WORD IS A LAMP UNTO MY FEET, AND A LIGHT UNTO MY PATH.”
            </span>
          </div>

          <strong>PSALM 119:105 (KJV)</strong>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="counseling-introduction counseling-section">
        <div className="counseling-intro-inner">
          <div className="counseling-intro-label">
            <BookOpen size={19} />
            <span>INTRODUCTION</span>
          </div>

          <div className="counseling-intro-heading">
            <h2>
              Welcome to GOD’S FAMILY
              <span> Spiritual Counselling and Guidance Ministry!</span>
            </h2>
            <div className="counseling-gold-line" />
          </div>

          <div className="counseling-intro-copy">
            <p>
              Life is a journey filled with joys, challenges, responsibilities,
              decisions and unexpected difficulties. Sometimes, we may feel
              confused, discouraged, lonely or burdened by situations that seem
              impossible to overcome. At such moments, we need encouragement,
              wisdom, understanding and spiritual guidance.
            </p>

            <p>
              GOD’S FAMILY MINISTRY warmly welcomes individuals and families who
              are seeking prayerful support, biblical encouragement and guidance
              through the Word of God.
            </p>

            <p>
              Our desire is to listen with love, care with compassion, encourage
              with God&apos;s Word and pray for those who are passing through
              difficult circumstances.
            </p>

            <p>
              We believe that the Holy Bible provides spiritual wisdom and
              direction for our daily lives. Through prayer, Bible-based
              encouragement and compassionate counselling, we seek to help
              people strengthen their faith, make wise decisions and face
              life&apos;s challenges with hope.
            </p>
          </div>

          <div className="counseling-welcome-note">
            <Heart size={25} />
            <p>
              You are welcome here. Your struggles matter, your family matters,
              and your life is precious in the sight of God.
            </p>
          </div>
        </div>
      </section>

      {/* VISION AND MISSION */}
      <section className="counseling-vision counseling-section">
        <div className="counseling-vision-inner">
          <div className="counseling-vision-heading">
            <span>OUR PURPOSE</span>
            <h2>OUR VISION AND MISSION</h2>
            <div className="counseling-gold-line" />
            <p>
              Our vision is to encourage people and families throughout the
              world to live with faith, love, peace, unity and obedience to God.
            </p>
            <p>
              Our mission is to provide spiritual counselling and guidance based
              on the teachings of the Holy Bible, together with prayer and
              compassionate support.
            </p>
          </div>

          <div className="counseling-vision-list">
            <h3>WE SEEK TO HELP PEOPLE:</h3>

            {[
              "Develop a closer relationship with Almighty God.",
              "Understand the teachings and promises of the Holy Bible.",
              "Overcome discouragement through faith, hope and prayer.",
              "Seek God's wisdom when making important decisions.",
              "Build loving, peaceful and united families.",
              "Strengthen marriages and relationships through forgiveness and understanding.",
              "Guide children and young people towards good character and responsible living.",
              "Grow spiritually through prayer, Bible reading and fellowship.",
              "Face difficult situations with courage, patience and trust in God.",
              "Discover the importance of salvation through Jesus Christ.",
            ].map((item, index) => (
              <div className="counseling-vision-item" key={item}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <p>{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT PANELS */}
      <section className="counseling-contact-section counseling-section">
        <div className="counseling-section-heading">
          <span>WE ARE HERE TO PRAY WITH YOU</span>
          <h2>PRAYER AND COUNSELLING CONTACT</h2>
          <p>
            Reach out to GOD’S FAMILY for prayer, encouragement and biblical
            guidance.
          </p>
        </div>

        <div className="counseling-contact-grid">
          <PrayerContactPanel
            type="whatsapp"
            title="PRAYER AND COUNSELLING CONTACT NUMBER"
          />
          <PrayerContactPanel
            type="phone"
            title="PRAYER AND COUNSELLING PHONE NUMBER"
          />
        </div>
      </section>

      {/* AREAS OF COUNSELLING */}
      <section className="counseling-areas counseling-section">
        <div className="counseling-section-heading">
          <span>COMPASSIONATE SUPPORT AND BIBLICAL WISDOM</span>
          <h2>AREAS OF SPIRITUAL COUNSELLING AND GUIDANCE</h2>
          <p>
            GOD’S FAMILY offers prayerful encouragement and Bible-based guidance
            in the following areas:
          </p>
        </div>

        <div className="counseling-areas-grid">
          {counselingAreas.map((area) => {
            const Icon = area.icon;

            return (
              <article className="counseling-area-card" key={area.number}>
                <div className="counseling-area-top">
                  <span className="counseling-area-number">{area.number}</span>
                  <div className="counseling-area-icon">
                    <Icon size={25} strokeWidth={1.7} />
                  </div>
                </div>

                <h3>{area.title}</h3>
                <p>{area.description}</p>
              </article>
            );
          })}
        </div>
      </section>

      {/* SECOND CONTACT STRIP */}
      <section className="counseling-contact-strip counseling-section">
        <div className="counseling-contact-strip-inner">
          <div>
            <span>NEED PRAYERFUL SUPPORT?</span>
            <h2>We are ready to listen and pray with you.</h2>
            <p>
              Contact GOD’S FAMILY through our prayer and counselling mobile
              numbers.
            </p>
          </div>

          <div className="counseling-strip-numbers">
            {prayerNumbers.map((number) => (
              <a key={number} href={`tel:${number}`}>
                <Phone size={15} />
                {number}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* BIBLE VERSES */}
      <section className="counseling-bible counseling-section">
        <div className="counseling-section-heading">
          <span>THE WORD OF GOD IS OUR GUIDE</span>
          <h2>HOLY BIBLE VERSES ABOUT WISDOM, GUIDANCE AND COUNSELLING</h2>
          <p>God’s Word gives wisdom, comfort, direction and hope.</p>
          <span className="counseling-kjv-label">KING JAMES VERSION (KJV)</span>
        </div>

        <div className="counseling-bible-grid">
          {bibleVerses.map((verse, index) => (
            <article className="counseling-bible-card" key={verse.reference}>
              <div className="counseling-bible-card-top">
                <span>{String(index + 1).padStart(2, "0")}</span>
                <BookOpen size={21} />
              </div>

              <h3>{verse.reference}</h3>
              <p>“{verse.text}”</p>
            </article>
          ))}
        </div>
      </section>

      {/* HOW TO RECEIVE COUNSELLING */}
      <section className="counseling-how counseling-section">
        <div className="counseling-how-inner">
          <div className="counseling-how-heading">
            <span>TAKE THE FIRST STEP</span>
            <h2>HOW TO RECEIVE SPIRITUAL COUNSELLING</h2>
            <div className="counseling-gold-line" />
            <p>
              If you or your family need spiritual counselling, prayer or
              biblical guidance, you are welcome to contact GOD’S FAMILY.
            </p>
          </div>

          <div className="counseling-how-layout">
            <div className="counseling-steps">
              {joiningSteps.map((step, index) => (
                <div className="counseling-step" key={step}>
                  <span>{index + 1}</span>
                  <p>{step}</p>
                </div>
              ))}
            </div>

            <div className="counseling-how-side">
              <div className="counseling-how-side-icon">
                <Headphones size={35} />
              </div>
              <h3>We welcome your prayer requests.</h3>
              <p>
                You may contact us by WhatsApp, email, phone conversation or
                online meeting, according to availability.
              </p>
              <div className="counseling-how-platforms">
                <span>
                  <Video size={18} /> Google Meet
                </span>
                <span>
                  <Users size={18} /> Zoom
                </span>
              </div>
            </div>
          </div>

          <div className="counseling-privacy-note">
            <ShieldCheck size={21} />
            <p>
              Please share only the personal information necessary for your
              request. We will treat the information shared with care and
              respect.
            </p>
          </div>
        </div>
      </section>

      {/* HEARTFELT INVITATION */}
      <section className="counseling-invitation counseling-section">
        <div className="counseling-invitation-inner">
          <div className="counseling-invitation-icon">
            <HeartHandshake size={35} />
          </div>

          <span>A PERSONAL INVITATION</span>
          <h2>A HEARTFELT INVITATION</h2>

          <div className="counseling-invitation-copy">
            <p>Dear beloved brothers and sisters,</p>

            <p>
              Are you searching for answers to life&apos;s difficult questions?
              Are you facing challenges in your family, marriage, personal life
              or spiritual journey? Are you confused about an important decision
              or feeling discouraged because of the circumstances around you?
            </p>

            <p className="counseling-invitation-highlight">
              Remember, you do not have to lose hope.
            </p>

            <p>
              Come to God in prayer. Read His Word. Seek godly wisdom. Allow His
              truth to guide your thoughts, decisions and actions.
            </p>

            <p>
              GOD’S FAMILY warmly invites you to contact us for prayerful
              support and biblical encouragement. We would be happy to pray with
              you, listen to your concerns and share God&apos;s Word with you.
            </p>

            <p>
              Let us walk together in faith, grow together in love and encourage
              one another through the everlasting promises of God.
            </p>
          </div>

          <a
            href="#counseling-contact-details"
            className="counseling-invite-link"
          >
            CONTACT GOD’S FAMILY <ArrowRight size={17} />
          </a>
        </div>
      </section>

      {/* CONTACT DETAILS */}
      <section
        className="counseling-contact-details counseling-section"
        id="counseling-contact-details"
      >
        <div className="counseling-contact-details-inner">
          <div className="counseling-contact-details-heading">
            <span>GET IN TOUCH</span>
            <h2>CONTACT GOD’S FAMILY</h2>
            <p>GOD’S FAMILY – The universal Family</p>
            <strong>Founder Cum President: Pastor P. R. Pani</strong>
          </div>

          <div className="counseling-details-grid">
            <div className="counseling-detail-card">
              <div className="counseling-detail-icon">
                <Phone size={25} />
              </div>
              <h3>WhatsApp / Mobile Numbers</h3>

              {[
                "+91 8754054789",
                "+91 9677486631",
                "+91 8124013328",
                "+91 8754685724",
              ].map((number) => (
                <a href={`tel:${number.replace(/\s/g, "")}`} key={number}>
                  {number}
                </a>
              ))}
            </div>

            <div className="counseling-detail-card">
              <div className="counseling-detail-icon">
                <Mail size={25} />
              </div>
              <h3>Email Addresses</h3>

              <a href="mailto:godsfamily2000@gmail.com">
                godsfamily2000@gmail.com
              </a>
              <a href="mailto:godsfamily2001@gmail.com">
                godsfamily2001@gmail.com
              </a>
            </div>

            <div className="counseling-detail-card">
              <div className="counseling-detail-icon">
                <MessageCircle size={25} />
              </div>
              <h3>Prayer and Counselling</h3>
              <p>
                Contact us for prayer requests, spiritual encouragement and
                biblical guidance.
              </p>
              <a
                href="https://wa.me/918754054789"
                target="_blank"
                rel="noreferrer"
                className="counseling-whatsapp-link"
              >
                <MessageCircle size={16} /> Message on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* SUPPORT MINISTRY */}
      <section className="counseling-support counseling-section">
        <div className="counseling-support-inner">
          <div className="counseling-support-icon">
            <HandHeart size={35} />
          </div>

          <span>PARTNER WITH US</span>
          <h2>SUPPORT OUR MINISTRY</h2>

          <p>
            GOD’S FAMILY is committed to sharing the Gospel, providing prayer
            support, offering spiritual encouragement and extending love and
            compassion to needy and suffering people and families.
          </p>

          <p>
            If you are inspired by this ministry and wish to become a part of
            our mission, you are warmly invited to support our activities
            through voluntary contributions.
          </p>

          <p>
            Your cheerful support helps us continue serving people through
            prayer, evangelism, counselling and compassionate outreach.
          </p>

          <blockquote>
            “Every man according as he purposeth in his heart, so let him give;
            not grudgingly, or of necessity: for God loveth a cheerful giver.”
            <strong>2 CORINTHIANS 9:7 (KJV)</strong>
          </blockquote>
        </div>
      </section>

      <VideoContainer
        title="Prayer and Counseling – Ministry Videos"
        categories={[requestedVideos.prayerAndCounseling]}
        columns={3}
      />
      {/* MOTTO AND CLOSING */}
      <section className="counseling-closing">
        <div className="counseling-closing-inner">
          <div className="counseling-closing-icon">
            <Lightbulb size={35} />
          </div>

          <span>OUR MOTTO</span>
          <h2>
            WE LOVE, WE CARE, WE SHARE AND WE PRAY FOR THE FAMILIES OF THE
            WORLD.
          </h2>

          <h3>GOD’S FAMILY – SERVING GOD BY SERVING HIS PEOPLE.</h3>

          <div className="counseling-closing-divider" />

          <p>
            May the Almighty God fill your heart with wisdom, guide your steps,
            strengthen your faith and bless your family with His abundant grace
            and peace.
          </p>

          <p>
            May His Word be your light, His wisdom be your guide and His love be
            your strength every day.
          </p>

          <div className="counseling-closing-amen">Amen.</div>

          <div className="counseling-closing-founder">
            <strong>Pastor P. R. Pani</strong>
            <span>Founder and President</span>
            <span>GOD’S FAMILY – The universal Family</span>
          </div>
        </div>
      </section>
    </main>
  );
}

export default PrayerCounseling;
