import {
  Heart,
  BookOpen,
  Cross,
  HeartHandshake,
  HandHeart,
  Footprints,
  CalendarDays,
  ShieldCheck,
  Sparkles,
  Phone,
  MessageCircle,
  ArrowRight,
  Quote,
  Church,
  Sun,
} from "lucide-react";

import founderImage from "../../assets/images/founder/pastor-pr-pani.png";
import "../../styles/pages/founder-testimony.css";
import SEO from "../../components/common/SEO";

const phoneNumbers = [
  "+918754054789",
  "+919677486631",
  "+918124013328",
  "+918754685724",
];

const scriptures = [
  {
    reference: "PSALM 34:17–18 (KJV)",
    text: "The righteous cry, and the LORD heareth, and delivereth them out of all their troubles. The LORD is nigh unto them that are of a broken heart; and saveth such as be of a contrite spirit.",
    theme: "A Cry Heard by God",
  },
  {
    reference: "PSALM 103:2–3 (KJV)",
    text: "Bless the LORD, O my soul, and forget not all his benefits: Who forgiveth all thine iniquities; who healeth all thy diseases;",
    theme: "Forgiveness and Healing",
  },
  {
    reference: "2 CORINTHIANS 5:17 (KJV)",
    text: "Therefore if any man be in Christ, he is a new creature: old things are passed away; behold, all things are become new.",
    theme: "A New Life in Christ",
  },
  {
    reference: "MATTHEW 9:36 (KJV)",
    text: "But when he saw the multitudes, he was moved with compassion on them, because they fainted, and were scattered abroad, as sheep having no shepherd.",
    theme: "A Heart of Compassion",
  },
  {
    reference: "ISAIAH 61:1 (KJV)",
    text: "The Spirit of the Lord GOD is upon me; because the LORD hath anointed me to preach good tidings unto the meek; he hath sent me to bind up the brokenhearted, to proclaim liberty to the captives, and the opening of the prison to them that are bound;",
    theme: "The Calling to Serve",
  },
];

function TestimonyScripture({ reference, text, theme }) {
  return (
    <div className="testimony-scripture">
      <div className="testimony-scripture-icon">
        <BookOpen size={25} />
      </div>

      <div className="testimony-scripture-content">
        <span>{reference}</span>
        <h3>{theme}</h3>
        <p>“{text}”</p>
      </div>
    </div>
  );
}

function TestimonyContactPanel({ title, type }) {
  const Icon = type === "whatsapp" ? MessageCircle : Phone;

  return (
    <div className={`testimony-contact-panel testimony-contact-${type}`}>
      <div className="testimony-contact-icon">
        <Icon size={25} />
      </div>

      <div className="testimony-contact-content">
        <h3>{title}</h3>
        <p>WhatsApp No.</p>

        <div className="testimony-contact-numbers">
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

function FounderTestimony() {
  return (
    <>
      <SEO
        title="Founder's Testimony"
        description="Read the testimony of Pastor P. R. Pani and learn about his journey of faith and calling to serve God."
        path="/founder/testimony"
      />

      <main className="founder-testimony-page">
        {/* HERO */}
        <section className="testimony-hero">
          <div className="testimony-hero-overlay" />

          <div className="testimony-hero-content">
            <span>GOD’S FAMILY – THE UNIVERSAL FAMILY</span>

            <h1>My Testimony and the Calling of God</h1>

            <div className="testimony-hero-line" />

            <p>A Testimony of God’s Grace, Healing, and Calling</p>

            <div className="testimony-hero-author">
              <span>Pastor Pranaya Ranjan Pani</span>
              <small>Servant of the Living God</small>
            </div>
          </div>
        </section>

        {/* INTRODUCTION */}
        <section className="testimony-introduction">
          <div className="testimony-intro-image">
            <img src={founderImage} alt="Pastor Pranaya Ranjan Pani" />

            <div className="testimony-image-caption">
              <span>MY PERSONAL TESTIMONY</span>
              <h3>Pastor Pranaya Ranjan Pani</h3>
            </div>
          </div>

          <div className="testimony-intro-content">
            <span className="testimony-eyebrow">A JOURNEY OF FAITH</span>

            <h2>
              The Beginning of
              <span> My Story</span>
            </h2>

            <div className="testimony-gold-line" />

            <p>
              My name is Pranaya Ranjan Pani, son of Pran Ranjan Pani. I was
              born into a well-known Christian family. For many years, my
              parents have been faithfully involved in evangelistic ministry
              among tribal communities.
            </p>

            <p>
              From childhood, I was interested in the activities of the church.
              I attended church and was surrounded by Christian faith, but for a
              long time I had not truly surrendered my own heart to the Lord
              Jesus Christ.
            </p>

            <p>
              I mistakenly believed that because I had been born into a
              Christian family, and because my parents and grandparents had
              dedicated their lives to God’s Kingdom, I was already saved.
            </p>

            <p>
              I did not understand that salvation is not inherited through
              family background; each person must personally repent, believe in
              the Lord Jesus Christ, and receive Him as Saviour.
            </p>

            <div className="testimony-intro-quote">
              <Quote size={25} />
              <p>
                Outwardly, I was a Christian, but inwardly I was living without
                a personal relationship with Him.
              </p>
            </div>
          </div>
        </section>

        {/* THE TIME OF SUFFERING */}
        <section className="testimony-suffering-section">
          <div className="testimony-section-heading">
            <span>THE MOST DIFFICULT CHAPTER</span>
            <h2>A Season of Suffering and Helplessness</h2>
            <div className="testimony-gold-line" />
          </div>

          <div className="testimony-suffering-content">
            <div className="testimony-suffering-symbol">
              <Heart size={42} />
              <span>THE TURNING POINT</span>
            </div>

            <div className="testimony-suffering-text">
              <p>
                Then, an unexpected and life-changing tragedy took place. I was
                involved in a serious motorcycle accident in which my hip joint
                was badly injured, sprained, and dislocated. I could not walk
                and remained confined to bed for about a year.
              </p>

              <p>
                During that same period, I also suffered from malaria, jaundice,
                typhoid, and sickle-cell thalassemia. My parents spent a great
                deal of money and took me to different medical facilities for
                treatment. Many servants of God also visited and prayed for me.
              </p>

              <p>
                Yet my condition did not improve. Instead, my suffering
                increased, my strength gradually failed, and I became completely
                bedridden. My life seemed to be hanging by a thread.
              </p>

              <p>
                My parents had done everything they could within their financial
                means. One night, during their midnight prayer, I heard them
                pour out their hearts before the Lord. They told Him that they
                had tried everything they could, and that nothing more was left
                in their hands.
              </p>

              <p>
                They placed my life completely in His hands, asking Him to heal
                me if it was His will, or otherwise to receive me according to
                His perfect will. They could no longer bear to see me suffering
                day after day.
              </p>
            </div>
          </div>
        </section>

        {/* SURRENDER */}
        <section className="testimony-surrender-section">
          <div className="testimony-surrender-inner">
            <div className="testimony-surrender-heading">
              <Cross size={36} />
              <span>A NIGHT THAT CHANGED MY LIFE</span>
              <h2>When I Surrendered to the Lord</h2>
            </div>

            <div className="testimony-surrender-body">
              <p>
                Those words pierced my heart. I realised how deeply my parents
                were suffering because of my condition. I was overwhelmed with
                sorrow, and that night became a turning point in my life.
              </p>

              <p>
                I began to see not only my physical helplessness but also my
                spiritual need. With a broken and repentant heart, I surrendered
                myself at the feet of the Lord. I confessed my sins, turned away
                from my former way of life, and spent the night praying and
                seeking His mercy.
              </p>

              <p>
                In that moment of anguish, I cried out to the Lord with the
                words of Scripture. I asked Him to have mercy on me, forgive my
                sins, and bring healing to my broken life.
              </p>

              <p>
                I no longer wanted to depend on my family background or on my
                own understanding. I needed the Lord Himself. I held on to His
                promises and pleaded with Him to remember me according to His
                unfailing love.
              </p>
            </div>
          </div>
        </section>

        {/* SCRIPTURE 1 AND 2 */}
        <section className="testimony-scripture-section">
          <div className="testimony-scripture-heading">
            <span>HOLDING ON TO GOD’S PROMISES</span>
            <h2>His Word Became My Prayer</h2>
          </div>

          <div className="testimony-scripture-list">
            <TestimonyScripture {...scriptures[0]} />
            <TestimonyScripture {...scriptures[1]} />
          </div>

          <div className="testimony-scripture-reflection">
            <p>
              I also remembered the promise that the Lord is able to forgive and
              heal. I asked Him to cleanse me, renew my heart, and give me a new
              beginning. My prayer was no longer simply a request for physical
              recovery; it was a cry for forgiveness, salvation, and a
              transformed life.
            </p>
          </div>
        </section>

        {/* HEALING */}
        <section className="testimony-healing-section">
          <div className="testimony-healing-inner">
            <div className="testimony-healing-label">
              <Sparkles size={22} />
              <span>GOD HEARD MY PRAYER</span>
            </div>

            <h2>The Night I Experienced God's Healing</h2>

            <p>
              As I continued praying, I surrendered the outcome of my life to
              God. I told Him that I wanted His will to be fulfilled in me. I
              asked Him to spare my parents and family from further sorrow and,
              above all, to make my life pleasing to Him. I called upon Him with
              all the faith and strength I had left.
            </p>

            <p>
              And the Lord heard my prayer. At that moment, I experienced what I
              can only describe as the mighty power of God coming upon me. I
              felt a sensation like lightning surrounding my body.
            </p>

            <p>
              Suddenly, I rose from my bed and fell to the ground. After a few
              minutes, I became aware of extraordinary strength and energy in my
              body. I began to walk around my room. The pain, sickness, and
              weakness that had held me captive were gone.
            </p>

            <div className="testimony-healing-quote">
              <HeartHandshake size={32} />
              <h3>
                I give all the glory to the Lord Jesus Christ for the remarkable
                healing I experienced that night.
              </h3>
            </div>

            <p>
              That night was more than a moment of physical recovery; it was the
              beginning of a new life in Christ. I personally received the Lord
              Jesus Christ as my Saviour and committed my life to Him.
            </p>

            <p>
              I understood that I was not saved because of my family’s faith or
              Christian heritage, but by the grace of God through personal faith
              in Jesus Christ.
            </p>
          </div>
        </section>

        {/* NEW LIFE SCRIPTURE */}
        <section className="testimony-new-life">
          <TestimonyScripture {...scriptures[2]} />
        </section>

        {/* CALLING */}
        <section className="testimony-calling-section">
          <div className="testimony-calling-heading">
            <span>THE PURPOSE GOD PLACED IN MY HEART</span>
            <h2>The Calling to Serve the Suffering</h2>
            <div className="testimony-gold-line" />
          </div>

          <div className="testimony-calling-content">
            <p>
              Some time later, the Lord began to place a special burden on my
              heart for people who were poor, visually impaired, helpless, sick,
              and suffering in different ways.
            </p>

            <p>
              I had a dream in which I saw a group of people walking along a
              road. Among them were people who were blind, physically
              challenged, affected by leprosy, paralysis, cancer, and other
              illnesses.
            </p>

            <p>
              They seemed lost and uncertain about where they were going. When I
              asked them where they were headed, they replied that they did not
              know; they were longing for love, care, and divine comfort.
            </p>

            <p>
              Then I heard a clear and powerful voice calling me by name and
              urging me to lead and guide those people, pray for them, and share
              God’s love and compassion with them.
            </p>

            <p>
              The message deeply moved me. I awoke and prayed, asking the Lord
              to help me understand the dream. As I continued seeking Him, I
              felt a strong conviction in my heart that I should devote my life
              to serving people who are helpless, needy, and burdened by
              suffering.
            </p>
          </div>

          <TestimonyScripture {...scriptures[3]} />
        </section>

        {/* COMMITMENT */}
        <section className="testimony-commitment-section">
          <div className="testimony-commitment-icon">
            <HandHeart size={38} />
          </div>

          <div className="testimony-commitment-content">
            <span>MY COMMITMENT BEFORE GOD</span>

            <h2>A Life Dedicated to Love and Compassion</h2>

            <p>
              I made a commitment before God that, for as long as He gives me
              life and strength, I will share the love, care, and compassion of
              the Lord Jesus Christ with those who are suffering physically,
              mentally, and spiritually.
            </p>

            <p>
              I resolved to serve the poor, the needy, and the destitute, and to
              help them experience the comfort and hope found in Christ. From
              that time onward, I began serving in ministry alongside my
              parents, seeking to follow the direction of the Lord.
            </p>
          </div>
        </section>

        {/* MINISTRY JOURNEY */}
        <section className="testimony-journey-section">
          <div className="testimony-journey-heading">
            <span>MY MINISTRY JOURNEY</span>
            <h2>Following the Direction of the Lord</h2>
            <div className="testimony-gold-line" />
          </div>

          <div className="testimony-timeline">
            <div className="testimony-timeline-item">
              <div className="testimony-timeline-year">
                <CalendarDays size={24} />
                <strong>2002</strong>
              </div>

              <div className="testimony-timeline-content">
                <h3>Beginning a Ministry Journey</h3>
                <p>
                  In 2002, I joined a ministry organisation with the desire to
                  serve visually impaired people in our country.
                </p>
              </div>
            </div>

            <div className="testimony-timeline-item">
              <div className="testimony-timeline-year">
                <CalendarDays size={24} />
                <strong>2010</strong>
              </div>

              <div className="testimony-timeline-content">
                <h3>A New Direction in Ministry</h3>
                <p>
                  Later, in 2010, after prayer and what I understood to be the
                  guidance of the Holy Spirit, I resigned from that organisation
                  and moved to Vellore, Tamil Nadu.
                </p>
              </div>
            </div>

            <div className="testimony-timeline-item">
              <div className="testimony-timeline-year">
                <HeartHandshake size={24} />
                <strong>Since 2010</strong>
              </div>

              <div className="testimony-timeline-content">
                <h3>Continuing to Serve</h3>
                <p>
                  Since then, I have continued to serve the Lord by reaching out
                  to sick and broken-hearted people and families, visiting
                  different parts of India and sharing the love, prayer, and
                  compassion of Jesus Christ.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ISAIAH SCRIPTURE */}
        <section className="testimony-scripture-section testimony-final-scripture">
          <TestimonyScripture {...scriptures[4]} />
        </section>

        {/* REFLECTION */}
        <section className="testimony-reflection-section">
          <div className="testimony-reflection-inner">
            <div className="testimony-reflection-icon">
              <Sun size={38} />
            </div>

            <span>LOOKING BACK WITH GRATITUDE</span>
            <h2>All Glory Belongs to the Lord Jesus Christ</h2>

            <p>
              When I look back on my life, I see the mercy of God at every
              turning point. He met me in my weakness, heard my cry, brought me
              to repentance, and gave me a new beginning.
            </p>

            <p>
              He also placed within me a burden to reach people who are hurting
              and in need of His love. I know that every opportunity to serve is
              a privilege and that all the glory belongs to the Lord Jesus
              Christ.
            </p>

            <div className="testimony-reflection-quote">
              “My prayer is that my testimony will encourage anyone who is
              facing sickness, sorrow, spiritual emptiness, or difficult
              circumstances.”
            </div>

            <p>
              Do not place your confidence in religious background alone. Come
              to the Lord Jesus Christ personally, seek Him with a sincere
              heart, and trust in His grace. Whatever your situation may be, may
              you find in Him forgiveness, hope, comfort, and strength.
            </p>
          </div>
        </section>

        {/* ONLINE PRAYER CONTACT */}
        <section className="testimony-contact-section">
          <div className="testimony-contact-heading">
            <span>WE ARE HERE TO PRAY WITH YOU</span>
            <h2>Online Prayer Support</h2>
            <p>
              Whatever you may be going through, you can reach out to GOD’S
              FAMILY for prayer and encouragement.
            </p>
          </div>

          <div className="testimony-contact-grid">
            <TestimonyContactPanel
              title="ONLINE PRAYER CONTACT NUMBER"
              type="whatsapp"
            />

            <TestimonyContactPanel
              title="ONLINE PRAYER MOBILE NUMBER"
              type="phone"
            />
          </div>
        </section>

        {/* CLOSING */}
        <section className="testimony-closing">
          <HeartHandshake size={40} />

          <h2>With Prayers and Kind Regards,</h2>

          <h3>Pranaya Ranjan Pani</h3>

          <p>Servant of the Living God</p>

          <div className="testimony-closing-line" />

          <span>GOD’S FAMILY – THE UNIVERSAL FAMILY</span>
        </section>
      </main>
    </>
  );
}

export default FounderTestimony;
