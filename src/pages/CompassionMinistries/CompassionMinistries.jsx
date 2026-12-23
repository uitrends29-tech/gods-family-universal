import {
  Heart,
  Users,
  Eye,
  Accessibility,
  HandHeart,
  Home,
  Baby,
  Stethoscope,
  ShieldCheck,
  BookOpen,
  HeartHandshake,
  Phone,
  Mail,
  ArrowRight,
  CheckCircle,
  Gift,
  HandHelping,
} from "lucide-react";

import "../../styles/pages/compassion-ministries/love-and-compassion-page.css";
import SEO from "../../components/common/SEO";
import CombinedMinistryImages from "../Gallery/CombinedMinistryImages";

const whatsappNumbers = [
  { display: "+91 8754054789", number: "918754054789" },
  { display: "+91 9677486631", number: "919677486631" },
  { display: "+91 8124013328", number: "918124013328" },
  { display: "+91 8754685724", number: "918754685724" },
];

const missionPoints = [
  "Show Christian love and compassion to people who are suffering.",
  "Extend support to poor, needy and destitute families.",
  "Encourage and assist blind and physically disabled individuals.",
  "Reach out to people affected by leprosy and other serious illnesses.",
  "Support widows, orphans and children from disadvantaged families.",
  "Help homeless people and those struggling to meet basic necessities.",
  "Encourage people who are lonely, rejected or emotionally distressed.",
  "Visit and pray for people in hospitals and other care institutions, wherever permitted.",
  "Provide spiritual encouragement and counselling to families facing difficulties.",
  "Promote kindness, generosity, dignity, equality and respect for every human being.",
  "Encourage volunteers, prayer partners and supporters to participate in compassionate service.",
  "Share the love and hope of Jesus Christ with people from all walks of life.",
];

const serviceAreas = [
  {
    number: "01",
    title: "Ministry to the Blind and Visually Impaired",
    icon: Eye,
    description:
      "People living with visual impairment may face many difficulties in their daily lives. Some need encouragement, companionship and assistance with essential needs.",
    detail:
      "We seek to reach out to blind and visually impaired individuals with love, prayer, encouragement and practical support wherever possible. Our desire is to remind them that they are valuable, loved and never forgotten by God.",
  },
  {
    number: "02",
    title: "Ministry to Persons with Physical Disabilities",
    icon: Accessibility,
    description:
      "Physical disability should never become a reason for discrimination, rejection or neglect.",
    detail:
      "We seek to encourage and support persons with disabilities and their families by showing kindness, offering prayer and helping address practical needs wherever resources permit. We believe every person deserves dignity, respect, inclusion and equal opportunities.",
  },
  {
    number: "03",
    title: "Ministry to People Affected by Leprosy",
    icon: HandHeart,
    description:
      "People affected by leprosy have often experienced discrimination, isolation and social rejection.",
    detail:
      "Inspired by the compassion of Jesus Christ, we desire to reach out to these individuals and their families with love, respect, prayer and appropriate assistance. Our prayer is that they may experience acceptance, encouragement and the assurance that they are precious in God's sight.",
  },
  {
    number: "04",
    title: "Ministry to Widows",
    icon: Heart,
    description:
      "Many widows face financial hardship, loneliness, family difficulties and uncertainty about their future.",
    detail:
      "We seek to encourage widows through prayer, emotional support, spiritual counselling and practical assistance wherever possible. We desire to remind them that God cares for them and that they are not forgotten.",
  },
  {
    number: "05",
    title: "Ministry to Orphans and Vulnerable Children",
    icon: Baby,
    description:
      "Every child deserves love, protection, education, care and opportunities to grow.",
    detail:
      "We desire to encourage and support orphaned and vulnerable children, including children from families experiencing extreme poverty and difficult circumstances. Our efforts may include prayer, educational encouragement, essential supplies and other appropriate assistance, depending on available resources and safeguarding arrangements.",
  },
  {
    number: "06",
    title: "Ministry to Poor and Destitute Families",
    icon: Home,
    description:
      "Many families struggle to obtain basic necessities such as food, clothing, shelter, education and medical care.",
    detail:
      "We seek to identify opportunities to support poor and destitute families through compassionate outreach, prayer, encouragement and practical assistance wherever possible.",
  },
  {
    number: "07",
    title: "Ministry to the Sick and Hospitalised",
    icon: Stethoscope,
    description:
      "Sickness can bring physical pain, emotional distress, financial pressure and uncertainty to individuals and their families.",
    detail:
      "We desire to visit and pray for sick people, wherever permitted, offering encouragement and the comforting message of God's love. We also encourage them to receive appropriate medical treatment and professional healthcare.",
  },
  {
    number: "08",
    title: "Ministry to Homeless and Neglected People",
    icon: HandHelping,
    description:
      "Some people live without secure shelter, family support or access to basic necessities.",
    detail:
      "We desire to reach out to such individuals with dignity and compassion. Where resources and opportunities permit, we seek to encourage assistance through food, clothing, essential supplies, prayer and referrals to appropriate support services.",
  },
  {
    number: "09",
    title: "Ministry to Children from Disadvantaged Families",
    icon: BookOpen,
    description:
      "Children from extremely poor families may face difficulties in obtaining education, nutritious food, clothing and other basic necessities.",
    detail:
      "We desire to encourage their education and well-being through appropriate assistance and support, wherever possible.",
  },
  {
    number: "10",
    title: "Ministry to Families in Crisis",
    icon: HeartHandshake,
    description:
      "Family difficulties, separation, financial problems, unemployment, bereavement, sickness and other painful circumstances can leave families feeling helpless.",
    detail:
      "We seek to encourage such families through prayer, compassionate listening, spiritual guidance and appropriate referrals or practical support wherever possible.",
  },
];

const principles = [
  {
    title: "Love without discrimination",
    description:
      "We respect every person regardless of religion, community, language, caste, financial status or social background.",
  },
  {
    title: "Dignity and respect",
    description:
      "We do not humiliate, exploit or shame anyone receiving assistance.",
  },
  {
    title: "Voluntary service",
    description: "We encourage people to serve others willingly and joyfully.",
  },
  {
    title: "Responsible assistance",
    description:
      "We seek to understand genuine needs and provide appropriate help according to available resources.",
  },
  {
    title: "Prayer and encouragement",
    description: "We offer spiritual support to those who welcome it.",
  },
  {
    title: "Transparency and accountability",
    description:
      "Contributions and ministry resources should be handled responsibly.",
  },
  {
    title: "Protection of vulnerable people",
    description:
      "We respect privacy, personal boundaries and appropriate safeguarding practices, especially when serving children and vulnerable adults.",
  },
];

const verses = [
  {
    reference: "Matthew 25:40",
    text: "And the King shall answer and say unto them, Verily I say unto you, Inasmuch as ye have done it unto one of the least of these my brethren, ye have done it unto me.",
  },
  {
    reference: "1 John 3:17",
    text: "But whoso hath this world's good, and seeth his brother have need, and shutteth up his bowels of compassion from him, how dwelleth the love of God in him?",
  },
  {
    reference: "1 John 3:18",
    text: "My little children, let us not love in word, neither in tongue; but in deed and in truth.",
  },
  {
    reference: "Galatians 6:2",
    text: "Bear ye one another's burdens, and so fulfil the law of Christ.",
  },
  {
    reference: "Proverbs 19:17",
    text: "He that hath pity upon the poor lendeth unto the LORD; and that which he hath given will he pay him again.",
  },
  {
    reference: "Hebrews 13:16",
    text: "But to do good and to communicate forget not: for with such sacrifices God is well pleased.",
  },
  {
    reference: "James 2:15",
    text: "If a brother or sister be naked, and destitute of daily food,",
  },
  {
    reference: "James 2:16",
    text: "And one of you say unto them, Depart in peace, be ye warmed and filled; notwithstanding ye give them not those things which are needful to the body; what doth it profit?",
  },
  {
    reference: "Colossians 3:12",
    text: "Put on therefore, as the elect of God, holy and beloved, bowels of mercies, kindness, humbleness of mind, meekness, longsuffering;",
  },
  {
    reference: "Luke 6:36",
    text: "Be ye therefore merciful, as your Father also is merciful.",
  },
];

const participation = [
  "Praying for poor, needy, sick and disadvantaged people.",
  "Volunteering in compassionate outreach programmes.",
  "Supporting vulnerable children and disadvantaged families.",
  "Helping blind and physically disabled individuals.",
  "Extending support to widows and orphaned children.",
  "Contributing food, clothing and essential supplies where needed.",
  "Visiting lonely and neglected people, with appropriate permission.",
  "Sharing information about genuine needs and opportunities to help.",
  "Making voluntary financial contributions towards compassionate activities.",
  "Encouraging others to become part of this mission of love and service.",
];

const supportAreas = [
  "Food and essential supplies for needy families.",
  "Clothing and basic necessities for disadvantaged people.",
  "Educational support for vulnerable children.",
  "Assistance and encouragement for widows and orphaned children.",
  "Outreach to blind and physically disabled individuals.",
  "Support for people affected by leprosy.",
  "Visits and compassionate care for sick and lonely people.",
  "Other genuine humanitarian and ministry needs.",
];

function WhatsAppLinks({ compact = false }) {
  return (
    <div
      className={
        compact
          ? "compassion-whatsapp-list compact"
          : "compassion-whatsapp-list"
      }
    >
      {whatsappNumbers.map((contact) => (
        <a
          key={contact.number}
          href={`https://wa.me/${contact.number}`}
          target="_blank"
          rel="noreferrer"
          className="compassion-whatsapp-link"
        >
          <Phone size={16} />
          <span>{contact.display}</span>
          <ArrowRight size={15} />
        </a>
      ))}
    </div>
  );
}

function CompassionHeading({ eyebrow, title, description }) {
  return (
    <div className="compassion-section-heading">
      {eyebrow && <span className="compassion-eyebrow">{eyebrow}</span>}
      <h2>{title}</h2>
      {description && <p>{description}</p>}
      <span className="compassion-heading-line" />
    </div>
  );
}

export default function LoveAndCompassion() {
  return (
    <>
      <SEO
        title="Compassion Ministries"
        description="Discover the compassion ministries of GOD'S FAMILY INDIA, serving people in need through love, care, prayer and practical support."
        path="/compassion-ministries"
      />
      <main className="compassion-page">
        {/* HERO */}
        <section className="compassion-hero">
          <div className="compassion-hero-pattern" />
          <div className="compassion-hero-inner">
            <div className="compassion-hero-content">
              <span className="compassion-hero-label">
                GOD'S FAMILY · COMPASSION MINISTRIES
              </span>

              <h1>LOVE AND COMPASSION MINISTRY</h1>

              <p className="compassion-hero-subtitle">
                Sharing the Love of Jesus Christ Through Love, Care, Kindness
                and Compassion
              </p>

              <div className="compassion-hero-verse">
                <span className="compassion-quote-mark">“</span>
                <p>
                  And the King shall answer and say unto them, Verily I say unto
                  you, inasmuch as ye have done it unto one of the least of
                  these my brethren, ye have done it unto me.
                </p>
                <strong>MATTHEW 25:40 (KJV)</strong>
              </div>

              <a
                href="#compassion-introduction"
                className="compassion-hero-button"
              >
                Discover Our Ministry <ArrowRight size={17} />
              </a>
            </div>

            <div className="compassion-hero-art">
              <div className="compassion-art-circle compassion-art-circle-one" />
              <div className="compassion-art-circle compassion-art-circle-two" />
              <div className="compassion-heart-emblem">
                <Heart size={86} strokeWidth={1.2} />
                <HandHeart size={46} strokeWidth={1.4} />
              </div>
              <span className="compassion-art-caption">
                LOVE · CARE · SERVE
              </span>
              <span className="compassion-art-small">
                Every person is precious
              </span>
            </div>
          </div>
          <div className="compassion-hero-bottom">
            <span>LOVE</span>
            <span>COMPASSION</span>
            <span>KINDNESS</span>
            <span>HUMANITY</span>
          </div>
        </section>

        {/* INTRODUCTION */}
        <section
          className="compassion-introduction"
          id="compassion-introduction"
        >
          <div className="compassion-intro-aside">
            <span className="compassion-intro-number">01</span>
            <div className="compassion-intro-icon">
              <Heart size={54} strokeWidth={1.3} />
            </div>
            <p>Love is best expressed through sincere actions.</p>
            <span className="compassion-intro-aside-line" />
          </div>

          <div className="compassion-intro-content">
            <span className="compassion-eyebrow">A HEART FOR HUMANITY</span>
            <h2>Sharing God's Love Through Compassionate Service</h2>

            <p>
              The love of God is the greatest gift humanity has ever received.
              Through Jesus Christ, we understand the true meaning of love,
              sacrifice, kindness, forgiveness and compassion. He reached out to
              the poor, comforted the suffering, healed the sick, welcomed the
              rejected and showed mercy to those who were forgotten by society.
            </p>

            <p>
              Inspired by the life and teachings of our Lord Jesus Christ, GOD'S
              FAMILY LOVE AND COMPASSION MINISTRY seeks to extend a helping hand
              to people who are suffering, neglected, disadvantaged and in need
              of love and support.
            </p>

            <p>
              We believe that every human being is precious in the sight of God,
              regardless of their financial condition, physical abilities,
              social background, age or circumstances.
            </p>

            <p>
              There are people around us who are struggling silently with
              poverty, hunger, sickness, disability, loneliness, homelessness,
              family difficulties and many other hardships. Some have no one to
              care for them, while others have lost hope because of repeated
              suffering and rejection.
            </p>

            <p>
              Our desire is to reach out to such people with love, prayer,
              encouragement, practical assistance and the comforting message of
              Jesus Christ.
            </p>

            <p className="compassion-intro-highlight">
              We believe that true Christian love must be expressed not only
              through words but also through sincere actions.
            </p>
          </div>
        </section>

        {/* VISION */}
        <section className="compassion-vision">
          <div className="compassion-vision-inner">
            <div className="compassion-vision-icon">
              <HeartHandshake size={48} />
            </div>
            <div>
              <span className="compassion-eyebrow">OUR VISION</span>
              <h2>A Society Where No One Is Forgotten</h2>
              <p>
                Our vision is to create a loving, caring and compassionate
                society where people in need are not forgotten, vulnerable
                families receive encouragement and every individual is treated
                with dignity, kindness and respect.
              </p>
              <p>
                We desire to become instruments of God's love by serving
                suffering humanity and bringing hope to those who are facing
                difficult circumstances.
              </p>
            </div>
          </div>
        </section>

        {/* MISSION */}
        <section className="compassion-mission section-padding">
          <div className="compassion-container">
            <CompassionHeading
              eyebrow="OUR PURPOSE"
              title="Our Mission"
              description="Reaching out to needy, helpless, neglected and disadvantaged people and extending appropriate support according to their needs and available resources."
            />

            <div className="compassion-mission-grid">
              {missionPoints.map((point, index) => (
                <div className="compassion-mission-item" key={point}>
                  <span className="compassion-mission-index">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <CheckCircle size={19} />
                  <p>{point}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SPECIAL AREAS */}
        <section className="compassion-services section-padding">
          <div className="compassion-container">
            <CompassionHeading
              eyebrow="WHERE WE SERVE"
              title="Our Special Areas of Service"
              description="We desire to extend kindness, encouragement, prayer and practical assistance to people facing different challenges in life."
            />

            <div className="compassion-services-grid">
              {serviceAreas.map((service) => {
                const Icon = service.icon;

                return (
                  <article
                    className="compassion-service-card"
                    key={service.number}
                  >
                    <div className="compassion-service-card-top">
                      <span className="compassion-service-number">
                        {service.number}
                      </span>
                      <div className="compassion-service-icon">
                        <Icon size={29} strokeWidth={1.6} />
                      </div>
                    </div>

                    <h3>{service.title}</h3>
                    <p>{service.description}</p>
                    <p>{service.detail}</p>
                    <span className="compassion-service-bottom-line" />
                  </article>
                );
              })}
            </div>
          </div>
        </section>
              <CombinedMinistryImages />
        {/* APPROACH */}
        <section className="compassion-approach section-padding">
          <div className="compassion-container">
            <div className="compassion-approach-layout">
              <div className="compassion-approach-intro">
                <span className="compassion-eyebrow">OUR COMMITMENT</span>
                <h2>Our Approach to Compassionate Service</h2>
                <p>
                  We believe that every act of kindness should be performed with
                  sincerity, humility and respect. Therefore, our ministry seeks
                  to follow these important principles:
                </p>
                <div className="compassion-approach-symbol">
                  <HandHeart size={66} strokeWidth={1.2} />
                  <span>Serve with love</span>
                </div>
              </div>

              <div className="compassion-principles">
                {principles.map((principle, index) => (
                  <div className="compassion-principle" key={principle.title}>
                    <span>{String(index + 1).padStart(2, "0")}</span>
                    <div>
                      <h3>{principle.title}</h3>
                      <p>{principle.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="compassion-nonconditional">
              <ShieldCheck size={25} />
              <p>
                We do not make assistance conditional upon participation in
                religious activities, conversion or any religious commitment.
              </p>
            </div>
          </div>
        </section>

        {/* BELIEF */}
        <section className="compassion-belief">
          <div className="compassion-belief-inner">
            <div className="compassion-belief-symbol">
              <Heart size={54} />
            </div>
            <div>
              <span className="compassion-eyebrow">OUR BELIEF</span>
              <h2>Love Must Be Shown Through Actions</h2>
              <p>
                The Bible teaches us that genuine love is demonstrated through
                our actions. A kind word, a helping hand, a comforting prayer, a
                meal for someone who is hungry, clothing for someone in need or
                a visit to a lonely person can bring encouragement and hope.
              </p>
              <p>
                We may not be able to solve every problem or remove every
                difficulty, but we can make a difference in someone's life
                through sincere love and compassionate service.
              </p>
              <p>
                Our desire is to follow the example of Jesus Christ, who taught
                us to love our neighbours and care for those in need.
              </p>
            </div>
          </div>
        </section>

        {/* SCRIPTURES */}
        <section className="compassion-scriptures section-padding">
          <div className="compassion-container">
            <CompassionHeading
              eyebrow="THE WORD OF GOD"
              title="Holy Bible Verses – Love, Mercy and Compassion"
              description="Selected Holy Bible verses from the King James Version (KJV)."
            />

            <div className="compassion-verses-grid">
              {verses.map((verse, index) => (
                <article
                  className="compassion-verse-card"
                  key={verse.reference}
                >
                  <div className="compassion-verse-top">
                    <span>{String(index + 1).padStart(2, "0")}</span>
                    <BookOpen size={20} />
                  </div>
                  <h3>{verse.reference}</h3>
                  <p>“{verse.text}”</p>
                  <span className="compassion-verse-decoration">✦</span>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* JOIN HANDS */}
        <section className="compassion-join section-padding">
          <div className="compassion-container">
            <div className="compassion-join-heading">
              <span className="compassion-eyebrow">
                BECOME A PART OF OUR MISSION
              </span>
              <h2>Join Hands With Us</h2>
              <h3>Become a Part of Our Love and Compassion Ministry</h3>
              <p>Dear Brothers and Sisters in Christ,</p>
              <p>
                There are countless people around us who need someone to care,
                someone to listen, someone to encourage them and someone to
                extend a helping hand.
              </p>
              <p>
                You may not be able to help everyone, but you can make a
                meaningful difference in the life of someone who is suffering.
              </p>
              <p>
                We warmly invite individuals, families, churches, Christian
                organisations, prayer partners, volunteers and generous
                supporters to join hands with GOD'S FAMILY LOVE AND COMPASSION
                MINISTRY.
              </p>
            </div>

            <div className="compassion-join-contact">
              <div className="compassion-join-contact-heading">
                <Phone size={23} />
                <div>
                  <h3>Helping Hand Contact Number</h3>
                  <p>Connect with us through WhatsApp.</p>
                </div>
              </div>
              <WhatsAppLinks />
              <div className="compassion-join-contact-divider" />
              <div className="compassion-join-contact-heading">
                <HandHelping size={23} />
                <div>
                  <h3>Helping Hand Mobile Number</h3>
                  <p>Reach out to our ministry team.</p>
                </div>
              </div>
              <WhatsAppLinks compact />
            </div>

            <div className="compassion-participation">
              <h3>You Can Participate Through</h3>
              <div className="compassion-participation-grid">
                {participation.map((item, index) => (
                  <div className="compassion-participation-item" key={item}>
                    <span>{String(index + 1).padStart(2, "0")}</span>
                    <CheckCircle size={18} />
                    <p>{item}</p>
                  </div>
                ))}
              </div>
            </div>

            <p className="compassion-join-ending">
              Every contribution, whether small or large, can help serve a
              meaningful purpose when offered with sincerity and handled
              responsibly.
            </p>
            <p className="compassion-join-ending">
              Let us not allow anyone to feel forgotten. Let us become a source
              of comfort, encouragement and hope to people who are suffering.
            </p>
          </div>
        </section>

        {/* SUPPORT */}
        <section className="compassion-support section-padding">
          <div className="compassion-container compassion-support-layout">
            <div className="compassion-support-content">
              <span className="compassion-eyebrow">
                YOUR KINDNESS MAKES A DIFFERENCE
              </span>
              <h2>Support Our Love and Compassion Ministry</h2>
              <p>Dear Friends and Well-Wishers,</p>
              <p>
                GOD'S FAMILY has a heartfelt desire to reach out to people who
                are poor, helpless, neglected and suffering.
              </p>
              <p>
                Your prayers, encouragement, voluntary donations and
                participation can help us continue compassionate activities and
                extend appropriate assistance to vulnerable individuals and
                families.
              </p>
              <p>
                All contributions are voluntary and will be used responsibly for
                ministry purposes, according to the needs of the programmes and
                available resources.
              </p>
              <p>
                Your kindness can bring a smile, your generosity can provide
                encouragement and your love can remind someone that they are not
                forgotten.
              </p>
              <a
                href="#compassion-contact"
                className="compassion-support-button"
              >
                Connect With Our Ministry <ArrowRight size={17} />
              </a>
            </div>

            <div className="compassion-support-list-panel">
              <div className="compassion-support-list-heading">
                <Gift size={34} />
                <h3>Your Support May Help Towards</h3>
              </div>
              {supportAreas.map((item) => (
                <div className="compassion-support-item" key={item}>
                  <CheckCircle size={18} />
                  <p>{item}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section
          className="compassion-contact section-padding"
          id="compassion-contact"
        >
          <div className="compassion-container">
            <CompassionHeading
              eyebrow="WE WOULD LOVE TO HEAR FROM YOU"
              title="Contact Us"
              description="Connect with GOD'S FAMILY MINISTRY for compassionate outreach, prayer, volunteering and support."
            />

            <div className="compassion-contact-card">
              <div className="compassion-contact-main">
                <span className="compassion-contact-label">
                  GOD'S FAMILY MINISTRY
                </span>
                <h3>Pastor P. R. Pani</h3>
                <p className="compassion-founder-role">Founder Cum President</p>

                <div className="compassion-contact-group">
                  <h4>
                    <Phone size={18} /> Mobile / WhatsApp
                  </h4>
                  <WhatsAppLinks />
                </div>

                <div className="compassion-contact-group">
                  <h4>
                    <Mail size={18} /> Email
                  </h4>
                  <a href="mailto:godsfamily2000@gmail.com">
                    godsfamily2000@gmail.com
                  </a>
                  <a href="mailto:godsfamily2001@gmail.com">
                    godsfamily2001@gmail.com
                  </a>
                </div>

                <div className="compassion-contact-group">
                  <h4>
                    <ArrowRight size={18} /> Website
                  </h4>
                  <a
                    href="https://www.godsfamily.co.in"
                    target="_blank"
                    rel="noreferrer"
                  >
                    www.godsfamily.co.in
                  </a>
                </div>
              </div>

              <div className="compassion-contact-side">
                <div className="compassion-contact-side-icon">
                  <HeartHandshake size={62} strokeWidth={1.2} />
                </div>
                <span>OUR MOTTO</span>
                <h3>
                  “WE LOVE, WE CARE, WE SHARE AND WE PRAY FOR THE FAMILIES OF
                  THE WORLD.”
                </h3>
                <p>GOD'S FAMILY – SERVING GOD BY SERVING HIS PEOPLE</p>
              </div>
            </div>
          </div>
        </section>

        {/* CLOSING */}
        <section className="compassion-closing">
          <div className="compassion-closing-icon">
            <Heart size={39} />
          </div>
          <h2>
            LET US LOVE THE UNLOVED, CARE FOR THE HELPLESS, SUPPORT THE NEEDY,
            COMFORT THE SUFFERING AND SHARE THE LOVE OF JESUS CHRIST WITH THE
            WORLD.
          </h2>
          <p>
            Together, let us make this world a better place through faith, love,
            kindness and compassion.
          </p>
          <span>GOD BLESS YOU ABUNDANTLY</span>
          <div className="compassion-closing-line" />
          <strong>GOD'S FAMILY – THE UNIVERSAL FAMILY</strong>
        </section>
      </main>
    </>
  );
}
