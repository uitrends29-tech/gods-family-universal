import {
  BookOpen,
  Heart,
  HeartHandshake,
  Crown,
  Cross,
  Church,
  HandHeart,
  Globe2,
  ShieldCheck,
  Users,
  Sparkles,
  Phone,
  MessageCircle,
  ArrowRight,
  Quote,
  Star,
  Flower2,
  Handshake,
  Scale,
  HeartPulse,
  Target,
  Sun,
} from "lucide-react";

import founderImage from "../../assets/images/founder/pastor-pr-pani.png";
import "../../styles/pages/founder.css";
import SEO from "../../components/common/SEO";

const phoneNumbers = [
  "+918754054789",
  "+919677486631",
  "+918124013328",
  "+918754685724",
];

const coreSections = [
  {
    number: "01",
    title: "WHAT IS GOD’S FAMILY?",
    icon: Globe2,
    paragraphs: [
      "GOD’S FAMILY – The Universal Family is a spiritual vision founded upon the Biblical truth that Almighty God is the Creator, Sustainer and Sovereign Lord of the entire Universe and that all human beings are created by Him.",
      "The world is God's creation, and humanity belongs to Him. Every individual, irrespective of nationality, caste, creed, colour, language, culture or social background, has been created in the image of God and possesses God-given dignity and worth.",
    ],
    intro:
      "Our vision of GOD’S FAMILY is based on the following Biblical principles:",
    bullets: [
      "The entire world belongs to Almighty God because He is the Creator of Heaven and Earth and everything in them.",
      "Every human being is created by God and is precious in His sight.",
      "All people deserve love, respect, dignity, kindness and compassion, without discrimination.",
      "Every individual and family should have the opportunity to hear the Gospel of Jesus Christ and experience God's love, forgiveness and salvation.",
      "Those who receive Jesus Christ by faith are given the privilege of becoming children of God.",
      "Through faith in Jesus Christ, believers become members of God's spiritual family, united as brothers and sisters in Christ.",
      "The Church of Jesus Christ is called to live as one spiritual family, demonstrating God's love, holiness, righteousness and unity to the world.",
    ],
    highlight:
      "OUR VISION IS TO SEE THE WHOLE WORLD UNITED IN THE LOVE OF GOD, WITH EVERY INDIVIDUAL AND FAMILY LIVING IN PEACE, HARMONY, HOLINESS AND BROTHERHOOD.",
  },
  {
    number: "02",
    title: "WHO IS THE HEAD OF GOD’S FAMILY?",
    icon: Crown,
    highlight:
      "ALMIGHTY GOD IS THE CREATOR, SOVEREIGN LORD AND SUPREME AUTHORITY OVER THE ENTIRE UNIVERSE.",
    paragraphs: [
      "He alone is eternal, almighty, all-knowing and worthy of all worship, honour, praise and glory.",
      "The Holy Bible reveals the following truths about Almighty God:",
    ],
    bullets: [
      "Almighty God is the Creator of Heaven, Earth, mankind and the entire Universe.",
      "He is the Sustainer and Ruler of all creation.",
      "He is the Beginning and the End, the Alpha and the Omega.",
      "He is the source of life, wisdom, knowledge, understanding, strength and every good gift.",
      "He watches over His creation and knows the needs, struggles and circumstances of every individual.",
      "He is the God of Love, Mercy, Grace, Justice, Holiness and Righteousness.",
      "He is our Heavenly Father, and through Jesus Christ, those who believe in Him receive the privilege of becoming His children.",
      "He alone is worthy to receive all glory, honour, majesty, praise and worship.",
      "He is faithful to His promises and never abandons those who put their trust in Him.",
    ],
    ending:
      "OUR LORD JESUS CHRIST IS THE HEAD OF THE CHURCH, WHICH IS HIS BODY. All believers are called to remain united in Him, following His teachings and reflecting His character in their daily lives.",
    final:
      "Therefore, GOD’S FAMILY MINISTRY acknowledges Almighty God as the Supreme Lord over all creation and Jesus Christ as the Head of His Church.",
  },
  {
    number: "03",
    title: "HOW DOES ALMIGHTY GOD CARE FOR HIS UNIVERSAL FAMILY?",
    icon: HeartHandshake,
    paragraphs: [
      "Almighty God is loving, merciful, compassionate and faithful. His care and goodness are revealed throughout His creation and especially through His relationship with humanity.",
      "The Holy Bible teaches us that:",
    ],
    bullets: [
      "God loves His creation and desires the well-being of humanity.",
      "He gives life and breath to every human being.",
      "He provides the resources of the Earth that sustain human life.",
      "He gives wisdom, knowledge, understanding and abilities.",
      "He comforts the broken-hearted and strengthens those who are weak.",
      "He hears the prayers of those who call upon Him.",
      "He guides His children through His Word and the Holy Spirit.",
      "He provides strength and grace during difficult circumstances.",
      "He forgives those who repent and come to Him through Jesus Christ.",
      "He offers eternal life through faith in His Son, Jesus Christ.",
      "He protects, sustains and strengthens His people according to His divine wisdom and purpose.",
    ],
    ending:
      "God's love does not mean that His children will never experience suffering, sickness, difficulties, persecution or trials. Even in the midst of such circumstances, He promises His presence, grace, comfort and strength.",
    highlight:
      "WHAT A WONDERFUL GOD WE SERVE! HIS LOVE IS UNFAILING, HIS MERCY IS ABUNDANT AND HIS FAITHFULNESS ENDURES FOREVER.",
  },
  {
    number: "04",
    title: "WHAT DOES ALMIGHTY GOD EXPECT FROM HIS UNIVERSAL FAMILY?",
    icon: Users,
    paragraphs: [
      "God created humanity with a purpose. He desires that people should know Him, love Him, obey His Word and live according to His divine principles.",
      "Therefore, every individual and family should seek to understand and follow God's will.",
      "The Almighty God desires that:",
    ],
    subSections: [
      {
        title: "WE SHOULD KNOW AND WORSHIP THE TRUE GOD ALONE.",
        text: "We must recognize Almighty God as our Creator and worship Him alone. Our lives should be centred upon Him, and we should not allow anything to take His place in our hearts.",
      },
      {
        title: "WE SHOULD BELIEVE IN JESUS CHRIST.",
        text: "God desires that everyone should hear the Gospel, repent of sin, believe in Jesus Christ and receive the salvation He offers through His grace.",
      },
      {
        title: "WE SHOULD LIVE A HOLY AND RIGHTEOUS LIFE.",
        text: "God calls His people to be holy because He is holy. Our thoughts, words, actions and conduct should reflect His holiness and righteousness.",
      },
      {
        title: "WE SHOULD HAVE THE LOVE OF GOD IN OUR HEARTS.",
        text: "Love is one of the greatest commandments given by our Lord Jesus Christ. We must love God wholeheartedly and love our neighbours as ourselves.",
      },
      {
        title: "WE SHOULD LIVE A GODLY LIFE.",
        text: "Our daily lives should reflect the following spiritual and moral values:",
        bullets: [
          "Love and Compassion.",
          "Mercy and Forgiveness.",
          "Peace and Joy.",
          "Kindness and Goodness.",
          "Gentleness and Humility.",
          "Meekness and Patience.",
          "Faithfulness and Selflessness.",
          "Honesty and Integrity.",
          "Holiness and Righteousness.",
          "Respect and Consideration for Others.",
          "Obedience and Faithfulness to God.",
        ],
      },
      {
        title: "WE SHOULD LOVE AND CARE FOR ONE ANOTHER.",
        text: "God wants every individual and family to love one another, pray for one another, forgive one another, respect one another and help those who are suffering. We should never discriminate against anyone on the basis of caste, creed, colour, language, nationality, social status or financial condition.",
      },
      {
        title: "WE SHOULD SERVE HUMANITY WITH LOVE AND COMPASSION.",
        text: "God desires that we should not merely speak about love but demonstrate it through our actions. We must care for the poor, feed the hungry, comfort the grieving, visit the sick, encourage the discouraged, support the needy and stand beside those who are helpless.",
      },
      {
        title: "WE SHOULD LIVE IN PEACE AND UNITY.",
        text: "God desires that families, communities and nations should live in peace, harmony, forgiveness and mutual understanding. We must become peacemakers and instruments of God's love in this world.",
      },
      {
        title: "WE SHOULD BE FAITHFUL STEWARDS OF GOD'S CREATION.",
        text: "God has entrusted humanity with responsibility for His creation. Therefore, we should care for the environment, respect life and use the resources He has given us wisely and responsibly.",
      },
      {
        title: "WE SHOULD SERVE GOD FAITHFULLY.",
        text: "Our lives should bring glory to Almighty God. Whatever gifts, talents, abilities, resources and opportunities we have received should be used for His glory and for the good of others.",
      },
    ],
  },
  {
    number: "05",
    title: "WHY WAS GOD’S FAMILY MINISTRY ESTABLISHED?",
    icon: Church,
    paragraphs: [
      "With a sincere heart, a deep burden for humanity and a desire to obey the Word of God, GOD’S FAMILY MINISTRY – THE UNIVERSAL FAMILY was established in accordance with the spiritual vision, calling and guidance that I believe God has placed in my heart through the Holy Spirit.",
      "The purpose of establishing this ministry is to glorify Almighty God, proclaim the Gospel of Jesus Christ, encourage people to live holy and righteous lives, and extend God's love, care and compassion to suffering individuals and families throughout the world.",
      "Our ministry is committed to the following spiritual and humanitarian objectives:",
    ],
    bullets: [
      "To proclaim the Gospel of Jesus Christ to people throughout the world.",
      "To encourage individuals and families to know God and grow in faith.",
      "To establish and strengthen a worldwide ministry of prayer and intercession.",
      "To pray for the sick, suffering, broken-hearted and helpless.",
      "To provide spiritual encouragement, Biblical counselling and prayer support.",
      "To reach out to the poor, blind, physically challenged, leprosy-affected people, widows, orphans and destitute families.",
      "To extend love, care, compassion and practical assistance to those in need.",
      "To encourage family unity, peace, forgiveness and reconciliation.",
      "To conduct evangelism, Bible teaching, discipleship and baptism programmes.",
      "To support church planting and the spiritual growth of believers.",
      "To encourage people to live in holiness, righteousness, faithfulness and obedience to God.",
      "To bring hope and encouragement to people who are experiencing difficult situations in life.",
    ],
    ending:
      "Our desire is not to seek personal recognition, fame or worldly honour, but to glorify God and faithfully serve His people.",
    highlight: 'OUR MOTTO IS: "SERVING GOD BY SERVING HIS PEOPLE."',
  },
  {
    number: "06",
    title: "OUR CORE VALUES – THE FOUNDATION OF OUR MINISTRY",
    icon: Star,
    paragraphs: [
      "The entire ministry of GOD’S FAMILY is founded upon the following Biblical and spiritual values:",
    ],
    valueList: [
      [
        "FAITH IN ALMIGHTY GOD",
        "Trusting God and depending upon His grace and guidance.",
      ],
      [
        "LOVE",
        "Demonstrating the unconditional love of God through our thoughts, words and actions.",
      ],
      ["HOLINESS", "Living a life separated from sin and dedicated to God."],
      [
        "RIGHTEOUSNESS",
        "Following God's Word and practising what is right in His sight.",
      ],
      ["TRUTH", "Speaking and living according to Biblical truth."],
      [
        "PRAYER",
        "Maintaining a life of sincere, persistent and faithful prayer.",
      ],
      [
        "COMPASSION",
        "Feeling the pain of others and reaching out to those who are suffering.",
      ],
      [
        "MERCY",
        "Showing kindness, forgiveness and understanding towards others.",
      ],
      ["HUMILITY", "Serving others with a humble and sincere heart."],
      ["UNITY", "Living together in love, peace and mutual respect."],
      [
        "SERVICE",
        "Using our time, gifts, talents and resources to help others.",
      ],
      [
        "FAITHFULNESS",
        "Remaining faithful to God and the responsibilities entrusted to us.",
      ],
      [
        "INTEGRITY",
        "Maintaining honesty, transparency and accountability in all our activities.",
      ],
      [
        "FORGIVENESS",
        "Forgiving others as God has forgiven us through Christ.",
      ],
      [
        "EVANGELISM",
        "Sharing the Gospel and the message of salvation through Jesus Christ.",
      ],
      [
        "DISCIPLESHIP",
        "Encouraging believers to grow spiritually and follow the teachings of Jesus Christ.",
      ],
      [
        "HOPE",
        "Encouraging those who are discouraged and reminding them of God's unfailing love.",
      ],
      [
        "LOVE FOR HUMANITY",
        "Respecting every human being as someone created in the image of God.",
      ],
    ],
  },
];

const messageParagraphs = [
  "We may belong to different countries, speak different languages, follow different cultures and come from different social backgrounds. We may have different traditions, customs and ways of life. Nevertheless, we are all human beings created by the same Almighty God.",
  "No person should be hated, rejected, neglected, humiliated or discriminated against because of their background, appearance, financial condition, disability or circumstances.",
  "Let us learn to love one another, respect one another, forgive one another and care for one another. Let us not allow hatred, jealousy, pride, selfishness, discrimination, violence or division to destroy our families and societies.",
  "Instead, let us build a world where love replaces hatred, forgiveness replaces bitterness, peace replaces conflict, compassion replaces cruelty and hope replaces despair.",
  "Let us remember the words of our Lord Jesus Christ and become instruments of His love and peace wherever we live.",
  "Dear Friends, the world needs more love, more compassion, more kindness, more forgiveness and more people who are willing to serve others with sincere hearts.",
  "Let us begin this transformation in our own homes, in our families, in our communities and throughout the world.",
  "Let every home become a place of love, prayer, peace, forgiveness and righteousness. Let every individual become an instrument of goodness. Let every family become a blessing to other families. And let every believer become a faithful witness of Jesus Christ.",
];

const invitationParagraphs = [
  "With great love and humility, I invite you to become a part of the vision and mission of GOD’S FAMILY – THE UNIVERSAL FAMILY.",
  "Join us in prayer, evangelism, humanitarian service, love and compassion.",
  "If you have a burden to pray for others, join us as a Prayer Partner.",
  "If you have a desire to serve the poor and needy, join us in our Love and Compassion Ministry.",
  "If you have a passion for sharing the Gospel, participate in our Evangelism and Soul-Winning Ministry.",
  "If you wish to support suffering individuals and families, become a supporter, volunteer, member or sponsor according to your ability and willingness.",
  "Your prayers, encouragement, participation, voluntary contributions and support can help us reach more people and families who need love, care, prayer and assistance.",
];

const biblicalFoundation = [
  {
    reference: "GENESIS 1:27",
    title: "HUMANITY CREATED IN GOD'S IMAGE",
    text: "God created mankind in His own image. Every human being has God-given dignity and value.",
  },
  {
    reference: "ACTS 17:24–28",
    title: "GOD IS THE CREATOR AND SUSTAINER OF ALL",
    text: "The God who made the world and everything in it is Lord of Heaven and Earth. He gives life, breath and all things to humanity.",
  },
  {
    reference: "1 PETER 2:9",
    title: "A CHOSEN PEOPLE AND A HOLY NATION",
    text: "Believers in Christ are described as a chosen people, a royal priesthood, a holy nation and God's special possession, called to proclaim His excellencies.",
  },
  {
    reference: "DEUTERONOMY 7:6",
    title: "A HOLY PEOPLE BELONGING TO GOD",
    text: "God called Israel to be a holy people, His treasured possession among the nations. This passage teaches the importance of belonging to God and living in holiness.",
  },
  {
    reference: "1 TIMOTHY 3:15",
    title: "THE HOUSEHOLD OF GOD",
    text: "The Church is described as the household of God, the Church of the living God, the pillar and ground of the truth.",
  },
  {
    reference: "EPHESIANS 2:19–22",
    title: "MEMBERS OF GOD'S HOUSEHOLD",
    text: "Through Jesus Christ, believers are no longer strangers and foreigners but fellow citizens with God's people and members of His household. They are being built together into a dwelling place for God through the Spirit.",
  },
  {
    reference: "COLOSSIANS 1:13–18",
    title: "JESUS CHRIST, THE HEAD OF THE CHURCH",
    text: "God has delivered believers from the power of darkness and brought them into the Kingdom of His beloved Son. Jesus Christ is the image of the invisible God, and He is the Head of the Body, the Church.",
  },
  {
    reference: "JOHN 1:12",
    title: "THE PRIVILEGE OF BECOMING CHILDREN OF GOD",
    text: "Those who receive Jesus Christ and believe in His name are given the right to become children of God.",
  },
  {
    reference: "EPHESIANS 2:8–10",
    title: "SALVATION THROUGH GRACE",
    text: "Salvation is God's gift of grace, received through faith, not something earned through human works. Believers are created in Christ Jesus for good works.",
  },
  {
    reference: "MATTHEW 22:37–39",
    title: "LOVE GOD AND LOVE YOUR NEIGHBOUR",
    text: "Jesus teaches that we must love the Lord our God with all our heart, soul and mind, and love our neighbour as ourselves.",
  },
  {
    reference: "1 PETER 1:15–16",
    title: "BE HOLY IN ALL YOUR CONDUCT",
    text: "God calls His people to be holy in every aspect of their lives because He is holy.",
  },
  {
    reference: "1 JOHN 4:7–11",
    title: "GOD IS LOVE",
    text: "The Bible teaches that love comes from God. Those who love demonstrate that they know God, because God is love.",
  },
  {
    reference: "GALATIANS 5:22–23",
    title: "THE FRUIT OF THE HOLY SPIRIT",
    text: "Love, joy, peace, longsuffering, kindness, goodness, faithfulness, gentleness and self-control are the fruit of the Holy Spirit.",
  },
  {
    reference: "MICAH 6:8",
    title: "WALK HUMBLY WITH GOD",
    text: "God requires His people to practise justice, love mercy and walk humbly with Him.",
  },
  {
    reference: "1 JOHN 3:18",
    title: "LOVE IN DEED AND IN TRUTH",
    text: "We must not love merely in words or speech, but through our actions and in truth.",
  },
];

function PrayerContactPanel({ title, type = "phone" }) {
  const Icon = type === "whatsapp" ? MessageCircle : Phone;

  return (
    <div className={`founder-contact-panel founder-contact-${type}`}>
      <div className="founder-contact-icon">
        <Icon size={25} />
      </div>

      <div className="founder-contact-content">
        <h3>{title}</h3>
        <p>WhatsApp No.</p>

        <div className="founder-contact-numbers">
          {phoneNumbers.map((number) => (
            <a
              key={number}
              href={
                type === "whatsapp"
                  ? `https://wa.me/${number.replace("+", "")}`
                  : `tel:${number}`
              }
              target={type === "whatsapp" ? "_blank" : undefined}
              rel={type === "whatsapp" ? "noreferrer" : undefined}
            >
              {number}
              <ArrowRight size={14} />
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}

function Founder() {
  return (
    <>
      <SEO
        title="Founder - Pastor P. R. Pani"
        description="Learn about Pastor P. R. Pani, Founder and President of GOD'S FAMILY INDIA, his testimony, calling and dedication to Christian ministry."
        path="/founder"
      />
      <main className="founder-page">
        {/* PAGE HERO */}
        <section className="founder-hero">
          <div className="founder-hero-overlay" />
          <div className="founder-hero-content">
            <span className="founder-eyebrow">
              GOD’S FAMILY – THE UNIVERSAL FAMILY
            </span>

            <h1>Core Values of God’s Family</h1>

            <div className="founder-hero-line" />

            <p>
              A worldwide expression of God's love, care and compassion to each
              and every individual person and family of the world.
            </p>

            <span className="founder-hero-subtitle">
              FROM THE DESK OF THE FOUNDER
            </span>
          </div>
        </section>

        {/* FOUNDER INTRODUCTION */}
        <section className="founder-introduction section-padding">
          <div className="founder-intro-image">
            <img src={founderImage} alt="Pastor Pranaya Ranjan Pani" />
            <div className="founder-image-caption">
              <span>FOUNDER CUM PRESIDENT</span>
              <h3>Pastor Pranaya Ranjan Pani</h3>
              <p>GOD’S FAMILY – THE UNIVERSAL FAMILY</p>
            </div>
          </div>

          <div className="founder-intro-content">
            <span className="founder-section-label">
              A MESSAGE FROM OUR FOUNDER
            </span>

            <h2>
              From the Desk
              <span> of the Founder</span>
            </h2>

            <div className="founder-gold-line" />

            <h3>
              Respected and Beloved Children of God, Brothers and Sisters in
              Christ, and People of the World,
            </h3>

            <p>
              Greetings to you all in the Wonderful and Glorious Name of
              Almighty God, the Creator of Heaven and Earth and everything that
              exists in the entire Universe.
            </p>

            <p>
              With great love, humility and a deep burden in my heart, I wish to
              share with you the divine vision, Biblical foundation, spiritual
              principles and core values of GOD’S FAMILY – The Universal Family.
            </p>

            <p>
              This is not merely a message about an organization or a ministry.
              It is a message about God's love, His divine purpose for humanity,
              the importance of living together in peace and unity, and our
              responsibility to love, care for and serve one another.
            </p>

            <p>
              My earnest desire is that every individual and every family
              throughout the world may understand the greatness of Almighty God,
              experience His love and grace through our Lord Jesus Christ, and
              live a life of Holiness, Righteousness, Love, Peace, Care and
              Compassion.
            </p>

            <div className="founder-intro-signature">
              <Quote size={28} />
              <span>Serving God by Serving His People.</span>
            </div>
          </div>
        </section>

        {/* CORE VALUES INTRO */}
        <section className="founder-core-heading">
          <div className="founder-core-heading-inner">
            <span>OUR SPIRITUAL FOUNDATION</span>
            <h2>THE CORE VALUES OF GOD’S FAMILY</h2>
            <div className="founder-gold-line" />
            <p>
              Discover the Biblical vision, principles and spiritual
              responsibilities that form the foundation of our ministry.
            </p>
          </div>
        </section>

        {/* FIRST THREE CORE SECTIONS */}
        <section className="founder-core-sections">
          {coreSections.slice(0, 3).map((section) => {
            const Icon = section.icon;

            return (
              <article className="founder-core-section" key={section.number}>
                <div className="founder-core-number">
                  <span>{section.number}</span>
                  <div />
                </div>

                <div className="founder-core-main">
                  <div className="founder-core-title">
                    <div className="founder-core-icon">
                      <Icon size={27} />
                    </div>
                    <h2>{section.title}</h2>
                  </div>

                  {section.paragraphs?.map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                  ))}

                  {section.intro && (
                    <h4 className="founder-list-intro">{section.intro}</h4>
                  )}

                  {section.bullets && (
                    <ul className="founder-bullet-list">
                      {section.bullets.map((bullet, index) => (
                        <li key={index}>
                          <span>
                            <ArrowRight size={15} />
                          </span>
                          {bullet}
                        </li>
                      ))}
                    </ul>
                  )}

                  {section.ending && (
                    <p className="founder-section-ending">{section.ending}</p>
                  )}

                  {section.final && <p>{section.final}</p>}

                  {section.highlight && (
                    <div className="founder-highlight">
                      <Star size={21} />
                      <p>{section.highlight}</p>
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </section>

        {/* LOVE AND COMPASSION CONTACT */}
        <section className="founder-contact-section">
          <div className="founder-contact-heading">
            <span>WE ARE HERE TO HELP</span>
            <h2>Love, Care & Compassion</h2>
            <p>
              Reach out to us for prayer support, humanitarian assistance and
              charitable activities.
            </p>
          </div>

          <div className="founder-contact-grid">
            <PrayerContactPanel
              title="LOVE AND COMPASSION CONTACT NUMBER"
              type="whatsapp"
            />
            <PrayerContactPanel
              title="MOBILE NUMBER FOR CHARITY"
              type="phone"
            />
          </div>
        </section>

        {/* SECTIONS 4–6 */}
        <section className="founder-core-sections founder-core-sections-alt">
          {coreSections.slice(3, 6).map((section) => {
            const Icon = section.icon;

            return (
              <article className="founder-core-section" key={section.number}>
                <div className="founder-core-number">
                  <span>{section.number}</span>
                  <div />
                </div>

                <div className="founder-core-main">
                  <div className="founder-core-title">
                    <div className="founder-core-icon">
                      <Icon size={27} />
                    </div>
                    <h2>{section.title}</h2>
                  </div>

                  {section.paragraphs?.map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                  ))}

                  {section.subSections && (
                    <div className="founder-expectation-list">
                      {section.subSections.map((item, index) => (
                        <div className="founder-expectation-item" key={index}>
                          <span className="founder-expectation-number">
                            {String(index + 1).padStart(2, "0")}
                          </span>

                          <div>
                            <h4>{item.title}</h4>
                            <p>{item.text}</p>

                            {item.bullets && (
                              <ul className="founder-value-bullets">
                                {item.bullets.map((bullet, bulletIndex) => (
                                  <li key={bulletIndex}>{bullet}</li>
                                ))}
                              </ul>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {section.bullets && (
                    <ul className="founder-bullet-list">
                      {section.bullets.map((bullet, index) => (
                        <li key={index}>
                          <span>
                            <ArrowRight size={15} />
                          </span>
                          {bullet}
                        </li>
                      ))}
                    </ul>
                  )}

                  {section.valueList && (
                    <div className="founder-values-grid">
                      {section.valueList.map(([title, description], index) => (
                        <div className="founder-value-item" key={title}>
                          <span>{String(index + 1).padStart(2, "0")}</span>
                          <div>
                            <h4>{title}</h4>
                            <p>{description}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {section.ending && (
                    <p className="founder-section-ending">{section.ending}</p>
                  )}

                  {section.highlight && (
                    <div className="founder-highlight">
                      <Star size={21} />
                      <p>{section.highlight}</p>
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </section>

        {/* SECOND CONTACT SECTION */}
        <section className="founder-contact-section founder-contact-section-light">
          <div className="founder-contact-heading">
            <span>PRAYER AND CHARITABLE SUPPORT</span>
            <h2>Connect With Our Ministry</h2>
          </div>

          <div className="founder-contact-grid">
            <PrayerContactPanel
              title="LOVE AND COMPASSION MOBILE NUMBER"
              type="whatsapp"
            />
            <PrayerContactPanel title="PHONE NUMBER FOR CHARITY" type="phone" />
          </div>
        </section>

        {/* MESSAGE TO THE WORLD */}
        <section className="founder-world-message">
          <div className="founder-world-message-inner">
            <span>OUR MESSAGE TO THE WHOLE WORLD</span>
            <h2>One World. One Humanity. One Family.</h2>

            <h3>Respected and Beloved People of the World,</h3>

            {messageParagraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}

            <div className="founder-world-quote">
              <Heart size={28} />
              <p>
                Let every home become a place of love, prayer, peace,
                forgiveness and righteousness.
              </p>
            </div>
          </div>
        </section>

        {/* INVITATION */}
        <section className="founder-invitation section-padding">
          <div className="founder-invitation-heading">
            <span>BE A PART OF THE VISION</span>
            <h2>A Special Invitation to Join God’s Family Ministry</h2>
            <div className="founder-gold-line" />
          </div>

          <div className="founder-invitation-content">
            <h3>
              Dear Brothers and Sisters, and Beloved Friends throughout the
              World,
            </h3>

            {invitationParagraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}

            <div className="founder-invitation-highlight">
              <Handshake size={32} />
              <h3>
                TOGETHER, LET US MAKE A DIFFERENCE IN THE LIVES OF PEOPLE
                THROUGHOUT THE WORLD!
              </h3>
            </div>

            <p>
              Remember, you do not need to be wealthy or famous to become a
              blessing to someone. Even a small act of kindness, a sincere
              prayer, a comforting word or a helping hand can bring hope and
              happiness into another person's life.
            </p>

            <p>
              Let us join hands and hearts to fulfil this wonderful mission of
              serving God by serving His people.
            </p>

            <p>
              May Almighty God bless you, your family and everything you do for
              His glory.
            </p>

            <div className="founder-formal-signature">
              <span>With love, prayers and heartfelt Christian greetings,</span>
              <h3>Pastor Pranaya Ranjan Pani</h3>
              <p>Founder Cum President</p>
              <strong>GOD’S FAMILY – THE UNIVERSAL FAMILY</strong>
              <span>Serving God by Serving His People.</span>
            </div>
          </div>
        </section>

        {/* BIBLICAL FOUNDATION */}
        <section className="founder-biblical-section">
          <div className="founder-biblical-heading">
            <div className="founder-biblical-icon">
              <BookOpen size={34} />
            </div>

            <span>ROOTED IN THE WORD OF GOD</span>
            <h2>
              Biblical Foundation of
              <span> God’s Family</span>
            </h2>

            <div className="founder-gold-line" />

            <p>
              The following Scriptures form the Biblical foundation for our
              spiritual vision, identity, faith and ministry.
            </p>
          </div>

          <div className="founder-scripture-grid">
            {biblicalFoundation.map((item, index) => (
              <article className="founder-scripture-card" key={item.reference}>
                <div className="founder-scripture-top">
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <BookOpen size={20} />
                </div>

                <span className="founder-scripture-reference">
                  {item.reference}
                </span>

                <h3>{item.title}</h3>
                <p>{item.text}</p>

                <div className="founder-scripture-bottom">
                  <span />
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* FINAL FOUNDER BANNER */}
        <section className="founder-final-banner">
          <div className="founder-final-banner-content">
            <HeartHandshake size={39} />

            <h2>Serving God by Serving His People.</h2>

            <p>
              Love one another. Care for one another. Pray for one another. Let
              us serve humanity with the love and compassion of Jesus Christ.
            </p>

            <div className="founder-final-founder">
              <span>Pastor Pranaya Ranjan Pani</span>
              <small>Founder Cum President</small>
              <strong>GOD’S FAMILY – THE UNIVERSAL FAMILY</strong>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}

export default Founder;
