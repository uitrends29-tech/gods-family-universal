import {
  HeartHandshake,
  Cross,
  BookOpen,
  HandHeart,
  Heart,
  Phone,
  MessageCircle,
  Mail,
  PlayCircle,
  Users,
  Globe,
  ShieldCheck,
  HelpingHand,
  ArrowRight,
  Church,
  Sparkles,
} from "lucide-react";
import { Link } from "react-router-dom";
import "../../styles/pages/about-us.css";
import SEO from "../../components/common/SEO";

const peopleWeServe = [
  "The sick, chronically ill and suffering people.",
  "The blind, physically challenged and differently abled.",
  "People affected by leprosy and other serious illnesses.",
  "The poor, needy, beggars and destitute.",
  "Orphans, fatherless and motherless children.",
  "Widows, abandoned women and helpless families.",
  "Childless couples and families longing for the gift of a child.",
  "Prisoners, persecuted people and those facing injustice.",
  "Rejected, neglected, oppressed and downtrodden people.",
  "Those experiencing poverty, financial difficulties and family crises.",
  "People struggling with loneliness, depression, fear, sorrow and broken-heartedness.",
  "Individuals and families longing for spiritual freedom, peace and a new beginning in life.",
];

const biblicalFoundation = [
  {
    reference: "ISAIAH 61:1",
    title: "GOOD NEWS TO THE POOR AND FREEDOM TO THE CAPTIVES",
    verse:
      "The Spirit of the Lord GOD is upon Me, because the LORD has anointed Me to preach good tidings to the poor; He has sent Me to heal the broken-hearted, to proclaim liberty to the captives, and the opening of the prison to those who are bound.",
  },
  {
    reference: "LUKE 4:18–19",
    title: "THE MINISTRY OF HEALING AND DELIVERANCE",
    verse:
      "The Spirit of the LORD is upon Me, because He has anointed Me to preach the gospel to the poor; He has sent Me to heal the broken-hearted, to proclaim liberty to the captives and recovery of sight to the blind, to set at liberty those who are oppressed; to proclaim the acceptable year of the LORD.",
  },
  {
    reference: "ISAIAH 57:15",
    title: "GOD'S PRESENCE WITH THE HUMBLE AND BROKEN-HEARTED",
    verse:
      "For thus says the High and Lofty One who inhabits eternity, whose name is Holy: ‘I dwell in the high and holy place, with him who has a contrite and humble spirit, to revive the spirit of the humble, and to revive the heart of the contrite ones.’",
  },
  {
    reference: "MATTHEW 10:1",
    title: "AUTHORITY TO HEAL AND DELIVER",
    verse:
      "And when He had called His twelve disciples to Him, He gave them power over unclean spirits, to cast them out, and to heal all kinds of sickness and all kinds of disease.",
  },
  {
    reference: "MARK 3:13–15",
    title: "CALLED TO BE WITH JESUS AND SERVE",
    verse:
      "And He went up on the mountain and called to Him those He Himself wanted. And they came to Him. Then He appointed twelve, that they might be with Him and that He might send them out to preach, and to have power to heal sicknesses and to cast out demons.",
  },
  {
    reference: "LUKE 9:1–2",
    title: "PREACHING THE KINGDOM AND HEALING THE SICK",
    verse:
      "Then He called His twelve disciples together and gave them power and authority over all demons, and to cure diseases. He sent them to preach the kingdom of God and to heal the sick.",
  },
  {
    reference: "LUKE 10:19",
    title: "THE AUTHORITY GIVEN BY JESUS CHRIST",
    verse:
      "Behold, I give you the authority to trample on serpents and scorpions, and over all the power of the enemy, and nothing shall by any means hurt you.",
  },
];

const prayerCommitments = [
  "Divine Healing for the sick and suffering.",
  "The blessing of a child for childless couples.",
  "Deliverance and freedom from spiritual bondage.",
  "Peace, love and unity among family members.",
  "Restoration of broken relationships and marriages.",
  "God's comfort for the lonely, grieving and broken-hearted.",
  "Divine wisdom, guidance and direction for those facing difficult decisions.",
  "Financial provision and blessings upon the works of people's hands.",
  "Protection, education and a bright future for children.",
  "Salvation and spiritual growth for individuals and families.",
  "Strength, courage and hope for those going through trials and tribulations.",
];

const prayerNumbers = [
  "+91 8754054789",
  "+91 9677486631",
  "+91 8124013328",
  "+91 8754685724",
];

const supportWays = [
  {
    title: "PRAYER SUPPORT",
    description:
      "Kindly remember GOD’S FAMILY MINISTRY in your daily prayers. Pray for God's guidance, protection, strength and blessings upon all our ministry activities.",
  },
  {
    title: "FINANCIAL SUPPORT",
    description:
      "Kindly extend your generous and voluntary financial contributions towards our ministry activities, outreach programmes and charitable services.",
  },
  {
    title: "SUPPORT FOR THE POOR AND NEEDY",
    description:
      "Help us reach blind people, physically challenged individuals, leprosy-affected people, widows, orphans, beggars and destitute families.",
  },
  {
    title: "CHILDREN'S SUPPORT",
    description:
      "Join us in extending love, care, encouragement and assistance to orphaned and underprivileged children.",
  },
  {
    title: "GOSPEL AND EVANGELISM SUPPORT",
    description:
      "Help us spread the Gospel of Jesus Christ through evangelism, literature, social media and online ministry programmes.",
  },
  {
    title: "VOLUNTEER SUPPORT",
    description:
      "If you have a burden to serve God and humanity, we warmly welcome you to participate in our ministry activities according to your gifts, abilities and availability.",
  },
  {
    title: "SHARE OUR MINISTRY",
    description:
      "Kindly share our website, prayer services and YouTube channels with your relatives, friends, colleagues, neighbours and well-wishers.",
  },
];

const youtubeChannels = [
  "GOD’S FAMILY INDIA",
  "Pastor P. R. Pani",
  "ONLINE PRAYER TOWER INDIA",
  "BABY BLESSING",
];

function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="about-section-heading">
      {eyebrow && <span className="about-eyebrow">{eyebrow}</span>}
      <h2>{title}</h2>
      {description && <p>{description}</p>}
      <span className="about-heading-line" />
    </div>
  );
}

function PrayerContactNumbers() {
  return (
    <div className="about-contact-numbers">
      {prayerNumbers.map((number) => (
        <a
          href={`tel:${number.replace(/\s/g, "")}`}
          key={number}
          className="about-contact-number"
        >
          <Phone size={17} />
          <span>{number}</span>
        </a>
      ))}
    </div>
  );
}

function AboutUs() {
  return (
    <>
      <SEO
        title="About Us"
        description="Learn about GOD'S FAMILY INDIA, our Christian ministry, our vision, mission and commitment to serving God by serving His people."
        path="/about-us"
      />
      <main className="about-page">
        {/* PAGE HERO */}
        <section className="about-hero">
          <div className="about-hero-pattern" />
          <div className="container about-hero-content">
            <span className="about-hero-label">
              <HeartHandshake size={18} />
              GOD’S FAMILY – THE UNIVERSAL FAMILY
            </span>
            <h1>About Us</h1>
            <p>
              A worldwide spiritual family united in Holiness, Righteousness,
              Faith, Love, Care and Compassion.
            </p>
            <div className="about-hero-divider">
              <span />
              <Cross size={19} />
              <span />
            </div>
          </div>
        </section>

        {/* WELCOME AND INTRODUCTION */}
        <section className="about-welcome section">
          <div className="container">
            <div className="about-welcome-layout">
              <div className="about-welcome-symbol">
                <div className="about-welcome-icon">
                  <HeartHandshake size={76} strokeWidth={1.2} />
                </div>
                <span>GOD’S FAMILY</span>
                <small>THE UNIVERSAL FAMILY</small>
              </div>

              <div className="about-welcome-content">
                <span className="about-eyebrow">A HEARTFELT WELCOME</span>
                <h2>Respected and Beloved in Christ,</h2>
                <h3>
                  Warm Christian Greetings and a Hearty Welcome to GOD’S FAMILY
                  – The Universal Family!
                </h3>
                <p>
                  We lovingly welcome you to GOD’S FAMILY, a spiritual family
                  united in Holiness, Righteousness, Faith, Love, Care and
                  Compassion. We invite you to become a part of this worldwide
                  family of God's children, where people from every nation,
                  community, language and background can come together in the
                  love of our Lord Jesus Christ.
                </p>
                <p>
                  Come, let us join hands and hearts in prayer for the Peace,
                  Divine Protection, Healing, Deliverance and Salvation of the
                  whole world. Together, let us reach out to suffering
                  individuals and families, sharing the unconditional love of
                  God and bringing hope, comfort, encouragement and compassion
                  to those who need it most.
                </p>
              </div>
            </div>

            <div className="about-guiding-principle">
              <span>OUR GUIDING PRINCIPLE</span>
              <h2>“SERVICE TO MANKIND IS SERVICE TO GOD.”</h2>
            </div>
          </div>
        </section>

        {/* VISION, MISSION AND DIVINE CALLING */}
        <section className="about-vision-section section">
          <div className="container">
            <SectionHeading
              eyebrow="OUR PURPOSE AND CALLING"
              title="OUR VISION, MISSION AND DIVINE CALLING"
            />

            <div className="about-vision-intro">
              <div className="about-vision-icon">
                <Globe size={35} />
              </div>
              <p>
                GOD’S FAMILY MINISTRY is a worldwide expression of God's Truth,
                Power, Glory, Holiness, Righteousness, Love, Care and
                Compassion. Our mission is to reach out to the suffering,
                forgotten, rejected, neglected, helpless and broken-hearted
                people and families of the world, irrespective of their caste,
                creed, community, language, nationality or social background.
              </p>
            </div>

            <h3 className="about-list-heading">
              With the love and compassion of our Lord Jesus Christ, we desire
              to serve:
            </h3>

            <div className="about-people-grid">
              {peopleWeServe.map((person, index) => (
                <div className="about-people-item" key={person}>
                  <span className="about-list-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <p>{person}</p>
                </div>
              ))}
            </div>

            <div className="about-human-dignity">
              <Heart size={28} />
              <div>
                <p>
                  We believe that every human being is precious in the sight of
                  God and deserves to be loved, respected, cared for and treated
                  with dignity.
                </p>
                <p>
                  Our hearts are especially burdened for those who are suffering
                  from physical pain, emotional agony, spiritual struggles,
                  family problems, financial crises and various difficult
                  circumstances. We desire to stand beside them through prayer,
                  counselling, encouragement, practical support and the love of
                  Christ.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* JESUS CHRIST OUR EXAMPLE */}
        <section className="about-example-section section">
          <div className="container about-example-layout">
            <div className="about-example-symbol">
              <Cross size={76} strokeWidth={1.1} />
              <span>OUR LORD JESUS CHRIST</span>
              <small>OUR PERFECT EXAMPLE</small>
            </div>

            <div className="about-example-content">
              <span className="about-eyebrow">OUR FOUNDATION</span>
              <h2>OUR LORD JESUS CHRIST – OUR PERFECT EXAMPLE</h2>
              <p>
                The ministry of our Lord Jesus Christ teaches us to love, serve,
                care for and uplift those who are suffering. Jesus did not turn
                away from the poor, the sick, the needy or the broken-hearted.
                He reached out to them with love, mercy, healing and compassion.
              </p>
              <p>In Matthew 25:35–36, our Lord Jesus Christ teaches us:</p>
              <blockquote className="about-scripture-quote">
                “For I was hungry and you gave Me food; I was thirsty and you
                gave Me drink; I was a stranger and you took Me in; I was naked
                and you clothed Me; I was sick and you visited Me; I was in
                prison and you came to Me.”
                <cite>MATTHEW 25:35–36</cite>
              </blockquote>
              <p>
                Through these words, Jesus reminds us that whatever we do for
                those who are suffering and in need, we do as an expression of
                our love for Him.
              </p>
              <p>
                Therefore, our desire is to serve humanity with a sincere heart,
                following the footsteps of our Lord Jesus Christ.
              </p>
            </div>
          </div>
        </section>

        {/* PRAYER TOWER CONTACT STRIP */}
        <section className="about-prayer-strip">
          <div className="container about-prayer-strip-inner">
            <div>
              <span>ONLINE PRAYER TOWER CONTACT NUMBER</span>
              <h2>We are here to pray with you!</h2>
              <p>ONLINE PRAYER TOWER MOBILE NUMBER – WhatsApp No</p>
            </div>
            <PrayerContactNumbers />
          </div>
        </section>

        {/* BIBLICAL FOUNDATION */}
        <section className="about-biblical-section section">
          <div className="container">
            <SectionHeading
              eyebrow="ROOTED IN THE WORD OF GOD"
              title="OUR BIBLICAL FOUNDATION AND DIVINE CALLING"
              description="These precious Scriptures inspire and encourage us to continue our spiritual journey with faith, prayer, obedience, love and compassion."
            />

            <div className="about-biblical-grid">
              {biblicalFoundation.map((item, index) => (
                <article className="about-bible-card" key={item.reference}>
                  <div className="about-bible-card-top">
                    <span className="about-bible-number">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <BookOpen size={23} />
                  </div>
                  <span className="about-bible-reference">
                    {item.reference}
                  </span>
                  <h3>{item.title}</h3>
                  <p>“{item.verse}”</p>
                </article>
              ))}
            </div>

            <div className="about-biblical-closing">
              We desire to fulfil God's calling by proclaiming the Gospel,
              praying for the suffering, encouraging the discouraged and serving
              those who are in need.
            </div>
          </div>
        </section>

        {/* DIFFICULT SITUATIONS */}
        <section className="about-hope-section section">
          <div className="container">
            <div className="about-hope-content">
              <span className="about-eyebrow">YOU ARE NOT ALONE</span>
              <h2>
                ARE YOU OR YOUR FAMILY GOING THROUGH A DIFFICULT SITUATION?
              </h2>
              <h3>Beloved and Precious Friends in Christ,</h3>

              <p>
                Are you or any member of your family going through sickness,
                chronic diseases, physical suffering, emotional pain, family
                disputes, financial difficulties or spiritual struggles?
              </p>
              <p>
                Are you longing for the blessing of a child? Are you
                experiencing separation, divorce, misunderstandings between
                husband and wife, court cases, broken relationships or a lack of
                peace in your family?
              </p>
              <p>
                Are you struggling with fear, anxiety, loneliness,
                discouragement, oppression or other difficult situations in
                life?
              </p>
              <p>
                Perhaps you have been praying for a long time and are still
                waiting for an answer. Perhaps you feel that nobody understands
                your pain, nobody cares about your tears and nobody is there to
                support you during your difficult moments.
              </p>

              <div className="about-hope-highlight">
                <HeartHandshake size={35} />
                <h3>
                  PLEASE DO NOT LOSE HOPE! GOD LOVES YOU, AND YOUR LIFE IS
                  PRECIOUS IN HIS SIGHT.
                </h3>
              </div>

              <p>
                Remember that your present circumstances do not have to
                determine your future. There is always hope in Jesus Christ.
                Even when the road seems difficult and the darkness appears
                overwhelming, continue to trust in God, for He is our refuge,
                strength and ever-present help in times of trouble.
              </p>
              <p>
                You are not alone. We warmly invite you to contact GOD’S FAMILY
                PRAYER TOWER. Our prayer team is willing to stand with you in
                faith, intercede for your needs and encourage you through the
                Word of God.
              </p>
              <p>
                We will prayerfully bring your requests before the Lord for
                Divine Healing, Deliverance, Spiritual Anointing, Prophetic
                Encouragement, Miracles, Peace of Mind, Family Restoration and
                Heavenly Blessings, according to God's will and purpose.
              </p>
            </div>
          </div>
        </section>

        {/* COMMITMENT TO PRAYER */}
        <section className="about-commitment-section section">
          <div className="container">
            <SectionHeading
              eyebrow="UNITED IN FAITH AND PRAYER"
              title="OUR COMMITMENT TO PRAYER AND INTERCESSION"
              description="At GOD’S FAMILY MINISTRY, we believe in the power of sincere, united and persistent prayer."
            />

            <div className="about-commitment-intro">
              Every day, with a genuine burden for suffering individuals and
              families throughout the world, we offer prayers and intercessions.
              We also observe regular fasting prayers, seeking God's mercy,
              guidance, grace and intervention in the lives of those who are
              facing difficult circumstances.
            </div>

            <h3 className="about-list-heading">We earnestly pray for:</h3>

            <div className="about-prayer-list">
              {prayerCommitments.map((prayer, index) => (
                <div className="about-prayer-list-item" key={prayer}>
                  <span>
                    <Heart size={17} />
                  </span>
                  <p>{prayer}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* PRAYER REQUEST AND CONTACT */}
        <section className="about-prayer-support-section section">
          <div className="container">
            <div className="about-prayer-support-heading">
              <span className="about-eyebrow">
                WE WOULD LOVE TO PRAY WITH YOU
              </span>
              <h2>YOUR PRAYER REQUEST IS PRECIOUS TO US!</h2>
              <p>
                Whatever your need may be, please do not hesitate to share your
                prayer request with us. It will be our privilege to pray for you
                and your family.
              </p>
            </div>

            <div className="about-support-panel">
              <div className="about-support-panel-icon">
                <MessageCircle size={34} />
              </div>
              <div className="about-support-panel-content">
                <span>24/7 ONLINE PRAYER SUPPORT</span>
                <h3>WE ARE HERE TO PRAY WITH YOU!</h3>
                <p>
                  GOD’S FAMILY PRAYER TOWER warmly welcomes individuals and
                  families from every part of India and around the world to
                  share their prayer requests and receive prayer support.
                </p>
                <p>
                  For 24/7 ONLINE PRAYER SUPPORT, please contact us through the
                  following mobile and WhatsApp numbers:
                </p>
                <strong>WhatsApp / Mobile Numbers:</strong>
                <PrayerContactNumbers />
                <p className="about-prayer-support-note">
                  For Prayer and Healing Support: You may also contact us
                  through the above-mentioned mobile and WhatsApp numbers.
                </p>
                <p>
                  We invite you to connect with GOD’S FAMILY PRAYER TOWER,
                  Vellore, Tamil Nadu, India, and join us in prayer for Baby
                  Blessing, Divine Healing, Deliverance, Spiritual Anointing,
                  Prophetic Encouragement, Miracles, Divine Comfort and Heavenly
                  Blessings.
                </p>
                <p className="about-support-closing">
                  Come with faith. Come with hope. Come with your prayer
                  requests. Let us pray together and trust in the unfailing love
                  and grace of our Lord Jesus Christ!
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* JOIN HANDS */}
        <section className="about-join-section section">
          <div className="container">
            <SectionHeading
              eyebrow="LOVE, CARE, COMPASSION AND SERVICE"
              title="JOIN HANDS WITH GOD’S FAMILY MINISTRY – BE A BLESSING TO SOMEONE!"
            />

            <div className="about-join-content">
              <h3>Dear Friends, Brothers and Sisters in Christ,</h3>
              <p>
                The world is filled with people who are silently suffering,
                desperately waiting for someone to care, encourage and support
                them. Many poor and needy families are struggling to meet their
                daily needs. Many orphaned children are longing for love and
                protection. Many widows, blind people, physically challenged
                individuals, leprosy-affected people and destitute families are
                waiting for a helping hand.
              </p>
              <p>
                We sincerely believe that God has blessed us not merely to live
                for ourselves, but also to become a blessing to others.
              </p>
              <p>
                Therefore, we humbly invite you to join hands with GOD’S FAMILY
                MINISTRY and become a part of this mission of Love, Care,
                Compassion, Prayer and Service to Humanity.
              </p>
              <p>
                Your valuable prayers, encouragement, participation, voluntary
                contributions and generous financial support can help us extend
                this ministry to more suffering individuals and families.
              </p>
            </div>

            <div className="about-support-ways-heading">
              <HandHeart size={34} />
              <h2>
                YOUR SMALL CONTRIBUTION CAN BECOME A GREAT BLESSING IN SOMEONE'S
                LIFE!
              </h2>
              <p>You can support our ministry in the following ways:</p>
            </div>

            <div className="about-support-ways-grid">
              {supportWays.map((way, index) => (
                <article className="about-support-way-card" key={way.title}>
                  <span className="about-support-way-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div className="about-support-way-icon">
                    {index === 0 && <Heart size={24} />}
                    {index === 1 && <HandHeart size={24} />}
                    {index === 2 && <HelpingHand size={24} />}
                    {index === 3 && <Users size={24} />}
                    {index === 4 && <BookOpen size={24} />}
                    {index === 5 && <Church size={24} />}
                    {index === 6 && <Globe size={24} />}
                  </div>
                  <h3>{way.title}</h3>
                  <p>{way.description}</p>
                </article>
              ))}
            </div>

            <div className="about-join-closing">
              <p>
                Every prayer, every word of encouragement, every helping hand
                and every voluntary contribution is valuable to this mission.
              </p>
              <p>
                We humbly request you to stand with us and support GOD’S FAMILY
                MINISTRY as we continue serving suffering people and families
                with the love of Jesus Christ.
              </p>
              <h3>
                Together, let us bring HOPE to the hopeless, JOY to the
                sorrowful, COMFORT to the broken-hearted and LOVE to those who
                feel forgotten!
              </h3>
              <p>
                Let us make this world a better place through prayer, faith,
                love and compassion.
              </p>
              <strong>
                “LET US NOT LOVE IN WORD OR IN TONGUE, BUT IN DEED AND IN
                TRUTH.” – 1 JOHN 3:18
              </strong>
            </div>
          </div>
        </section>

        {/* CONTACT DETAILS */}
        <section className="about-contact-section section">
          <div className="container">
            <SectionHeading
              eyebrow="WE ARE HERE TO CONNECT WITH YOU"
              title="CONTACT US – WE WOULD LOVE TO HEAR FROM YOU!"
              description="For Prayer Requests, Prayer Support, Ministry Information, Membership, Volunteering, Donations and Sponsorship, kindly contact us."
            />

            <div className="about-contact-card">
              <div className="about-contact-card-icon">
                <Mail size={35} />
              </div>
              <h3>GOD’S FAMILY MINISTRY</h3>
              <h4>GOD’S FAMILY PRAYER TOWER</h4>
              <p>Vellore, Tamil Nadu, India.</p>
              <div className="about-email-list">
                <a href="mailto:godsfamily2000@gmail.com">
                  <Mail size={18} />
                  godsfamily2000@gmail.com
                </a>
                <a href="mailto:godsfamily2001@gmail.com">
                  <Mail size={18} />
                  godsfamily2001@gmail.com
                </a>
              </div>
              <PrayerContactNumbers />
            </div>
          </div>
        </section>

        {/* YOUTUBE CHANNELS */}
        <section className="about-youtube-section section">
          <div className="container">
            <div className="about-youtube-heading">
              <PlayCircle size={42} />
              <div>
                <span className="about-eyebrow">
                  WATCH, SUBSCRIBE AND SHARE
                </span>
                <h2>
                  JOIN OUR YOUTUBE CHANNELS – BE BLESSED AND BE A BLESSING!
                </h2>
              </div>
            </div>

            <div className="about-youtube-content">
              <p>
                Dear Beloved Friends, we warmly invite you to visit, subscribe
                to, like and share our YouTube channels.
              </p>
              <p>
                Through these channels, you can receive spiritual encouragement,
                Bible teachings, prayer programmes, Gospel messages and other
                faith-building content.
              </p>
              <h3>OUR YOUTUBE CHANNELS:</h3>
              <div className="about-youtube-list">
                {youtubeChannels.map((channel, index) => (
                  <div className="about-youtube-item" key={channel}>
                    <PlayCircle size={20} />
                    <span>{index + 1}.</span>
                    <strong>{channel}</strong>
                  </div>
                ))}
              </div>
              <p>
                Kindly subscribe to all our channels, watch our videos,
                encourage us through your valuable comments, and share our
                messages with your family members, friends and well-wishers.
              </p>
              <p>
                Your encouragement and support will help us reach more people
                with the Word of God and the message of Jesus Christ.
              </p>
            </div>
          </div>
        </section>

        {/* FINAL INVITATION */}
        <section className="about-final-section section">
          <div className="container">
            <div className="about-final-card">
              <div className="about-final-icon">
                <Sparkles size={35} />
              </div>
              <span className="about-eyebrow">A PERSONAL INVITATION</span>
              <h2>A HEARTFELT INVITATION TO YOU!</h2>
              <h3>Beloved Friends,</h3>

              <p>
                GOD’S FAMILY is not merely the name of a ministry; it is a
                vision of bringing people together as one universal family in
                the love of God.
              </p>
              <p>
                We warmly invite you to become a part of this wonderful
                spiritual family. Let us pray together, grow together in faith,
                support one another in difficult times and serve humanity with
                sincere hearts.
              </p>
              <p>
                If you are blessed, become a blessing to others. If you have
                received encouragement, encourage someone else. If you have
                experienced God's love, share that love with those who are
                longing for it.
              </p>
              <p>
                Let us extend our hands to the suffering, open our hearts to the
                needy and become instruments of God's love, peace and compassion
                throughout the world.
              </p>

              <div className="about-final-message">
                MAY THE LOVE OF GOD UNITE US, THE GRACE OF JESUS CHRIST
                STRENGTHEN US AND THE POWER OF THE HOLY SPIRIT GUIDE US IN EVERY
                STEP OF OUR MINISTRY!
              </div>

              <div className="about-founder-signature">
                <span>With love, prayers and Christian greetings,</span>
                <strong>Pastor P. R. Pani</strong>
                <span>Founder Cum President</span>
                <strong>GOD’S FAMILY MINISTRY</strong>
                <em>Serving God by Serving His People.</em>
              </div>

              <div className="about-final-blessing">
                MAY GOD BLESS YOU AND YOUR FAMILY ABUNDANTLY! AMEN.
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}

export default AboutUs;
