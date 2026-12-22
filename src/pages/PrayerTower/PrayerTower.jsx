import {
  Heart,
  HeartHandshake,
  Cross,
  Baby,
  ShieldCheck,
  Sparkles,
  Users,
  BriefcaseBusiness,
  HandHeart,
  BookOpen,
  Compass,
  Sun,
  Phone,
  MessageCircle,
  Video,
  CalendarDays,
  Headphones,
  MapPin,
  Mail,
  ArrowRight,
  Quote,
  Church,
  HandHelping,
} from "lucide-react";

import "../../styles/pages/prayer-tower.css";
import SEO from "../../components/common/SEO";

const phoneNumbers = [
  "+918754054789",
  "+919677486631",
  "+918124013328",
  "+918754685724",
];

const prayerCategories = [
  {
    icon: Heart,
    title: "Prayer for Healing",
    description:
      "Prayer for people suffering from sickness, chronic diseases, infirmities and physical difficulties.",
  },
  {
    icon: Baby,
    title: "Prayer for Childless Couples",
    description:
      "Special prayer for married couples longing for the gift of a child.",
  },
  {
    icon: ShieldCheck,
    title: "Prayer for Deliverance",
    description:
      "Prayer for those seeking freedom from spiritual oppression, fear and the powers of darkness.",
  },
  {
    icon: Sparkles,
    title: "Prayer for Anointing",
    description:
      "Prayer for spiritual renewal, growth and the guidance and gifts of the Holy Spirit.",
  },
  {
    icon: Users,
    title: "Prayer for Families",
    description:
      "Prayer for peace, unity, love, forgiveness, reconciliation and divine protection in families.",
  },
  {
    icon: HeartHandshake,
    title: "Prayer for Marriage",
    description:
      "Prayer for married couples facing misunderstandings, separation, disputes and relationship difficulties.",
  },
  {
    icon: Sun,
    title: "Prayer for Children",
    description:
      "Prayer for children's health, education, wisdom, good character, protection and bright futures.",
  },
  {
    icon: BriefcaseBusiness,
    title: "Prayer for Employment and Business",
    description:
      "Prayer for people seeking jobs, business opportunities, financial stability and success in their work.",
  },
  {
    icon: HandHeart,
    title: "Prayer for the Broken-Hearted",
    description:
      "Prayer for those experiencing grief, loneliness, rejection, depression, fear and emotional suffering.",
  },
  {
    icon: BookOpen,
    title: "Prayer for Spiritual Growth",
    description:
      "Prayer for stronger faith, holiness, righteousness and a deeper relationship with God.",
  },
  {
    icon: Compass,
    title: "Prayer for Divine Guidance",
    description:
      "Prayer for those seeking wisdom and direction in important decisions and challenging circumstances.",
  },
  {
    icon: ShieldCheck,
    title: "Prayer for Peace and Protection",
    description:
      "Prayer for individuals, communities and nations to experience peace, safety and harmony.",
  },
];

const prayerServices = [
  "Daily personal prayer support.",
  "Online prayer support through Google Meet and Zoom.",
  "Phone-call prayer support.",
  "WhatsApp prayer support.",
  "Special healing, deliverance and anointing prayers.",
  "Baby Blessing prayer for childless families.",
  "Family blessing and peace prayers.",
  "Fasting prayer meetings.",
  "Spiritual counselling and biblical guidance.",
  "Prayer for divine comfort, hope and strength.",
];

const bibleVerses = [
  {
    reference: "Jeremiah 33:3",
    text: "Call unto me, and I will answer thee, and shew thee great and mighty things, which thou knowest not.",
  },
  {
    reference: "Psalm 50:15",
    text: "And call upon me in the day of trouble: I will deliver thee, and thou shalt glorify me.",
  },
  {
    reference: "James 5:14–15",
    text: "Is any sick among you? let him call for the elders of the church; and let them pray over him, anointing him with oil in the name of the Lord: And the prayer of faith shall save the sick, and the Lord shall raise him up; and if he have committed sins, they shall be forgiven him.",
  },
  {
    reference: "Psalm 34:17",
    text: "The righteous cry, and the LORD heareth, and delivereth them out of all their troubles.",
  },
  {
    reference: "Isaiah 41:10",
    text: "Fear thou not; for I am with thee: be not dismayed; for I am thy God: I will strengthen thee; yea, I will help thee; yea, I will uphold thee with the right hand of my righteousness.",
  },
  {
    reference: "Matthew 18:19–20",
    text: "Again I say unto you, That if two of you shall agree on earth as touching any thing that they shall ask, it shall be done for them of my Father which is in heaven. For where two or three are gathered together in my name, there am I in the midst of them.",
  },
  {
    reference: "1 John 5:14",
    text: "And this is the confidence that we have in him, that, if we ask any thing according to his will, he heareth us:",
  },
  {
    reference: "Philippians 4:6–7",
    text: "Be careful for nothing; but in every thing by prayer and supplication with thanksgiving let your requests be made known unto God. And the peace of God, which passeth all understanding, shall keep your hearts and minds through Christ Jesus.",
  },
];

function PrayerContactNumbers({ type = "phone" }) {
  const isWhatsApp = type === "whatsapp";

  return (
    <div className="prayer-tower-contact-card">
      <div className="prayer-tower-contact-icon">
        {isWhatsApp ? <MessageCircle /> : <Phone />}
      </div>

      <div className="prayer-tower-contact-info">
        <h3>
          {isWhatsApp ? "24/7 WhatsApp Prayer Support" : "24/7 Prayer Helpline"}
        </h3>
        <p>
          {isWhatsApp
            ? "Send us your prayer request through WhatsApp."
            : "Call us and share your prayer needs with our ministry."}
        </p>

        <div className="prayer-tower-number-list">
          {phoneNumbers.map((number) => (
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
              {number}
              <ArrowRight size={15} />
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function PrayerTower() {
  return (
    <>
      <SEO
        title="Online Prayer Tower India"
        description="Connect with GOD'S FAMILY INDIA Online Prayer Tower for prayer support, intercession, spiritual encouragement and family prayers."
        path="/prayer-tower"
      />
      <SEO
        title="Submit a Prayer Request"
        description="Share your prayer requests with GOD'S FAMILY INDIA. Our ministry is here to pray with you and support you through faith."
        path="/prayer-request"
      />
      <main className="prayer-tower-page">
        {/* HERO */}
        <section className="prayer-tower-hero">
          <div className="prayer-tower-hero-overlay" />

          <div className="prayer-tower-hero-content">
            <span className="prayer-tower-eyebrow">
              A HOUSE OF PRAYER AND FAITH
            </span>

            <h1>GOD’S FAMILY PRAYER TOWER</h1>

            <p>
              A House of Prayer, Faith, Love, Hope and Spiritual Encouragement
            </p>

            <div className="prayer-tower-hero-verse">
              <Quote size={22} />
              <span>
                “My house shall be called the house of prayer.”
                <strong> Matthew 21:13 (KJV)</strong>
              </span>
            </div>
          </div>
        </section>

        {/* WELCOME */}
        <section className="prayer-tower-welcome section-padding">
          <div className="prayer-tower-welcome-inner">
            <div className="prayer-tower-welcome-label">
              <Church size={19} />
              WELCOME TO GOD’S FAMILY PRAYER TOWER
            </div>

            <div className="prayer-tower-welcome-heading">
              <h2>
                A Place Where Every Heart Is
                <span> Remembered in Prayer</span>
              </h2>
              <div className="prayer-tower-gold-line" />
            </div>

            <div className="prayer-tower-welcome-copy">
              <p>Dear and beloved brothers and sisters,</p>

              <p>
                With hearts filled with love, faith and compassion, we warmly
                welcome you to GOD’S FAMILY PRAYER TOWER, a ministry dedicated
                to praying for individuals and families throughout the world.
              </p>

              <p>
                Prayer is a powerful expression of our faith and dependence upon
                Almighty God. It is through prayer that we bring our worries,
                sorrows, sicknesses, family difficulties, fears and deepest
                desires before our Heavenly Father. In times of suffering,
                prayer gives us hope; in times of weakness, it encourages us;
                and in times of uncertainty, it reminds us to trust in God's
                wisdom and guidance.
              </p>

              <p>
                GOD’S FAMILY PRAYER TOWER is established with a burden to pray
                for the suffering, broken-hearted, helpless, needy and
                distressed people and families of the world, without any
                distinction of caste, creed, colour, language, nationality or
                religion.
              </p>

              <p>
                Our desire is to share God's truth, love, care, compassion and
                salvation with everyone through prayer, spiritual counselling
                and the life-changing message of Jesus Christ.
              </p>
            </div>
          </div>
        </section>

        {/* PRAYER CATEGORIES */}
        <section className="prayer-tower-categories section-padding">
          <div className="prayer-tower-section-heading">
            <span>STANDING WITH YOU IN PRAYER</span>
            <h2>Our Prayer Ministry</h2>
            <p>
              We offer prayer support and spiritual encouragement for people
              experiencing different kinds of difficulties and challenges.
            </p>
          </div>

          <div className="prayer-tower-category-grid">
            {prayerCategories.map((item, index) => {
              const Icon = item.icon;

              return (
                <article
                  className="prayer-tower-category-card"
                  key={item.title}
                >
                  <div className="prayer-tower-category-top">
                    <span className="prayer-tower-category-number">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div className="prayer-tower-category-icon">
                      <Icon size={25} />
                    </div>
                  </div>

                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </article>
              );
            })}
          </div>
        </section>

        {/* CONTACT SUPPORT */}
        <section className="prayer-tower-contact-section section-padding">
          <div className="prayer-tower-section-heading">
            <span>WE ARE HERE TO PRAY WITH YOU</span>
            <h2>24/7 Prayer Support</h2>
            <p>
              You are welcome to contact our prayer ministry whenever you need
              prayer, encouragement or spiritual support.
            </p>
          </div>

          <div className="prayer-tower-contact-grid">
            <PrayerContactNumbers type="phone" />
            <PrayerContactNumbers type="whatsapp" />
          </div>
        </section>

        {/* PRAYER SERVICES */}
        <section className="prayer-tower-services section-padding">
          <div className="prayer-tower-services-intro">
            <span>HOW WE SERVE</span>
            <h2>Our Prayer Support Services</h2>
            <p>
              GOD’S FAMILY PRAYER TOWER seeks to provide the following prayer
              services:
            </p>
          </div>

          <div className="prayer-tower-services-content">
            {prayerServices.map((service, index) => (
              <div className="prayer-tower-service-item" key={service}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <p>{service}</p>
              </div>
            ))}
          </div>

          <div className="prayer-tower-services-note">
            <HeartHandshake size={27} />
            <p>
              We welcome your prayer requests and encourage you to share your
              difficulties with us. Our ministry will prayerfully stand with you
              and encourage you through the promises of God’s Word. Prayer is
              offered with love and compassion; it does not replace medical
              treatment or other professional assistance when needed.
            </p>
          </div>
        </section>

        {/* HEARTFELT APPEAL */}
        <section className="prayer-tower-appeal section-padding">
          <div className="prayer-tower-appeal-inner">
            <div className="prayer-tower-appeal-icon">
              <Heart size={35} />
            </div>

            <span>OUR HEARTFELT APPEAL</span>
            <h2>You Are Not Alone. We Are Here to Pray With You.</h2>

            <p>
              Dear beloved friends, if you or any member of your family is
              suffering from sickness, chronic disease, childlessness, family
              disputes, divorce, separation, financial difficulties, spiritual
              struggles or any other painful situation, please do not hesitate
              to contact GOD’S FAMILY PRAYER TOWER.
            </p>

            <p>
              Whatever your situation may be, you are welcome to share your
              prayer request. We believe that every individual deserves love,
              care, compassion and encouragement.
            </p>

            <p>
              Let us pray for one another, strengthen one another and encourage
              one another in faith. May the peace, love and grace of our Lord
              Jesus Christ comfort your heart and guide your family.
            </p>

            <div className="prayer-tower-appeal-contact">
              <PrayerContactNumbers type="phone" />
              <PrayerContactNumbers type="whatsapp" />
            </div>
          </div>
        </section>

        {/* BIBLE VERSES */}
        <section className="prayer-tower-bible section-padding">
          <div className="prayer-tower-section-heading">
            <span>THE PROMISES OF GOD’S WORD</span>
            <h2>Biblical Foundation – God Hears Our Prayers</h2>
            <p>Be encouraged by these promises from the Holy Bible.</p>
          </div>

          <div className="prayer-tower-bible-grid">
            {bibleVerses.map((verse, index) => (
              <article
                className="prayer-tower-bible-card"
                key={verse.reference}
              >
                <div className="prayer-tower-bible-number">
                  {String(index + 1).padStart(2, "0")}
                </div>

                <BookOpen size={23} />

                <h3>{verse.reference} (KJV)</h3>
                <p>“{verse.text}”</p>
              </article>
            ))}
          </div>
        </section>

        {/* CONTACT ADDRESS */}
        <section className="prayer-tower-address-section section-padding">
          <div className="prayer-tower-address-content">
            <span>WE WOULD LOVE TO HEAR FROM YOU</span>
            <h2>Contact GOD’S FAMILY PRAYER TOWER</h2>

            <div className="prayer-tower-address-details">
              <MapPin size={25} />
              <div>
                <h3>GOD’S FAMILY PRAYER TOWER</h3>
                <p>
                  Indira Super Specialty Hospital, Silk Mill,
                  <br />
                  Near Millennium Plaza and Rangalaya Hotel,
                  <br />
                  Katpadi Road, Vellore – 632007,
                  <br />
                  Tamil Nadu, India.
                </p>
              </div>
            </div>

            <div className="prayer-tower-address-details">
              <Phone size={24} />
              <div>
                <h3>Prayer Helpline / WhatsApp Numbers</h3>
                {phoneNumbers.map((number) => (
                  <a href={`tel:${number}`} key={number}>
                    {number}
                  </a>
                ))}
              </div>
            </div>

            <div className="prayer-tower-address-details">
              <Mail size={24} />
              <div>
                <h3>Email</h3>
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

        {/* SUPPORT MINISTRY */}
        <section className="prayer-tower-support section-padding">
          <div className="prayer-tower-support-icon">
            <HandHelping size={36} />
          </div>

          <span>SUPPORT THE PRAYER MINISTRY</span>
          <h2>Join Hands With GOD’S FAMILY PRAYER TOWER</h2>

          <p>
            We warmly invite prayer partners, volunteers and people of goodwill
            to join hands with GOD’S FAMILY PRAYER TOWER. Your prayers,
            encouragement, voluntary service and cheerful contributions will
            help us continue reaching and praying for suffering individuals and
            families.
          </p>

          <p>
            Those who wish to support this ministry may offer voluntary
            donations according to their willingness and ability. Every
            contribution is appreciated and will help strengthen the ministry's
            work.
          </p>
        </section>

        {/* CLOSING */}
        <section className="prayer-tower-closing">
          <div className="prayer-tower-closing-content">
            <Quote size={32} />

            <h2>LET US PRAY TOGETHER!</h2>
            <h3>GOD’S FAMILY – THE UNIVERSAL FAMILY</h3>

            <p className="prayer-tower-closing-motto">
              “Serving God by Serving His People.”
            </p>

            <p className="prayer-tower-closing-statement">
              WE LOVE, WE CARE, WE SHARE AND WE PRAY FOR THE FAMILIES OF THE
              WORLD.
            </p>

            <div className="prayer-tower-closing-divider" />

            <strong>Pastor P. R. Pani</strong>
            <span>Founder and President</span>
            <span>GOD’S FAMILY – The universal Family</span>
          </div>
        </section>
      </main>
    </>
  );
}
