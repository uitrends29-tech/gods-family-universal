
import {
  ArrowRight,
  Heart,
  HeartHandshake,
  Home,
  Users,
  Baby,
  HeartPulse,
  Wallet,
  BriefcaseBusiness,
  ShieldCheck,
  Cross,
  BookOpen,
  MessageCircle,
  HandHeart,
  Sparkles,
  Church,
  Mail,
} from "lucide-react";
import "../../styles/pages/blessings/family-blessing-page.css";
import YouTubeMedia from "../../components/common/YouTubeMedia";
import youtubeVideoCategories from "../../data/youtubeVideos";

const familyNumbers = [
  { display: "+91 8754 054789", number: "918754054789" },
  { display: "+91 9677 486631", number: "919677486631" },
  { display: "+91 8124 013328", number: "918124013328" },
  { display: "+91 8754 685724", number: "918754685724" },
];

const familyPrayerAreas = [
  {
    number: "01",
    icon: HeartHandshake,
    title: "MARRIED COUPLES – LOVE AND ONENESS",
    description:
      "We pray for husbands and wives experiencing misunderstandings, disagreements, emotional distance, separation and marital difficulties. We ask God to strengthen their love, patience, faithfulness, forgiveness and commitment to one another.",
  },
  {
    number: "02",
    icon: Users,
    title: "PEACE AND UNITY IN THE FAMILY",
    description:
      "We pray for families experiencing quarrels, arguments, conflicts, bitterness and broken relationships. May God help family members understand one another, forgive one another and live together in love and peace.",
  },
  {
    number: "03",
    icon: Baby,
    title: "BABY BLESSING – GIFT OF CHILD",
    description:
      "We pray for married couples longing for the precious gift of parenthood, asking God to comfort, strengthen and guide them through their journey.",
  },
  {
    number: "04",
    icon: Users,
    title: "CHILDREN'S BLESSINGS AND BRIGHT FUTURE",
    description:
      "We pray for children's health, wisdom, education, good character, spiritual growth, protection and future opportunities.",
  },
  {
    number: "05",
    icon: HeartPulse,
    title: "HEALING AND GOOD HEALTH",
    description:
      "We pray for family members suffering from sickness, chronic diseases, physical weakness and emotional distress. We seek God's comfort, strength and healing, while encouraging families to seek appropriate medical treatment.",
  },
  {
    number: "06",
    icon: Wallet,
    title: "FINANCIAL AND BUSINESS BLESSINGS",
    description:
      "We pray for people facing unemployment, debts, business difficulties and financial struggles. We ask God to grant wisdom, suitable opportunities, strength, provision and guidance in their work and responsibilities.",
  },
  {
    number: "07",
    icon: BriefcaseBusiness,
    title: "JOB AND CAREER BLESSINGS",
    description:
      "We pray for young people and adults seeking employment, career opportunities, professional growth and direction in life.",
  },
  {
    number: "08",
    icon: Cross,
    title: "DELIVERANCE AND SPIRITUAL GROWTH",
    description:
      "We pray for people struggling with fear, harmful habits, addictions, temptation, spiritual discouragement and other difficulties. We ask God to strengthen them in faith and guide them towards freedom, righteousness and a life pleasing to Him.",
  },
  {
    number: "09",
    icon: ShieldCheck,
    title: "FAMILY PROTECTION AND GUIDANCE",
    description:
      "We pray for God's wisdom, protection and guidance in every family decision, journey, relationship and responsibility.",
  },
  {
    number: "10",
    icon: Church,
    title: "SALVATION AND GODLY LIVING",
    description:
      "Above all, we pray that every family may know Jesus Christ, grow in God's Word, walk in faith and experience the transforming power of His love.",
  },
];

const familyScriptures = [
  {
    reference: "Psalm 128:1–2",
    verse:
      "Blessed is every one that feareth the LORD; that walketh in his ways. For thou shalt eat the labour of thine hands: happy shalt thou be, and it shall be well with thee.",
  },
  {
    reference: "Joshua 24:15",
    verse:
      "And if it seem evil unto you to serve the LORD, choose you this day whom ye will serve; whether the gods which your fathers served that were on the other side of the flood, or the gods of the Amorites, in whose land ye dwell: but as for me and my house, we will serve the LORD.",
  },
  {
    reference: "Colossians 3:13–14",
    verse:
      "Forbearing one another, and forgiving one another, if any man have a quarrel against any: even as Christ forgave you, so also do ye. And above all these things put on charity, which is the bond of perfectness.",
  },
  {
    reference: "Ephesians 4:32",
    verse:
      "And be ye kind one to another, tenderhearted, forgiving one another, even as God for Christ's sake hath forgiven you.",
  },
  {
    reference: "Philippians 4:19",
    verse:
      "But my God shall supply all your need according to his riches in glory by Christ Jesus.",
  },
  {
    reference: "Psalm 34:17",
    verse:
      "The righteous cry, and the LORD heareth, and delivereth them out of all their troubles.",
  },
  {
    reference: "3 John 1:2",
    verse:
      "Beloved, I wish above all things that thou mayest prosper and be in health, even as thy soul prospereth.",
  },
  {
    reference: "Jeremiah 33:3",
    verse:
      "Call unto me, and I will answer thee, and shew thee great and mighty things, which thou knowest not.",
  },
  {
    reference: "Matthew 11:28",
    verse:
      "Come unto me, all ye that labour and are heavy laden, and I will give you rest.",
  },
  {
    reference: "Numbers 6:24–26",
    verse:
      "The LORD bless thee, and keep thee: The LORD make his face shine upon thee, and be gracious unto thee: The LORD lift up his countenance upon thee, and give thee peace.",
  },
];

const familySupportOptions = [
  "Marriage and Family Prayer.",
  "Family Peace and Unity Prayer.",
  "Healing and Deliverance Prayer.",
  "Baby Blessing and Children's Prayer.",
  "Financial, Job and Business Prayer.",
  "Fasting Prayer and Spiritual Counselling.",
];

function FamilyWhatsAppLinks({ compact = false }) {
  return (
    <div
      className={`family-whatsapp-list ${
        compact ? "family-whatsapp-compact" : ""
      }`}
    >
      {familyNumbers.map((item) => (
        <a
          key={item.number}
          href={`https://wa.me/${item.number}?text=${encodeURIComponent(
            "Hello GOD'S FAMILY MINISTRY, I would like to share a family prayer request."
          )}`}
          target="_blank"
          rel="noreferrer"
        >
          <MessageCircle size={17} />
          <span>{item.display}</span>
          <ArrowRight size={15} />
        </a>
      ))}
    </div>
  );
}

function FamilyContactCard({ title, description }) {
  return (
    <article className="family-contact-card">
      <div className="family-contact-card-icon">
        <MessageCircle size={25} />
      </div>
      <div className="family-contact-card-content">
        <h3>{title}</h3>
        <p>{description}</p>
        <FamilyWhatsAppLinks compact />
      </div>
    </article>
  );
}

export default function FamilyBlessing() {
  return (
    <main className="family-blessing-page">
      {/* Hero */}
      <section className="family-hero">
        <div className="family-hero-orb family-hero-orb-one" />
        <div className="family-hero-orb family-hero-orb-two" />

        <div className="family-hero-content">
          <span className="family-hero-kicker">
            GOD'S FAMILY MINISTRY · BLESSINGS
          </span>

          <div className="family-hero-icon">
            <Home size={38} strokeWidth={1.5} />
            <Heart className="family-hero-heart" size={19} fill="currentColor" />
          </div>

          <h1>FAMILY BLESSINGS</h1>

          <p className="family-hero-subtitle">
            Special Prayer Ministry for Family Peace, Unity, Healing,
            Deliverance and Abundant Grace
          </p>

          <div className="family-hero-verse">
            <span>“But as for me and my house, we will serve the LORD.”</span>
            <strong>JOSHUA 24:15 (KJV)</strong>
          </div>

          <a href="#family-prayer-contact" className="family-hero-button">
            Share Your Family Prayer Request
            <ArrowRight size={17} />
          </a>
        </div>

        <div className="family-hero-footer">
          <span>LOVE</span>
          <span className="family-hero-footer-dot" />
          <span>UNITY</span>
          <span className="family-hero-footer-dot" />
          <span>PEACE</span>
          <span className="family-hero-footer-dot" />
          <span>FAITH</span>
        </div>
      </section>

      {/* Introduction */}
      <section className="family-introduction">
        <div className="family-intro-container">
          <div className="family-intro-main">
            <span className="family-kicker">THE BLESSING OF FAMILY</span>
            <h2>
              A HAPPY AND PEACEFUL FAMILY IS A PRECIOUS BLESSING FROM GOD!
            </h2>

            <p>
              A family is one of the most precious gifts given by Almighty
              God. It is a place where love should be shared, children should
              be nurtured, parents should be respected, husbands and wives
              should care for one another, and every member should experience
              peace, security and belonging.
            </p>

            <p>
              But sadly, many families today are going through painful and
              difficult situations. Behind many closed doors are tears,
              misunderstandings, broken relationships, financial struggles,
              sickness, loneliness, fear and silent suffering.
            </p>

            <p>
              Some husbands and wives are experiencing constant quarrels and
              misunderstandings. Some families are facing separation, divorce
              or broken relationships. Some parents are worried about their
              children's future. Some households are struggling with
              unemployment, debts, business losses and financial difficulties.
              Some families are facing serious illnesses, addictions, harmful
              habits, spiritual struggles and other painful circumstances.
            </p>

            <p>
              Many people smile in public while carrying heavy burdens in
              their hearts. Some families have lost their peace, love and
              unity. Others are desperately praying for restoration, healing,
              forgiveness and a new beginning.
            </p>

            <p>
              Dear beloved brothers and sisters, no family should have to face
              its struggles without hope. God invites us to seek Him, trust
              Him and bring our burdens before Him.
            </p>

            <p>
              At GOD’S FAMILY MINISTRY, we have a special FAMILY BLESSINGS
              PRAYER MINISTRY dedicated to praying for families experiencing
              different kinds of problems and difficulties. Through personal
              intercession, family prayer meetings, fasting prayers, Biblical
              encouragement and spiritual counselling, we seek God's guidance,
              mercy, peace and restoration for families.
            </p>
          </div>

          <aside className="family-intro-aside">
            <div className="family-home-illustration">
              <div className="family-house-roof" />
              <div className="family-house-body">
                <Home size={69} strokeWidth={1.1} />
                <Heart size={28} fill="currentColor" />
              </div>
              <Sparkles className="family-house-sparkle family-house-sparkle-one" />
              <Sparkles className="family-house-sparkle family-house-sparkle-two" />
            </div>
            <span className="family-aside-label">A HOME BUILT ON LOVE</span>
            <h3>Let Every Home Be Filled With God's Peace</h3>
            <p>
              A place of love, forgiveness, understanding, prayer and unity.
            </p>
            <div className="family-aside-verse">
              “As for me and my house, we will serve the LORD.”
            </div>
          </aside>
        </div>
      </section>

      {/* Prayer contact */}
      <section
        className="family-contact-section"
        id="family-prayer-contact"
      >
        <div className="family-container">
          <div className="family-section-heading">
            <span className="family-kicker">WE ARE READY TO PRAY WITH YOU</span>
            <h2>FAMILY BLESSINGS PRAYER CONTACT</h2>
            <p>
              You are welcome to share your family's needs with GOD’S FAMILY
              MINISTRY. We will lovingly pray with you.
            </p>
          </div>

          <div className="family-contact-grid">
            <FamilyContactCard
              title="FAMILY BLESSINGS PRAYER CONTACT NUMBER"
              description="Connect with our ministry through WhatsApp and share your family prayer request."
            />
            <FamilyContactCard
              title="FAMILY BLESSINGS PRAYER PHONE NUMBER"
              description="Reach our prayer ministry using the WhatsApp contact numbers below."
            />
          </div>
        </div>
      </section>

      {/* Prayer areas */}
      <section className="family-prayer-areas">
        <div className="family-container">
          <div className="family-section-heading family-prayer-heading">
            <span className="family-kicker">PERSONAL INTERCESSION · FAMILY PRAYERS</span>
            <h2>OUR SPECIAL PRAYERS FOR EVERY FAMILY</h2>
            <p>
              We bring the needs of families before Almighty God and pray for
              His guidance, mercy, healing, peace and restoration.
            </p>
          </div>

          <div className="family-prayer-layout">
            <div className="family-prayer-side">
              <div className="family-prayer-side-icon">
                <HandHeart size={40} />
              </div>
              <span>OUR PRAYER COMMITMENT</span>
              <h3>Every Family Matters</h3>
              <p>
                Whatever your family is facing, you can bring your burdens
                before God in prayer. We are here to stand with you in faith.
              </p>
              <a href="#family-final-contact">
                Contact Our Ministry <ArrowRight size={16} />
              </a>
            </div>

            <div className="family-prayer-list">
              {familyPrayerAreas.map((item) => {
                const Icon = item.icon;

                return (
                  <article className="family-prayer-item" key={item.number}>
                    <div className="family-prayer-item-number">
                      {item.number}
                    </div>
                    <div className="family-prayer-item-icon">
                      <Icon size={24} strokeWidth={1.7} />
                    </div>
                    <div className="family-prayer-item-content">
                      <h3>{item.title}</h3>
                      <p>{item.description}</p>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Contact band */}
      <section className="family-whatsapp-band">
        <div className="family-container family-whatsapp-band-inner">
          <div>
            <span className="family-kicker">WE WELCOME YOUR PRAYER REQUEST</span>
            <h2>FAMILY BLESSINGS PRAYER MOBILE NUMBER</h2>
            <p>Connect with us through WhatsApp.</p>
          </div>
          <FamilyWhatsAppLinks />
        </div>
      </section>

      <section className="family-whatsapp-band family-whatsapp-band-light">
        <div className="family-container family-whatsapp-band-inner">
          <div>
            <span className="family-kicker">STAY CONNECTED IN PRAYER</span>
            <h2>FAMILY BLESSINGS PRAYER WHATSAPP NUMBER</h2>
            <p>Share your family's needs with our prayer ministry.</p>
          </div>
          <FamilyWhatsAppLinks />
        </div>
      </section>

      {/* Bible verses */}
      <section className="family-scriptures">
        <div className="family-container">
          <div className="family-section-heading">
            <span className="family-kicker">GOD'S PROMISES FOR EVERY HOME</span>
            <h2>BIBLE VERSES FOR FAMILY BLESSINGS</h2>
            <p>
              Let the Word of God bring encouragement, wisdom and hope to
              every family.
            </p>
          </div>

          <div className="family-scripture-grid">
            {familyScriptures.map((item, index) => (
              <article className="family-scripture-card" key={item.reference}>
                <div className="family-scripture-card-top">
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <BookOpen size={21} />
                </div>
                <h3>{item.reference}</h3>
                <p>“{item.verse}”</p>
                <span className="family-scripture-kjv">HOLY BIBLE · KJV</span>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Family encouragement */}
      <section className="family-hope-section">
        <div className="family-container family-hope-inner">
          <div className="family-hope-icon">
            <HeartHandshake size={43} />
          </div>
          <div className="family-hope-content">
            <span className="family-kicker">A MESSAGE OF HOPE</span>
            <h2>DEAR FAMILIES, DO NOT LOSE HOPE!</h2>

            <p>
              Dear brothers, sisters, husbands, wives and parents, whatever
              problems your family may be facing today, remember that you can
              bring every burden before God in prayer.
            </p>

            <p>
              Do not allow anger, bitterness, misunderstanding or
              disappointment to destroy the love and unity within your home.
              Seek forgiveness, practise patience, communicate with love and
              encourage one another. When necessary, seek wise pastoral,
              professional or medical guidance.
            </p>

            <p>
              We warmly invite you to contact GOD’S FAMILY MINISTRY. Share
              your family prayer requests with us, and we will lovingly pray
              with you through personal intercession, family prayers and
              fasting prayer programmes.
            </p>

            <p>
              We are thankful for the many individuals and families who
              contact our ministry and share testimonies of comfort,
              encouragement, healing and positive changes they believe they
              have experienced through prayer. We give all glory to Almighty
              God and continue to pray for everyone who seeks His help.
            </p>
          </div>
          
           </div>
      </section>

      
      {/* Final prayer support */}
      <section className="family-final-contact" id="family-final-contact">
        <div className="family-container">
          <div className="family-final-heading">
            <span className="family-kicker">GOD'S FAMILY MINISTRY</span>
            <h2>CONTACT GOD’S FAMILY – FAMILY PRAYER SUPPORT</h2>
            <p>WhatsApp Prayer Numbers:</p>
          </div>

          <FamilyWhatsAppLinks />
          

          <div className="family-support-options">
            <h3>You may contact us for:</h3>
            <div className="family-support-grid">
              {familySupportOptions.map((item, index) => (
                <div className="family-support-item" key={item}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <Heart size={18} />
                  <p>{item}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="family-ministry-signature">
            <HeartHandshake size={33} />
            <h3>GOD’S FAMILY MINISTRY</h3>
            <p>Serving God by Serving His People</p>
          </div>
        </div>
      </section>

      {/* Closing */}
      <section className="family-closing">
        <div className="family-closing-inner">
          <div className="family-closing-icon">
            <Home size={34} />
          </div>
          <h2>
            WE LOVE, WE CARE, WE SHARE AND WE PRAY FOR THE FAMILIES OF THE
            WORLD.
          </h2>
          <div className="family-closing-divider" />
          <p>
            May every troubled home experience God's comfort, every broken
            relationship find a path towards healing, every discouraged heart
            receive renewed hope, and every family grow in love, faith,
            forgiveness and peace.
          </p>
          <p className="family-closing-last">
            Let us pray together and trust in the abundant grace of Almighty
            God!
          </p>
          <span className="family-closing-amen">AMEN</span>
        </div>
        <YouTubeMedia
          categories={youtubeVideoCategories.filter((category) =>
            ["googleMeetRecordings"].includes(category.id),
          )}
          title="Our Ministry Videos"
          type="videos"
          limit={3}
        />

      </section>
    </main>
  );
}
