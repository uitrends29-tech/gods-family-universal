import {
  ArrowRight,
  HeartHandshake,
  Heart,
  House,
  Users,
  MessageCircle,
  PhoneCall,
  BookOpen,
  UserRound,
  HandHeart,
  ShieldCheck,
  BookMarked,
  Church,
  Cross,
  Mail,
  Phone,
  Send,
  HeartPulse,
  Sprout,
  Quote,
  HandHeart as CareIcon,
} from "lucide-react";

import "../../styles/pages/evangelism/followup-page.css";
import VideoContainer from "../../components/common/VideoContainer";
import requestedVideos from "../../data/youtubeVideos/requestedVideos";

const numbers = [
  "+91 8754054789",
  "+91 9677486631",
  "+91 8124013328",
  "+91 8754685724",
];

const emails = ["godsfamily2000@gmail.com", "godsfamily2001@gmail.com"];

const missionPoints = [
  "Maintain regular contact with people who receive the Gospel and participate in our ministry programmes.",
  "Encourage new believers to grow in their relationship with Jesus Christ.",
  "Visit individuals and families to offer prayer, encouragement and spiritual fellowship.",
  "Conduct cottage prayer meetings in homes and communities.",
  "Organise Bible study programmes to help people understand God's Word.",
  "Provide spiritual encouragement through WhatsApp, telephone and online communication.",
  "Pray for families facing sickness, suffering, financial difficulties and personal challenges.",
  "Encourage believers to participate in prayer meetings, worship and fellowship.",
  "Help people understand the importance of salvation, baptism and Christian living.",
  "Identify individuals and families who need special prayer and compassionate support.",
  "Encourage unity, forgiveness, love and mutual care among believers.",
  "Guide and encourage believers to share the Gospel and serve others.",
];

const activities = [
  {
    number: "01",
    icon: House,
    title: "House Visit Ministry",
    description:
      "We believe that visiting people in their homes is a meaningful way to demonstrate Christian love and compassion. Through house visits, we seek to understand the needs of individuals and families, encourage them through God's Word and pray with them.",
    detail:
      "Our house visits focus especially on people who are sick, elderly, lonely, disabled, distressed or unable to attend regular prayer meetings.",
    className: "followup-house",
  },
  {
    number: "02",
    icon: Users,
    title: "Cottage Prayer Meetings",
    description:
      "GOD’S FAMILY encourages families and communities to organise cottage prayer meetings in their homes.",
    detail:
      "These gatherings provide opportunities for people to come together for prayer, worship, Bible reading, testimonies and spiritual fellowship. Through cottage prayer meetings, we desire to strengthen family relationships, encourage faith and bring the message of Jesus Christ into homes and neighbourhoods.",
    className: "followup-cottage",
  },
  {
    number: "03",
    icon: MessageCircle,
    title: "WhatsApp Follow-Up Ministry",
    description:
      "We use WhatsApp communication to remain connected with individuals and families who desire regular prayer and spiritual encouragement.",
    list: [
      "Bible verses and God's promises.",
      "Daily prayer points and spiritual encouragement.",
      "Invitations to online prayer meetings.",
      "Information about fasting prayer programmes.",
      "Christian teachings and messages.",
      "Words of hope for people facing difficult circumstances.",
      "Updates about GOD’S FAMILY ministry activities.",
    ],
    className: "followup-whatsapp",
  },
  {
    number: "04",
    icon: PhoneCall,
    title: "Telephone Prayer and Encouragement",
    description:
      "We seek to provide prayerful encouragement through telephone communication, subject to the availability of our ministry team.",
    detail:
      "People may contact us to share their prayer requests, seek spiritual encouragement and request information about our prayer programmes.",
    className: "followup-telephone",
  },
  {
    number: "05",
    icon: BookOpen,
    title: "Bible Study Ministry",
    description:
      "The Word of God is essential for spiritual growth. Therefore, we encourage individuals and families to participate in Bible study programmes to understand God's Word and apply its teachings in everyday life.",
    list: [
      "Knowing Almighty God and His Word.",
      "Understanding the life and teachings of Jesus Christ.",
      "Learning about salvation and eternal life.",
      "Growing in faith, prayer and obedience.",
      "Developing Christian character.",
      "Understanding forgiveness, love and compassion.",
      "Learning to live a holy and meaningful Christian life.",
      "Encouraging families to read and study the Bible together.",
    ],
    className: "followup-bible",
  },
  {
    number: "06",
    icon: UserRound,
    title: "New Believers’ Follow-Up",
    description:
      "We give special attention to people who have recently accepted Jesus Christ as their Lord and Saviour.",
    detail:
      "We encourage them to read the Bible, pray regularly, attend Christian fellowship, understand the importance of baptism and grow in their faith. Our desire is to help every new believer become a strong and faithful follower of Jesus Christ.",
    className: "followup-new-believers",
  },
  {
    number: "07",
    icon: HeartHandshake,
    title: "Family Prayer and Fellowship",
    description:
      "We encourage families to pray together, read the Bible together and build their homes upon Christian values.",
    detail:
      "We also remember families experiencing misunderstandings, conflicts, separation, sickness, financial struggles and other difficulties in our prayers.",
    className: "followup-family",
  },
  {
    number: "08",
    icon: HandHeart,
    title: "Encouragement and Compassionate Care",
    description:
      "We seek to reach out to people who are discouraged, lonely, suffering or in need of spiritual support.",
    detail:
      "Our ministry aims to demonstrate the love of Christ through kind words, prayer, encouragement, personal visits and practical compassion wherever possible.",
    className: "followup-care",
  },
];

const scriptures = [
  {
    reference: "MATTHEW 28:19–20",
    verse:
      "Go ye therefore, and teach all nations, baptizing them in the name of the Father, and of the Son, and of the Holy Ghost: Teaching them to observe all things whatsoever I have commanded you: and, lo, I am with you alway, even unto the end of the world. Amen.",
  },
  {
    reference: "GALATIANS 6:2",
    verse: "Bear ye one another's burdens, and so fulfil the law of Christ.",
  },
  {
    reference: "HEBREWS 10:24–25",
    verse:
      "And let us consider one another to provoke unto love and to good works: Not forsaking the assembling of ourselves together, as the manner of some is; but exhorting one another: and so much the more, as ye see the day approaching.",
  },
  {
    reference: "ACTS 2:42",
    verse:
      "And they continued stedfastly in the apostles' doctrine and fellowship, and in breaking of bread, and in prayers.",
  },
  {
    reference: "1 THESSALONIANS 5:11",
    verse:
      "Wherefore comfort yourselves together, and edify one another, even as also ye do.",
  },
  {
    reference: "COLOSSIANS 3:16",
    verse:
      "Let the word of Christ dwell in you richly in all wisdom; teaching and admonishing one another in psalms and hymns and spiritual songs, singing with grace in your hearts to the Lord.",
  },
  {
    reference: "JOHN 13:34–35",
    verse:
      "A new commandment I give unto you, That ye love one another; as I have loved you, that ye also love one another. By this shall all men know that ye are my disciples, if ye have love one to another.",
  },
  {
    reference: "1 PETER 4:10",
    verse:
      "As every man hath received the gift, even so minister the same one to another, as good stewards of the manifold grace of God.",
  },
];

function FollowUp() {
  const prayerLink =
    "https://wa.me/918754054789?text=Hello%20GOD%E2%80%99S%20FAMILY%2C%20I%20would%20like%20to%20share%20my%20prayer%20request.";

  return (
    <main className="followup-page">
      {/* HERO */}
      <section className="followup-hero">
        <div className="followup-hero-orbit followup-orbit-one"></div>
        <div className="followup-hero-orbit followup-orbit-two"></div>

        <div className="followup-hero-inner">
          <div className="followup-hero-icon">
            <HeartHandshake size={34} strokeWidth={1.4} />
          </div>

          <span className="followup-hero-overline">
            GOD’S FAMILY – THE UNIVERSAL FAMILY
          </span>

          <h1>
            FOLLOW<span>-UP</span>
          </h1>

          <div className="followup-hero-rule"></div>

          <h2>Walking Together in Faith, Love, Prayer and Fellowship</h2>

          <blockquote>
            “BEAR YE ONE ANOTHER'S BURDENS, AND SO FULFIL THE LAW OF CHRIST.”
          </blockquote>

          <span className="followup-hero-reference">GALATIANS 6:2 (KJV)</span>

          <a href="#followup-introduction" className="followup-hero-button">
            Explore Follow-Up Ministry <ArrowRight size={17} />
          </a>
        </div>

        <div className="followup-hero-bottom">
          <span>LOVE</span>
          <span className="followup-hero-dot"></span>
          <span>ENCOURAGE</span>
          <span className="followup-hero-dot"></span>
          <span>STRENGTHEN</span>
          <span className="followup-hero-dot"></span>
          <span>CARE</span>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="followup-introduction" id="followup-introduction">
        <div className="followup-intro-sidebar">
          <span className="followup-vertical-label">A CONTINUING JOURNEY</span>
          <div className="followup-sidebar-line"></div>
          <Heart size={22} />
        </div>

        <div className="followup-intro-main">
          <span className="followup-section-kicker">INTRODUCTION</span>
          <h2>
            Welcome to GOD’S FAMILY
            <em> FOLLOW-UP MINISTRY!</em>
          </h2>

          <div className="followup-intro-lead">
            <Quote size={25} />
            <p>
              Sharing the Gospel of Jesus Christ is not the end of our
              responsibility; it is the beginning of a beautiful spiritual
              journey.
            </p>
          </div>

          <div className="followup-intro-columns">
            <div>
              <p>
                At GOD’S FAMILY, we believe that sharing the Gospel of Jesus
                Christ is not the end of our responsibility; it is the beginning
                of a beautiful spiritual journey. Every person who receives the
                Word of God needs love, encouragement, prayer, spiritual
                guidance and fellowship to grow in faith and become firmly
                rooted in Christ.
              </p>

              <p>
                Our Follow-Up Ministry is dedicated to maintaining loving
                contact with individuals and families who participate in our
                prayer meetings, evangelistic programmes, worship services and
                other ministry activities. We desire to encourage every believer
                to develop a personal relationship with Jesus Christ, understand
                the Holy Bible and live a life that reflects God's love.
              </p>
            </div>

            <div>
              <p>
                We understand that people face many challenges in their daily
                lives. Some need prayer, some need spiritual guidance, some need
                encouragement, and others simply need someone to visit them,
                listen to them and stand beside them.
              </p>

              <p>
                Therefore, through personal visits, cottage prayer meetings,
                WhatsApp communication, telephone contact and Bible study
                programmes, GOD’S FAMILY seeks to strengthen believers and
                encourage families in their spiritual journey.
              </p>

              <p className="followup-intro-emphasis">
                Our desire is not merely to reach people, but to remain
                connected with them in Christian love, prayer and fellowship.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* VISION */}
      <section className="followup-vision">
        <div className="followup-vision-decoration"></div>
        <div className="followup-vision-content">
          <div className="followup-vision-symbol">
            <Sprout size={42} strokeWidth={1.3} />
          </div>

          <span>OUR VISION</span>
          <h2>Every Believer Growing, Every Family Connected</h2>

          <p>
            Our vision is to establish a loving spiritual family in which every
            individual and household is encouraged to grow in faith, remain
            connected with God's Word and experience the fellowship of
            believers.
          </p>

          <p>
            We desire to see people strengthened in their faith, families united
            in love, new believers established in Christ and more people
            becoming active participants in God's work.
          </p>

          <div className="followup-vision-caption">
            <Heart size={18} />
            Growing together through faith, love and fellowship.
          </div>
        </div>
      </section>

      {/* MISSION */}
      <section className="followup-mission">
        <div className="followup-mission-heading">
          <span className="followup-section-kicker">OUR MISSION</span>
          <h2>How We Serve and Strengthen Others</h2>
          <p>
            The mission of GOD’S FAMILY Follow-Up Ministry is to care for
            believers, encourage families and help people continue growing in
            Christ.
          </p>
        </div>

        <div className="followup-mission-layout">
          <div className="followup-mission-visual">
            <div className="followup-mission-visual-inner">
              <HeartHandshake size={65} strokeWidth={1.1} />
              <span>ONE FAMILY</span>
              <strong>IN CHRIST</strong>
              <div className="followup-mission-visual-line"></div>
              <small>Walking together in love and faith</small>
            </div>
          </div>

          <div className="followup-mission-list">
            {missionPoints.map((point, index) => (
              <div className="followup-mission-item" key={point}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <p>{point}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRAYER REQUEST BAND */}
      <section className="followup-prayer-band">
        <div className="followup-prayer-band-icon">
          <MessageCircle size={31} />
        </div>
        <div>
          <span>WE WOULD BE GLAD TO PRAY WITH YOU</span>
          <h2>Submit Your Prayer Request</h2>
          <p>Share your prayer needs with GOD’S FAMILY through WhatsApp.</p>
        </div>
        <a href={prayerLink} target="_blank" rel="noreferrer">
          Share Prayer Request <ArrowRight size={17} />
        </a>
      </section>

      {/* ACTIVITIES */}
      <section className="followup-activities">
        <div className="followup-activities-heading">
          <span className="followup-section-kicker">OUR WORK IN ACTION</span>
          <h2>Our Follow-Up Activities</h2>
          <p>
            Practical ways through which we stay connected, care for people and
            encourage spiritual growth.
          </p>
        </div>

        <div className="followup-activities-list">
          {activities.map((activity) => {
            const Icon = activity.icon;

            return (
              <article
                className={`followup-activity ${activity.className}`}
                key={activity.number}
              >
                <div className="followup-activity-number">
                  {activity.number}
                </div>

                <div className="followup-activity-icon">
                  <Icon size={29} strokeWidth={1.5} />
                </div>

                <div className="followup-activity-content">
                  <h3>{activity.title}</h3>
                  <p>{activity.description}</p>

                  {activity.detail && <p>{activity.detail}</p>}

                  {activity.list && (
                    <ul>
                      {activity.list.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* IMPORTANCE */}
      <section className="followup-importance">
        <div className="followup-importance-left">
          <span>WHY WE CONTINUE TO CARE</span>
          <h2>Why Is Follow-Up Ministry Important?</h2>
          <div className="followup-importance-mark">
            <HeartPulse size={43} strokeWidth={1.2} />
          </div>
        </div>

        <div className="followup-importance-right">
          <p>
            The Christian journey is not always easy. Every believer needs
            encouragement, fellowship, prayer and guidance.
          </p>

          <p>
            A person who receives the Gospel may still have questions, struggles
            and difficulties. New believers especially need spiritual guidance
            to understand the Bible, develop a prayer life and remain strong in
            faith.
          </p>

          <p>
            Follow-up ministry helps people remain connected with the fellowship
            of believers and encourages them to continue growing in Christ.
          </p>

          <div className="followup-importance-quote">
            We believe that every soul is precious to God. Therefore, we desire
            to care for people with patience, love and compassion, remembering
            that spiritual growth is a continuous journey.
          </div>
        </div>
      </section>

      {/* BIBLE VERSES */}
      <section className="followup-scriptures">
        <div className="followup-scriptures-heading">
          <div className="followup-scriptures-book">
            <BookOpen size={31} />
          </div>
          <span>THE WORD THAT GUIDES OUR CARE</span>
          <h2>Holy Bible Verses About Follow-Up, Love and Fellowship</h2>
          <p>Scriptures from the King James Version (KJV)</p>
        </div>

        <div className="followup-scripture-list">
          {scriptures.map((scripture, index) => (
            <article className="followup-scripture" key={scripture.reference}>
              <span className="followup-scripture-index">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div>
                <h3>{scripture.reference}</h3>
                <p>“{scripture.verse}”</p>
              </div>
              <BookMarked size={19} className="followup-scripture-mark" />
            </article>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section className="followup-contact">
        <div className="followup-contact-heading">
          <span>LET US WALK WITH YOU</span>
          <h2>We Welcome Your Contact</h2>
          <p>
            You are welcome to contact us for prayer, house visits, cottage
            prayer meetings, Bible study and spiritual fellowship. All
            arrangements will be made according to availability and mutual
            convenience.
          </p>
        </div>

        <div className="followup-contact-grid">
          <div className="followup-contact-panel">
            <div className="followup-contact-panel-icon">
              <Phone size={24} />
            </div>
            <h3>WhatsApp / Mobile Numbers</h3>
            <div className="followup-contact-details">
              {numbers.map((number) => (
                <a href={`tel:${number.replace(/\s/g, "")}`} key={number}>
                  <PhoneCall size={16} />
                  {number}
                </a>
              ))}
            </div>
          </div>

          <div className="followup-contact-panel followup-email-panel">
            <div className="followup-contact-panel-icon">
              <Mail size={24} />
            </div>
            <h3>Email Addresses</h3>
            <div className="followup-contact-details">
              {emails.map((email) => (
                <a href={`mailto:${email}`} key={email}>
                  <Mail size={16} />
                  {email}
                </a>
              ))}
            </div>
            <div className="followup-contact-note">
              <Heart size={17} />
              We welcome your prayer requests and fellowship enquiries.
            </div>
          </div>
        </div>
      </section>

      {/* SUPPORT */}
      <section className="followup-support">
        <div className="followup-support-inner">
          <div className="followup-support-icon">
            <HandHeart size={45} strokeWidth={1.2} />
          </div>

          <div className="followup-support-content">
            <span>STAND WITH THIS MINISTRY</span>
            <h2>Support Our Follow-Up Ministry</h2>

            <p>
              GOD’S FAMILY is committed to reaching people, nurturing new
              believers, strengthening families and extending love and
              compassion to those who need encouragement and support.
            </p>

            <p>
              Your voluntary financial contributions can help us continue house
              visits, cottage prayer meetings, Bible study programmes,
              evangelism, follow-up activities and compassionate outreach.
            </p>

            <p>
              We sincerely welcome every cheerful contribution according to
              one's willingness and ability.
            </p>

            <blockquote>
              “And let us not be weary in well doing: for in due season we shall
              reap, if we faint not.”
              <strong> GALATIANS 6:9 (KJV)</strong>
            </blockquote>
          </div>
        </div>
      </section>

      <VideoContainer
        title="Ministry Videos"
        categories={[requestedVideos.evangelismMinistry]}
        columns={3}
      />
      {/* CLOSING */}
      <section className="followup-closing">
        <div className="followup-closing-heart">
          <HeartHandshake size={37} strokeWidth={1.3} />
        </div>

        <span>OUR MOTTO</span>

        <h2>
          WE LOVE, WE CARE, WE SHARE AND WE PRAY FOR THE FAMILIES OF THE WORLD.
        </h2>

        <div className="followup-closing-rule"></div>

        <h3>GOD’S FAMILY – SERVING GOD BY SERVING HIS PEOPLE.</h3>

        <p>
          May Almighty God bless everyone who participates in this ministry. May
          He strengthen every believer, unite every family and help us become
          instruments of His love, peace and compassion. Together, let us
          continue to walk in faith, serve in love and bring hope to the
          families of the world.
        </p>

        <strong className="followup-amen">Amen.</strong>

        <div className="followup-founder">
          <span>Pastor P. R. Pani</span>
          <small>Founder Cum President</small>
          <small>GOD’S FAMILY – The universal Family</small>
        </div>
      </section>
    </main>
  );
}

export default FollowUp;
