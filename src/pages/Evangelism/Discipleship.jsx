import {
  ArrowRight,
  BookOpen,
  BookText,
  Cross,
  Heart,
  HandHeart,
  Users,
  GraduationCap,
  Church,
  MessageCircle,
  Mail,
  Phone,
  Globe2,
  HeartHandshake,
  Sprout,
  ShieldCheck,
  Target,
  Lightbulb,
  CheckCircle2,
  Quote,
  Send,
  Sparkles,
} from "lucide-react";

import "../../styles/pages/evangelism/discipleship-page.css";
import VideoContainer from "../../components/common/VideoContainer";
import requestedVideos from "../../data/youtubeVideos/requestedVideos";

const whatsappNumbers = [
  { display: "+91 8754 054789", number: "918754054789" },
  { display: "+91 9677 486631", number: "919677486631" },
  { display: "+91 8124 013328", number: "918124013328" },
  { display: "+91 8754 685724", number: "918754685724" },
];

const prayerMessage =
  "Hello GOD'S FAMILY, I would like to know more about your Discipleship Ministry.";

const missionPoints = [
  "Teach the Word of God faithfully and systematically.",
  "Help new believers understand the Gospel and the foundations of Christian faith.",
  "Encourage regular Bible reading, meditation and personal prayer.",
  "Develop spiritual maturity and Christ-like character.",
  "Teach the importance of repentance, faith, forgiveness and obedience.",
  "Encourage believers to live holy and meaningful Christian lives.",
  "Strengthen families through biblical values and Christian fellowship.",
  "Prepare believers to share the Gospel and become witnesses of Jesus Christ.",
  "Encourage active participation in prayer meetings, worship and ministry activities.",
  "Help believers identify and use their God-given gifts to serve others.",
  "Develop a spirit of love, humility, unity and compassion.",
  "Encourage every disciple to help others grow in their faith.",
];

const programmes = [
  {
    number: "01",
    icon: BookOpen,
    title: "BIBLE TEACHING AND STUDY",
    paragraphs: [
      "The Holy Bible is the foundation of Christian faith and living. We encourage believers to study the Scriptures to understand God's character, His promises, His commandments and His plan for humanity.",
      "Our Bible teaching programmes aim to help participants understand the Old Testament, the New Testament, the life and teachings of Jesus Christ, the early Church and important Christian doctrines.",
    ],
  },
  {
    number: "02",
    icon: Sprout,
    title: "NEW BELIEVERS' DISCIPLESHIP",
    paragraphs: [
      "We give special attention to those who have recently accepted Jesus Christ as their Lord and Saviour. We encourage new believers to understand:",
    ],
    bullets: [
      "The meaning of salvation through Jesus Christ.",
      "Repentance and forgiveness of sins.",
      "The importance of faith and obedience.",
      "The meaning and significance of baptism.",
      "The importance of prayer and Bible reading.",
      "Christian fellowship and worship.",
      "The guidance of the Holy Spirit.",
      "The responsibility of sharing the Gospel.",
    ],
  },
  {
    number: "03",
    icon: Heart,
    title: "PRAYER AND SPIRITUAL GROWTH",
    paragraphs: [
      "Prayer is an essential part of every believer's life. We encourage disciples to develop a consistent prayer life, seek God's guidance and grow in faith through personal and united prayer.",
    ],
  },
  {
    number: "04",
    icon: ShieldCheck,
    title: "CHRISTIAN CHARACTER DEVELOPMENT",
    paragraphs: [
      "A true disciple of Jesus Christ should seek to reflect His character through love, humility, kindness, patience, forgiveness, faithfulness and self-control.",
      "We encourage believers to practise these values in their homes, workplaces, churches and communities.",
    ],
  },
  {
    number: "05",
    icon: Users,
    title: "FAMILY DISCIPLESHIP",
    paragraphs: [
      "We believe that families have an important role in spiritual growth. We encourage parents, children and family members to pray together, read the Bible together and build their homes upon the teachings of Jesus Christ.",
    ],
  },
  {
    number: "06",
    icon: Globe2,
    title: "EVANGELISM AND WITNESSING",
    paragraphs: [
      "Every disciple is called to share the Good News of Jesus Christ. We encourage believers to share their faith through personal testimonies, Gospel literature, social media, community outreach and Christian fellowship.",
    ],
  },
  {
    number: "07",
    icon: HandHeart,
    title: "CHRISTIAN SERVICE AND LEADERSHIP",
    paragraphs: [
      "We encourage believers to identify their God-given abilities and use them to serve God and fellow human beings. Through ministry participation, disciples learn the importance of responsibility, teamwork, humility and faithful service.",
    ],
  },
  {
    number: "08",
    icon: HeartHandshake,
    title: "FELLOWSHIP AND SPIRITUAL ENCOURAGEMENT",
    paragraphs: [
      "We encourage believers to remain connected with one another through prayer meetings, Bible studies, fellowship gatherings and online meetings. Spiritual fellowship helps Christians encourage one another and remain strong in faith.",
    ],
  },
];

const teachingSubjects = [
  "Almighty God and His Creation.",
  "The Life, Ministry and Teachings of Jesus Christ.",
  "Salvation and Eternal Life.",
  "Repentance and Forgiveness.",
  "Faith and Trust in God.",
  "Prayer and Fasting.",
  "The Holy Bible and Its Teachings.",
  "The Person and Work of the Holy Spirit.",
  "Christian Character and Holy Living.",
  "Love, Compassion and Forgiveness.",
  "Marriage and Family Life.",
  "Christian Fellowship and Unity.",
  "Baptism and the Lord's Supper.",
  "Evangelism and Soul Winning.",
  "The Great Commission.",
  "Spiritual Gifts and Christian Service.",
  "Perseverance During Trials and Difficulties.",
  "The Second Coming of Jesus Christ and Biblical Hope.",
];

const scriptures = [
  {
    reference: "Matthew 28:19–20",
    text: "Go ye therefore, and teach all nations, baptizing them in the name of the Father, and of the Son, and of the Holy Ghost: Teaching them to observe all things whatsoever I have commanded you: and, lo, I am with you alway, even unto the end of the world. Amen.",
  },
  {
    reference: "2 Timothy 2:2",
    text: "And the things that thou hast heard of me among many witnesses, the same commit thou to faithful men, who shall be able to teach others also.",
  },
  {
    reference: "Colossians 2:6–7",
    text: "As ye have therefore received Christ Jesus the Lord, so walk ye in him: Rooted and built up in him, and stablished in the faith, as ye have been taught, abounding therein with thanksgiving.",
  },
  {
    reference: "2 Peter 3:18",
    text: "But grow in grace, and in the knowledge of our Lord and Saviour Jesus Christ. To him be glory both now and for ever. Amen.",
  },
  {
    reference: "John 8:31–32",
    text: "Then said Jesus to those Jews which believed on him, If ye continue in my word, then are ye my disciples indeed; And ye shall know the truth, and the truth shall make you free.",
  },
  {
    reference: "Luke 9:23",
    text: "And he said to them all, If any man will come after me, let him deny himself, and take up his cross daily, and follow me.",
  },
  {
    reference: "Ephesians 4:11–13",
    text: "And he gave some, apostles; and some, prophets; and some, evangelists; and some, pastors and teachers; For the perfecting of the saints, for the work of the ministry, for the edifying of the body of Christ: Till we all come in the unity of the faith, and of the knowledge of the Son of God, unto a perfect man, unto the measure of the stature of the fulness of Christ:",
  },
  {
    reference: "1 Peter 2:2",
    text: "As newborn babes, desire the sincere milk of the word, that ye may grow thereby:",
  },
];

function DiscipleshipWhatsAppLinks({ compact = false }) {
  return (
    <div className={`discipleship-whatsapp-links ${compact ? "compact" : ""}`}>
      {whatsappNumbers.map((item) => (
        <a
          key={item.number}
          href={`https://wa.me/${item.number}?text=${encodeURIComponent(prayerMessage)}`}
          target="_blank"
          rel="noreferrer"
        >
          <MessageCircle size={16} />
          {item.display}
          <ArrowRight size={14} />
        </a>
      ))}
    </div>
  );
}

function DiscipleshipPrayerContacts({ online = false }) {
  return (
    <section
      className={`discipleship-prayer-contact ${
        online ? "discipleship-prayer-contact-light" : ""
      }`}
    >
      <div className="discipleship-prayer-contact-inner">
        <div className="discipleship-prayer-contact-heading">
          <span className="discipleship-eyebrow">
            {online
              ? "STAY CONNECTED IN PRAYER"
              : "WE ARE HERE TO PRAY WITH YOU"}
          </span>
          <h2>
            {online ? "ONLINE PRAYER TOWER CONTACT" : "PRAYER TOWER CONTACT"}
          </h2>
          <p>
            Connect with GOD’S FAMILY through our WhatsApp prayer contact
            numbers.
          </p>
        </div>

        <div className="discipleship-prayer-contact-grid">
          <div className="discipleship-prayer-contact-label">
            <Phone size={25} />
            <div>
              <strong>
                {online
                  ? "ONLINE PRAYER TOWER CALL PHONE NUMBER"
                  : "PRAYER TOWER CALL PHONE NUMBER"}
              </strong>
              <span>WhatsApp contact numbers</span>
            </div>
          </div>

          <div className="discipleship-prayer-contact-label">
            <MessageCircle size={25} />
            <div>
              <strong>
                {online
                  ? "ONLINE PRAYER TOWER CALL CONTACT NUMBER"
                  : "PRAYER TOWER CALL CONTACT NUMBER"}
              </strong>
              <span>Prayer support and spiritual guidance</span>
            </div>
          </div>
        </div>

        <DiscipleshipWhatsAppLinks compact />
      </div>
    </section>
  );
}

export default function Discipleship() {
  return (
    <main className="discipleship-page">
      {/* HERO */}
      <section className="discipleship-hero">
        <div className="discipleship-hero-pattern" />
        <div className="discipleship-hero-content">
          <span className="discipleship-hero-label">
            GOD’S FAMILY – THE UNIVERSAL FAMILY
          </span>

          <div className="discipleship-hero-icon">
            <BookOpen size={36} />
          </div>

          <h1>GOD’S FAMILY DISCIPLESHIP MINISTRY</h1>

          <p className="discipleship-hero-subtitle">
            Making Disciples of Jesus Christ – Growing in Faith, Truth and
            Spiritual Maturity
          </p>

          <div className="discipleship-hero-verse">
            “GO YE THEREFORE, AND TEACH ALL NATIONS…”
            <span>MATTHEW 28:19 (KJV)</span>
          </div>

          <a
            href="#discipleship-introduction"
            className="discipleship-hero-link"
          >
            Explore Our Ministry <ArrowRight size={17} />
          </a>
        </div>

        <div className="discipleship-hero-side-text">GROW IN CHRIST</div>
      </section>

      {/* INTRODUCTION */}
      <section
        className="discipleship-introduction"
        id="discipleship-introduction"
      >
        <div className="discipleship-intro-visual">
          <div className="discipleship-intro-visual-inner">
            <div className="discipleship-intro-book">
              <BookOpen size={56} />
            </div>
            <span>LEARN</span>
            <span className="discipleship-intro-visual-divider" />
            <span>FOLLOW</span>
            <span className="discipleship-intro-visual-divider" />
            <span>GROW IN CHRIST</span>
          </div>
          <div className="discipleship-intro-visual-caption">
            ROOTED IN THE WORD OF GOD
          </div>
        </div>

        <div className="discipleship-intro-copy">
          <span className="discipleship-eyebrow">
            OUR DISCIPLESHIP MINISTRY
          </span>
          <h2>A Lifelong Journey of Faith and Spiritual Growth</h2>

          <p>
            Christian discipleship is a lifelong journey of learning, following
            and becoming more like our Lord and Saviour Jesus Christ. It is not
            merely about knowing the teachings of the Bible, but also about
            putting God's Word into practice in our daily lives.
          </p>

          <p>
            At GOD’S FAMILY, we believe that every person who accepts Jesus
            Christ should be encouraged to grow spiritually, understand the Holy
            Bible, develop a meaningful prayer life and become a faithful
            follower of Christ.
          </p>

          <p>
            Our Discipleship Ministry is dedicated to teaching the Word of God,
            strengthening new believers, nurturing spiritual maturity and
            preparing Christians to become faithful witnesses of Jesus Christ.
            Through Bible study, prayer meetings, spiritual teaching, personal
            guidance, fellowship and ministry activities, we seek to help
            believers build a strong foundation in Christ.
          </p>

          <p>
            Our desire is to see individuals and families grow in faith, develop
            Christ-like character, live according to biblical principles and
            serve God with love and dedication.
          </p>

          <p>
            We do not want people merely to hear about Jesus Christ; we desire
            to help them know Him, follow Him, obey His Word and reflect His
            love in their lives.
          </p>
        </div>
      </section>

      {/* VISION */}
      <section className="discipleship-vision">
        <div className="discipleship-vision-symbol">
          <Target size={42} />
        </div>
        <div className="discipleship-vision-content">
          <span className="discipleship-eyebrow">OUR VISION</span>
          <h2>Building a Spiritually Mature Christian Community</h2>
          <p>
            Our vision is to develop a strong and spiritually mature Christian
            community in which believers are firmly rooted in the Word of God,
            united in faith and committed to following Jesus Christ.
          </p>
          <p>
            We desire to see new believers become mature disciples, families
            become centres of prayer and fellowship, and Christians become
            faithful servants who share the Gospel and encourage others to
            follow Christ.
          </p>
        </div>
      </section>

      {/* MISSION */}
      <section className="discipleship-mission">
        <div className="discipleship-section-heading">
          <span className="discipleship-eyebrow">
            OUR PURPOSE AND COMMITMENT
          </span>
          <h2>OUR MISSION</h2>
          <p>
            The mission of GOD’S FAMILY Discipleship Ministry is to nurture
            believers through the truth of God's Word.
          </p>
        </div>

        <div className="discipleship-mission-grid">
          {missionPoints.map((point, index) => (
            <article className="discipleship-mission-card" key={point}>
              <span className="discipleship-mission-number">
                {String(index + 1).padStart(2, "0")}
              </span>
              <CheckCircle2 size={20} />
              <p>{point}</p>
            </article>
          ))}
        </div>
      </section>

      {/* PRAYER CONTACT 1 */}
      <DiscipleshipPrayerContacts />

      {/* DISCIPLESHIP PROGRAMMES */}
      <section className="discipleship-programmes">
        <div className="discipleship-section-heading">
          <span className="discipleship-eyebrow">
            LEARNING AND GROWING TOGETHER
          </span>
          <h2>OUR DISCIPLESHIP PROGRAMMES</h2>
          <p>
            Helping believers grow through biblical teaching, prayer, fellowship
            and Christian service.
          </p>
        </div>

        <div className="discipleship-programme-list">
          {programmes.map((programme) => {
            const ProgrammeIcon = programme.icon;

            return (
              <article
                className="discipleship-programme-card"
                key={programme.number}
              >
                <div className="discipleship-programme-number">
                  {programme.number}
                </div>

                <div className="discipleship-programme-icon">
                  <ProgrammeIcon size={27} />
                </div>

                <div className="discipleship-programme-content">
                  <h3>{programme.title}</h3>

                  {programme.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}

                  {programme.bullets && (
                    <ul className="discipleship-programme-bullets">
                      {programme.bullets.map((bullet) => (
                        <li key={bullet}>
                          <CheckCircle2 size={16} />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* TEACHING SUBJECTS */}
      <section className="discipleship-subjects">
        <div className="discipleship-subjects-heading">
          <div>
            <span className="discipleship-eyebrow">
              GROWING IN BIBLICAL KNOWLEDGE
            </span>
            <h2>IMPORTANT SUBJECTS IN OUR DISCIPLESHIP TEACHING</h2>
            <p>
              Our discipleship programmes may include the following subjects:
            </p>
          </div>
          <div className="discipleship-subjects-icon">
            <GraduationCap size={54} />
          </div>
        </div>

        <div className="discipleship-subjects-grid">
          {teachingSubjects.map((subject, index) => (
            <div className="discipleship-subject-item" key={subject}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <p>{subject}</p>
            </div>
          ))}
        </div>
      </section>

      {/* IMPORTANCE */}
      <section className="discipleship-importance">
        <div className="discipleship-importance-left">
          <span className="discipleship-eyebrow">
            THE JOURNEY OF EVERY BELIEVER
          </span>
          <h2>WHY IS DISCIPLESHIP IMPORTANT?</h2>
          <div className="discipleship-importance-cross">
            <Cross size={48} />
          </div>
        </div>

        <div className="discipleship-importance-copy">
          <p>
            Becoming a Christian is the beginning of a new spiritual life. Just
            as a child needs care, nourishment and guidance to grow, a new
            believer needs biblical teaching, prayer, fellowship and
            encouragement to become spiritually mature.
          </p>
          <p>
            Discipleship helps believers understand God's Word, develop strong
            faith, overcome spiritual challenges and become more effective
            witnesses for Jesus Christ.
          </p>
          <p>
            It also helps Christians understand that following Jesus involves
            more than attending meetings or knowing Bible verses. It means
            surrendering our lives to God and allowing His Word to influence our
            thoughts, attitudes, decisions and actions.
          </p>
          <p>
            Our desire is to encourage every believer to grow continually and
            become a blessing to others.
          </p>
        </div>
      </section>

      {/* PRAYER CONTACT 2 */}
      <DiscipleshipPrayerContacts online />

      {/* SCRIPTURES */}
      <section className="discipleship-scriptures">
        <div className="discipleship-section-heading">
          <span className="discipleship-eyebrow">
            THE FOUNDATION OF OUR FAITH
          </span>
          <h2>HOLY BIBLE VERSES ABOUT DISCIPLESHIP AND SPIRITUAL GROWTH</h2>
          <p>Selected Scriptures from the Holy Bible (KJV)</p>
        </div>

        <div className="discipleship-scriptures-grid">
          {scriptures.map((scripture, index) => (
            <article
              className="discipleship-scripture-card"
              key={scripture.reference}
            >
              <div className="discipleship-scripture-top">
                <span>{String(index + 1).padStart(2, "0")}</span>
                <BookText size={21} />
              </div>
              <h3>{scripture.reference}</h3>
              <p>“{scripture.text}”</p>
              <span className="discipleship-scripture-version">
                KING JAMES VERSION
              </span>
            </article>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section className="discipleship-contact">
        <div className="discipleship-contact-heading">
          <span className="discipleship-eyebrow">
            WE WELCOME YOUR CONNECTION
          </span>
          <h2>Contact GOD’S FAMILY</h2>
          <p>GOD’S FAMILY MINISTRY – THE UNIVERSAL FAMILY</p>
        </div>

        <div className="discipleship-contact-card">
          <div className="discipleship-contact-founder">
            <div className="discipleship-contact-founder-icon">
              <Users size={30} />
            </div>
            <div>
              <span>FOUNDER CUM PRESIDENT</span>
              <h3>Pastor P. R. Pani</h3>
              <p>GOD’S FAMILY – The universal Family</p>
            </div>
          </div>

          <div className="discipleship-contact-divider" />

          <div className="discipleship-contact-group">
            <h3>
              <MessageCircle size={21} />
              WhatsApp / Mobile Numbers
            </h3>
            <DiscipleshipWhatsAppLinks />
          </div>

          <div className="discipleship-contact-group">
            <h3>
              <Mail size={21} />
              Email Addresses
            </h3>
            <div className="discipleship-email-links">
              <a href="mailto:godsfamily2000@gmail.com">
                <Mail size={16} />
                godsfamily2000@gmail.com
              </a>
              <a href="mailto:godsfamily2001@gmail.com">
                <Mail size={16} />
                godsfamily2001@gmail.com
              </a>
            </div>
          </div>

          <p className="discipleship-contact-note">
            Please contact us for information about Bible study, discipleship,
            prayer meetings and spiritual teaching programmes.
          </p>
        </div>
      </section>

      {/* SUPPORT */}
      <section className="discipleship-support">
        <div className="discipleship-support-icon">
          <HeartHandshake size={42} />
        </div>
        <div className="discipleship-support-content">
          <span className="discipleship-eyebrow">
            PARTNER WITH OUR MINISTRY
          </span>
          <h2>SUPPORT OUR DISCIPLESHIP MINISTRY</h2>
          <p>
            GOD’S FAMILY is committed to teaching the Word of God, strengthening
            new believers, encouraging spiritual growth and preparing faithful
            disciples to share the Gospel of Jesus Christ.
          </p>
          <p>
            Your voluntary financial support can help us continue Bible
            teaching, discipleship programmes, evangelism, prayer meetings and
            outreach activities.
          </p>
          <p>
            We warmly welcome every cheerful contribution given according to
            one's willingness and ability.
          </p>
          <blockquote>
            “Study to shew thyself approved unto God, a workman that needeth not
            to be ashamed, rightly dividing the word of truth.”
            <strong> – 2 TIMOTHY 2:15 (KJV)</strong>
          </blockquote>
        </div>
      </section>
      <VideoContainer
        title="Ministry Videos"
        categories={[requestedVideos.discipleship]}
        columns={3}
      />
      {/* MOTTO AND CLOSING */}
      <section className="discipleship-closing">
        <div className="discipleship-closing-icon">
          <Sparkles size={28} />
        </div>

        <span className="discipleship-eyebrow">OUR MOTTO</span>

        <h2>
          WE LOVE, WE CARE, WE SHARE AND WE PRAY FOR THE FAMILIES OF THE WORLD.
        </h2>

        <div className="discipleship-closing-divider" />

        <h3>GOD’S FAMILY – SERVING GOD BY SERVING HIS PEOPLE.</h3>

        <p>
          May Almighty God strengthen your faith, increase your knowledge of His
          Word and help you become a faithful disciple of Jesus Christ.
        </p>

        <p>
          May your life shine with His love, your heart remain rooted in His
          Word and your service bring glory to His holy name. Amen.
        </p>

        <div className="discipleship-closing-signature">
          <strong>Pastor P. R. Pani</strong>
          <span>Founder Cum President</span>
          <span>GOD’S FAMILY – The universal Family</span>
        </div>
      </section>
    </main>
  );
}
