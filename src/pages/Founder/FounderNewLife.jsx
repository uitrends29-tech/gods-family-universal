
import {
  Heart,
  BookOpen,
  Cross,
  HeartHandshake,
  HandHeart,
  CalendarDays,
  MapPin,
  Church,
  Stethoscope,
  Users,
  Phone,
  MessageCircle,
  Quote,
  ArrowRight,
  ShieldCheck,
  Sparkles,
  Home,
  Utensils,
  Gift,
  Sunrise,
} from "lucide-react";

import founderImage from "../../assets/images/founder/pastor-pr-pani.png";
import "../../styles/pages/founder-new-life.css";

const prayerNumbers = [
  "+918754054789",
  "+919677486631",
  "+918124013328",
  "+918754685724",
];

const testimonyVerses = [
  {
    reference: "2 Corinthians 1:3–4 (KJV)",
    text: "Blessed be God, even the Father of our Lord Jesus Christ, the Father of mercies, and the God of all comfort; Who comforteth us in all our tribulation, that we may be able to comfort them which are in any trouble, by the comfort wherewith we ourselves are comforted of God.",
  },
  {
    reference: "Psalm 34:17–18 (KJV)",
    text: "The righteous cry, and the LORD heareth, and delivereth them out of all their troubles. The LORD is nigh unto them that are of a broken heart; and saveth such as be of a contrite spirit.",
  },
  {
    reference: "Matthew 6:26, 33 (KJV)",
    text: "Behold the fowls of the air: for they sow not, neither do they reap, nor gather into barns; yet your heavenly Father feedeth them. Are ye not much better than they? ... But seek ye first the kingdom of God, and his righteousness; and all these things shall be added unto you.",
  },
  {
    reference: "Psalm 23:4 (KJV)",
    text: "Yea, though I walk through the valley of the shadow of death, I will fear no evil: for thou art with me; thy rod and thy staff they comfort me.",
  },
  {
    reference: "Isaiah 41:10 (KJV)",
    text: "Fear thou not; for I am with thee; be not dismayed; for I am thy God: I will strengthen thee; yea, I will help thee; yea, I will uphold thee with the right hand of my righteousness.",
  },
];

const journey = [
  {
    year: "1995",
    title: "Accepting Jesus Christ",
    icon: Cross,
    description:
      "Accepted Jesus Christ as my Lord and Saviour.",
  },
  {
    year: "2000",
    title: "Dedication to God's Kingdom",
    icon: Heart,
    description:
      "Dedicated my life more fully to serving God and carrying the Good News of Jesus Christ to helpless and needy people, especially those who were blind, throughout Odisha.",
  },
  {
    year: "2008",
    title: "A Life-Threatening Illness",
    icon: Stethoscope,
    description:
      "Faced a serious illness, hospitalisation and major surgery at Christian Medical College and Hospital, Vellore. Through God's grace and the kindness of many people, I received what I describe as a new life.",
  },
  {
    year: "2010",
    title: "Coming to Vellore",
    icon: MapPin,
    description:
      "Returned to Vellore in November 2010, believing God was directing me to serve sick people and their families.",
  },
  {
    year: "2011",
    title: "A Season of Ministry Service",
    icon: HandHeart,
    description:
      "Joined a ministry organisation on 6 September 2011 and served sick people and families around CMC Hospital through prayer, fasting and personal care.",
  },
  {
    year: "2016",
    title: "The Birth of GOD'S FAMILY",
    icon: Church,
    description:
      "Registered GOD'S FAMILY as a religious trust in Vellore and began an independent ministry to serve sick people and their families.",
  },
];

function TestimonySectionHeading({ eyebrow, title, subtitle }) {
  return (
    <div className="new-life-section-heading">
      {eyebrow && <span>{eyebrow}</span>}
      <h2>{title}</h2>
      <div className="new-life-heading-line" />
      {subtitle && <p>{subtitle}</p>}
    </div>
  );
}

function TestimonyVerse({ reference, text, featured = false }) {
  return (
    <div
      className={`new-life-verse ${
        featured ? "new-life-verse-featured" : ""
      }`}
    >
      <div className="new-life-verse-icon">
        <BookOpen size={25} />
      </div>

      <div>
        <span className="new-life-verse-label">HOLY BIBLE</span>
        <h3>{reference}</h3>
        <p>“{text}”</p>
      </div>
    </div>
  );
}

function PrayerContactPanel({ type }) {
  const isWhatsApp = type === "whatsapp";
  const Icon = isWhatsApp ? MessageCircle : Phone;

  return (
    <div
      className={`new-life-contact-panel ${
        isWhatsApp ? "new-life-whatsapp-panel" : "new-life-phone-panel"
      }`}
    >
      <div className="new-life-contact-icon">
        <Icon size={27} />
      </div>

      <div className="new-life-contact-content">
        <span>24/7 PRAYER SUPPORT</span>
        <h3>
          {isWhatsApp
            ? "ONLINE PRAYER SUPPORT WHATSAPP NUMBER"
            : "ONLINE PRAYER CONTACT NUMBER"}
        </h3>

        <p>
          {isWhatsApp
            ? "Connect with GOD'S FAMILY through WhatsApp."
            : "Contact us for prayer, encouragement and spiritual support."}
        </p>

        <div className="new-life-contact-numbers">
          {prayerNumbers.map((number) => (
            <a
              key={number}
              href={
                isWhatsApp
                  ? `https://wa.me/${number.replace("+", "")}`
                  : `tel:${number}`
              }
              target={isWhatsApp ? "_blank" : undefined}
              rel={isWhatsApp ? "noopener noreferrer" : undefined}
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

export default function FounderNewLife() {
  return (
    <main className="founder-new-life-page">

      {/* HERO */}

      <section className="new-life-hero">
        <div className="new-life-hero-overlay" />

        <div className="new-life-hero-content">
          <span className="new-life-hero-eyebrow">
            A TESTIMONY OF GOD'S GRACE AND FAITHFULNESS
          </span>

          <h1>
            A LIVING TESTIMONY
            <span>OF GOD'S GRACE</span>
          </h1>

          <div className="new-life-hero-divider" />

          <h2>THE STORY OF MY SECOND LIFE</h2>

          <p>
            Pastor Pranaya Ranjan Pani
          </p>

          <span className="new-life-hero-role">
            Founder and President, GOD'S FAMILY
          </span>
        </div>
      </section>

      {/* INTRODUCTION */}

      <section className="new-life-introduction">
        <div className="new-life-intro-image">
          <img
            src={founderImage}
            alt="Pastor Pranaya Ranjan Pani"
          />

          <div className="new-life-image-caption">
            <span>PASTOR AND MISSIONARY</span>
            <h3>Pranaya Ranjan Pani</h3>
            <p>Founder and President, GOD'S FAMILY</p>
          </div>
        </div>

        <div className="new-life-intro-content">
          <span className="new-life-eyebrow">
            MY PERSONAL TESTIMONY
          </span>

          <h2>
            A Journey of
            <span>Grace, Healing and Calling</span>
          </h2>

          <div className="new-life-heading-line" />

          <h3>Dear brothers and sisters in Christ,</h3>

          <p>
            My name is Pranaya Ranjan Pani. I am a missionary originally
            from the state of Odisha, India, and the Founder and President
            of GOD’S FAMILY. With a heart filled with gratitude to Almighty
            God, I would like to share the testimony of how the Lord
            sustained me through a life-threatening illness, brought me to
            Vellore, and led me into a ministry of prayer, comfort, and
            compassionate service to sick people and their families.
          </p>

          <p>
            I humbly request you to take a few moments to read my testimony.
            My prayer is that it will encourage you to trust God even in
            the darkest seasons of life.
          </p>

          <div className="new-life-intro-highlight">
            <Quote size={28} />
            <p>
              My story did not end in that hospital bed. The Lord gave me
              another opportunity to live and serve others.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 1 */}

      <section className="new-life-chapter new-life-chapter-one">
        <div className="new-life-chapter-number">01</div>

        <div className="new-life-chapter-content">
          <span className="new-life-eyebrow">
            THE BEGINNING OF MY JOURNEY
          </span>

          <h2>
            A Life Dedicated to God—and a Sudden Season of Suffering
          </h2>

          <p>
            I accepted Jesus Christ as my Lord and Saviour in 1995. In the
            year 2000, I dedicated my life more fully to serving God and
            His Kingdom. I began carrying the Good News of Jesus Christ
            to helpless and needy people, especially those who were blind,
            throughout Odisha. With prayer, fasting, and a deep desire to
            serve, I travelled to remote villages, tribal areas, towns,
            and cities, sharing the love of Christ with people in need.
          </p>

          <p>
            However, on 23 August 2008, my life took an unexpected and
            painful turn. I became seriously ill and was diagnosed with
            several conditions, including malaria, typhoid, jaundice,
            gallbladder stones, abdominal pain, spleen dysfunction, and
            sickle-cell thalassemia. For more than three months, I
            received treatment at different hospitals in Odisha, but my
            health did not improve. I became unable to walk or speak and
            remained bedridden for more than three months. My family
            spent thousands of rupees on treatment, yet there was little
            or no improvement. My condition became so critical that we
            feared I might not survive.
          </p>

          <p>
            At that desperate time, when my family and I had almost lost
            hope, some missionary friends told us about Christian Medical
            College and Hospital (CMC), Vellore. By God’s grace, my family
            brought me to CMC Hospital, Vellore, where I was admitted to
            the Haematology Department under Hospital No. 325321D. After
            a few days, I was transferred to the Surgical Department. I
            remained at CMC for more than four months. Even then, our
            financial resources were extremely limited; I had less than
            ₹5,000 with me.
          </p>

          <p>
            Looking back, I can only thank the Lord for sustaining my life
            through that frightening season. I was weak, helpless, and
            uncertain about tomorrow, but my story did not end in that
            hospital bed.
          </p>
        </div>
      </section>

      {/* SECTION 2 */}

      <section className="new-life-compassion-section">
        <div className="new-life-compassion-inner">
          <div className="new-life-compassion-heading">
            <div className="new-life-compassion-icon">
              <HeartHandshake size={38} />
            </div>

            <div>
              <span>02 — GOD'S PROVISION THROUGH PEOPLE</span>
              <h2>God’s Love Shown Through Compassionate People</h2>
            </div>
          </div>

          <div className="new-life-compassion-body">
            <p>
              During my treatment at CMC Hospital, my family and I faced
              severe financial difficulties. We struggled to arrange money
              not only for medical expenses but also for food and
              accommodation. Yet the Lord, who knows the needs of His
              children, moved the hearts of many people in Vellore to help
              us. Doctors, nurses, hospital staff, and believers showed
              us extraordinary kindness and compassion.
            </p>

            <p>
              The medical expenses, food, and accommodation were supported
              through the kindness of God’s people in Vellore, including
              members of the CMC Hospital community. I especially remember
              Dr. Sudhakar Chandran, the surgeon who treated me, who even
              spent thousands of rupees from his own pocket to help me.
              The love, care, prayers, and practical support we received
              are beyond what words can adequately express. To me and my
              family, their kindness was a beautiful demonstration of the
              love of Christ.
            </p>

            <p>
              In due course, I underwent major surgery, during which my
              spleen and gallbladder were removed. Through the medical care
              I received, the prayers of God’s servants, the support of
              compassionate people, and the grace that carried me through
              each day, I gradually came through that severe trial and
              received what I often describe as a ‘new life.’ I believe
              the Lord preserved me so that I could continue to live as a
              witness to His goodness and share this testimony with others.
            </p>

            <p>
              During this difficult time, I came to understand more deeply
              the comfort God gives to those who suffer. The Scripture
              that became especially meaningful to me is:
            </p>

            <TestimonyVerse
              reference={testimonyVerses[0].reference}
              text={testimonyVerses[0].text}
              featured
            />

            <p className="new-life-compassion-conclusion">
              These words became deeply personal to me. The comfort I
              received in my suffering would one day become a comfort I
              could share with other people who were facing illness, fear,
              loneliness, and distress.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 3 */}

      <section className="new-life-chapter new-life-chapter-three">
        <div className="new-life-chapter-number">03</div>

        <div className="new-life-chapter-content">
          <span className="new-life-eyebrow">
            A TURNING POINT
          </span>

          <h2>A Message of Comfort and a Promise to Serve</h2>

          <p>
            While I was lying in the surgical ward (P3) at CMC Hospital,
            I often cried out to God with many questions. With tears and
            a troubled heart, I asked, ‘Lord, why am I going through this
            illness? Why have You brought me to this hospital? You know
            that I come from a poor family and that I am a poor missionary.
            Why am I facing such darkness, helplessness, sickness, and
            financial hardship?’ At times, my pain and discouragement
            became so overwhelming that I even prayed for the Lord to
            take me, because I felt I could no longer bear the suffering.
          </p>

          <p>
            Yet the Lord remained gracious and faithful. During that
            period, I experienced what I understood to be a personal
            message from the Holy Spirit through a divine vision. I felt
            the Lord impress upon my heart that many broken-hearted and
            sick people came to CMC Hospital every day. They needed His
            love, comfort, prayer, and encouragement. My own experience
            of pain would help me understand their suffering and respond
            to them with compassion.
          </p>

          <p>
            I also understood the Lord to be assuring me that, in the
            days ahead, He would bring me back to Vellore—not as a patient,
            but to serve sick people and their families, pray with them,
            and offer them the comfort of Christ. This became a turning
            point in my life. I began to see my suffering not as the end
            of my calling, but as an experience through which I could
            better understand and serve others.
          </p>

          <TestimonyVerse
            reference={testimonyVerses[1].reference}
            text={testimonyVerses[1].text}
          />

          <p>
            After completing my treatment, I returned to my native state
            of Odisha. I continued to wait upon the Lord through prayer
            and fasting, seeking His direction and the right time to
            return to Vellore for the ministry He had placed on my heart.
          </p>
        </div>
      </section>

      {/* SECTION 4 */}

      <section className="new-life-vellore-section">
        <div className="new-life-vellore-top">
          <span>04 — WALKING BY FAITH</span>
          <h2>Leaving Home in Faith and Coming to Vellore</h2>
          <p>
            A journey into an unfamiliar place, trusting God for every
            step, every provision and every new beginning.
          </p>
        </div>

        <div className="new-life-vellore-content">
          <p>
            In November 2010, about two years after my illness, I
            understood through prayer and a divine vision that the Lord
            was directing me to return to the place He had shown me in
            2008. I believed He was calling me to serve sick people and
            families in Vellore. In obedience to that conviction, I came
            to Vellore and began an independent ministry.
          </p>

          <p>
            At that time, Vellore was completely unfamiliar to me. I did
            not know the Tamil language, had no relatives or close friends
            there, and had no clear idea where I would stay or how I
            would manage daily life. I had left my father’s home,
            relatives, and familiar surroundings in Odisha, trusting God
            to guide me in a place I hardly knew.
          </p>

          <p>
            I often thought of Abraham, who obeyed God’s call and left
            his country and his father’s household for a land that God
            would show him (Genesis 12:1). Like Abraham, I stepped forward
            without knowing all that lay ahead. I travelled to different
            places in Tamil Nadu, from Chennai to Kanyakumari, sharing my
            testimony, preaching the Gospel, and praying for people and
            families. Many days I had no financial support. At night, I
            sometimes rested in public places, bus stands, railway
            stations, guest houses, or lodges.
          </p>

          <p>
            There were days when I had no proper food or drink. I prayed
            through the nights with tears and fasting, and sometimes I
            longed even for a simple cup of tea or coffee. Nevertheless,
            as I visited churches, prayer meetings, pastors’ gatherings,
            and seminars, the Lord often brought local pastors,
            missionaries, believers, and caring families into my life.
            Some offered me meals, travel assistance, pocket money, or
            basic provisions.
          </p>

          <p>
            Gradually, people in Vellore came to know about me and the
            work I was doing. Some supported me with small love offerings
            and essential items such as rice, cooking oil, kerosene, dal,
            and wheat. These gifts, however simple, were precious reminders
            of God’s care. For about a year, I experienced considerable
            hardship, uncertainty, and a lack of proper food and shelter.
            My wife and our young children also went through difficult
            days, sometimes without the food and clothing we needed.
          </p>

          <TestimonyVerse
            reference={testimonyVerses[2].reference}
            text={testimonyVerses[2].text}
          />

          <p>
            The Lord used the kindness of many people to help us through
            those days. Their generosity encouraged me to continue
            serving, even when the road ahead seemed uncertain.
          </p>
        </div>
      </section>

      {/* SECTION 5 */}

      <section className="new-life-chapter new-life-chapter-five">
        <div className="new-life-chapter-number">05</div>

        <div className="new-life-chapter-content">
          <span className="new-life-eyebrow">
            FAITH THROUGH DIFFICULT TIMES
          </span>

          <h2>A Season of Waiting, Testing, and Perseverance</h2>

          <p>
            On 5 September 2011, after enduring many difficulties, I
            prayed and asked the Lord to provide an opportunity to work
            with a ministry organisation for about four years. I hoped
            to gain experience and a better understanding of ministry in
            South India. I also prayed that, after that period, God would
            open the way for me to begin an independent ministry serving
            broken-hearted and sick people in Tamil Nadu and throughout
            South India.
          </p>

          <p>
            That very day, some leaders of a ministry organisation met me
            by the roadside near the New Bus Stand in Vellore and invited
            me to join their organisation on a contract basis. I
            understood this unexpected meeting as an answer to prayer and,
            after seeking the Lord’s guidance, joined the organisation the
            following day, 6 September 2011.
          </p>

          <p>
            Through that organisation, I was able to reach many sick
            people and families around CMC Hospital and serve them through
            prayer, fasting, and personal care. However, that period also
            brought many painful experiences. I faced difficulties,
            criticism, misunderstandings, discouragement, and hurtful
            treatment from some co-workers and others. There were times
            when I felt underestimated, oppressed, or deeply wounded.
            Still, I continued to pray and ask God to guide me.
          </p>

          <p>
            From 2011 onward, I repeatedly prayed for the opportunity to
            establish a ministry of my own, especially to serve sick
            people and families coming to CMC Hospital, Vellore. I
            believed the Lord was asking me to wait for His appointed
            time. My wife, my children, and I continued to seek Him
            through prayer and fasting.
          </p>

          <p>
            During those four years, I received a monthly wage of ₹10,000.
            Supporting my wife and four children on that amount while
            living in a rented house was extremely difficult. At times,
            we struggled to pay electricity and water bills, buy cooking
            gas, meet school fees, and take our children to the hospital
            when they became ill. Yet, in the midst of these challenges,
            we experienced God’s provision for our basic needs and the
            strength to continue.
          </p>

          <TestimonyVerse
            reference={testimonyVerses[3].reference}
            text={testimonyVerses[3].text}
          />

          <p>
            This verse reminded me that God’s presence does not mean that
            we will never face valleys; it assures us that we do not walk
            through them alone.
          </p>
        </div>
      </section>

      {/* SECTION 6 */}

      <section className="new-life-birth-section">
        <div className="new-life-birth-decoration">
          <Sunrise size={55} />
        </div>

        <span>06 — A NEW BEGINNING</span>
        <h2>The Birth of GOD’S FAMILY</h2>

        <div className="new-life-birth-content">
          <p>
            In 2016, the ministry organisation informed me that my
            contract would not be continued and that I would have to
            leave. Although I had served there for several years, the
            news came as a great shock. My wife, children, and I were
            filled with sorrow and uncertainty. We wondered how we would
            survive in Vellore, where we would live, and what the future
            would hold for our children. My elderly parents in Odisha
            were also deeply saddened when they heard what had happened.
          </p>

          <p>
            But even in that painful moment, we continued to look to God.
            My wife shared with me an encouraging message that she had
            received through a divine vision. The words reminded us of
            Jesus’ teaching about the birds of the air and the care of
            our Heavenly Father. We were encouraged not to live in fear,
            but to seek first God’s Kingdom and trust Him for our needs.
          </p>

          <p>
            At that time, I understood the Lord to be directing us to
            begin our own ministry under the name GOD’S FAMILY, with a
            special burden to serve sick people and their families. I
            believed that the waiting period had come to an end and that
            it was time to step forward in faith. Accordingly, in 2016,
            I registered GOD’S FAMILY as a religious trust in Vellore.
          </p>

          <p>
            When I began GOD’S FAMILY, I had no money in my hands and no
            regular financial support. Nevertheless, through prayer,
            fasting, and faith, I laid the foundation of the ministry.
            Some families from North-East India who had experienced what
            they described as divine healing through our prayers and
            fasting came forward to support the work. Their encouragement
            helped us take our first steps.
          </p>

          <p>
            I do not claim that the journey has been easy. Even today,
            we continue to depend on God’s grace and on the voluntary
            kindness of people who believe in this work. But I can testify
            that the Lord has strengthened us to continue, one day at a
            time.
          </p>
        </div>

        <div className="new-life-birth-motto">
          <span>THE MINISTRY BEGAN WITH FAITH</span>
          <strong>GOD’S FAMILY</strong>
          <p>Serving God by serving His people.</p>
        </div>
      </section>

      {/* SECTION 7 */}

      <section className="new-life-serving-section">
        <TestimonySectionHeading
          eyebrow="07 — THE WORK CONTINUES"
          title="Serving Sick People and Families Through GOD’S FAMILY"
          subtitle="A ministry of prayer, compassion, encouragement and voluntary service."
        />

        <div className="new-life-serving-content">
          <p>
            Today, my wife, our four children, and I continue to serve
            through GOD’S FAMILY. We visit the areas around CMC Hospital,
            meet sick people and their families, listen to their concerns,
            share the love of Christ, and pray with them. Over time,
            twelve mission-minded people have also come forward to join
            us voluntarily in this work.
          </p>

          <p>
            Our co-workers take turns participating in periods of fasting
            and prayer for sick people and families. They give their time
            and effort freely, without receiving wages from the ministry.
            At present, I do not have a regular source of financial
            support, even for my own family. Therefore, I am not yet in a
            position to provide salaries to our co-workers. Sometimes,
            caring Christian families give small love offerings, and
            through these gifts the Lord helps us meet our basic needs
            and continue the ministry.
          </p>

          <div className="new-life-service-highlights">
            <div>
              <MapPin size={27} />
              <h3>Visiting People</h3>
              <p>
                We visit people staying in lodges and guest houses,
                listen to their concerns and offer encouragement.
              </p>
            </div>

            <div>
              <Heart size={27} />
              <h3>Prayer and Care</h3>
              <p>
                We pray with sick people and their families and invite
                those who wish to join us to fellowship and prayer.
              </p>
            </div>

            <div>
              <Gift size={27} />
              <h3>Free Ministry</h3>
              <p>
                We provide prayer and anointing oil without charge to
                those who come seeking prayer.
              </p>
            </div>
          </div>

          <p>
            We visit people staying in lodges and guest houses, offer
            prayer and encouragement, and invite those who wish to join
            us to fellowship and prayer. We also pray with people using
            anointing oil, which we provide without charge. We do not
            charge sick or needy people for prayer. We serve freely
            because we have received God’s grace, love, mercy, and
            spiritual gifts as gifts from Him.
          </p>

          <p>
            Our desire is to stand beside people who are frightened,
            lonely, sick, or broken-hearted; to remind them that they
            are not forgotten; and to point them to the love and comfort
            found in Jesus Christ. We pray with faith and compassion,
            while recognising that healing and the outcome of every
            situation are in God’s hands.
          </p>
        </div>

        <div className="new-life-ministry-motto">
          <span>OUR MINISTRY MOTTO</span>
          <h2>WE PRAY, BUT GOD HEALS!</h2>
          <p>All glory belongs to Him.</p>
        </div>
      </section>

      {/* JOURNEY TIMELINE */}

      <section className="new-life-timeline-section">
        <TestimonySectionHeading
          eyebrow="A JOURNEY OF FAITH"
          title="Milestones in My Life and Ministry"
          subtitle="Remembering the important stages through which God led me."
        />

        <div className="new-life-timeline">
          {journey.map((item) => {
            const Icon = item.icon;

            return (
              <div className="new-life-timeline-item" key={item.year}>
                <div className="new-life-timeline-marker">
                  <Icon size={23} />
                </div>

                <div className="new-life-timeline-year">
                  {item.year}
                </div>

                <div className="new-life-timeline-card">
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* SECTION 8 */}

      <section className="new-life-encouragement-section">
        <div className="new-life-encouragement-inner">
          <div className="new-life-encouragement-heading">
            <span>08 — A WORD OF ENCOURAGEMENT</span>
            <h2>A Word of Encouragement to You</h2>
          </div>

          <p>
            Dear friend, perhaps you are reading this testimony while
            facing sickness, financial hardship, family struggles,
            rejection, loneliness, or uncertainty about the future. I
            want to encourage you not to lose heart. My journey has
            included illness, hospitalisation, major surgery, poverty,
            unfamiliar surroundings, difficult relationships, and
            seasons of waiting. There were moments when I could not see
            a way forward. Yet, through every season, God gave me
            strength to take the next step.
          </p>

          <p>
            This testimony is not a claim that life will always be free
            from suffering. Rather, it is my witness that suffering does
            not have to be the end of our story. God can comfort us in
            our trials and use the comfort we receive to help others.
            People may feel helpless in difficult circumstances, but
            they are never beyond the reach of God’s love.
          </p>

          <TestimonyVerse
            reference={testimonyVerses[4].reference}
            text={testimonyVerses[4].text}
            featured
          />

          <p>
            If this testimony has encouraged you, please share it with
            your friends, relatives, and others who may need hope and
            comfort. May the Lord use it to strengthen hearts, inspire
            faith, and remind people of His mercy and faithfulness.
          </p>
        </div>
      </section>

      {/* FINAL DECLARATION */}

      <section className="new-life-final-declaration">
        <Sparkles size={35} />

        <span>MY TESTIMONY AND MY GRATITUDE</span>

        <h2>
          TO GOD ALONE BE ALL THE GLORY,
          <br />
          PRAISE, AND HONOUR!
        </h2>

        <div className="new-life-final-divider" />

        <p>
          With kind regards and prayers,
        </p>

        <h3>Pranaya Ranjan Pani</h3>

        <span className="new-life-final-role">
          Minister of the Living God
        </span>

        <p>
          Founder and President, GOD’S FAMILY
        </p>

        <small>
          Originally from Odisha, India; residing in Vellore, Tamil Nadu, India
        </small>
      </section>

      {/* PRAYER CONTACT */}

      <section className="new-life-contact-section">
        <TestimonySectionHeading
          eyebrow="WE ARE HERE TO PRAY WITH YOU"
          title="24/7 Online Prayer Support"
          subtitle="If you or your family need prayer, encouragement or spiritual support, please contact GOD’S FAMILY."
        />

        <div className="new-life-contact-grid">
          <PrayerContactPanel type="phone" />
          <PrayerContactPanel type="whatsapp" />
        </div>
      </section>

    </main>
  );
}
