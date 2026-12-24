import {
  ArrowRight,
  BookOpen,
  Church,
  Cross,
  Heart,
  HandHeart,
  Users,
  Globe2,
  House,
  GraduationCap,
  Sprout,
  HeartHandshake,
  BookMarked,
  MessageCircle,
  Mail,
  UserRound,
  CheckCircle2,
  Quote,
  Building2,
  Send,
} from "lucide-react";

import "../../styles/pages/evangelism/churchplanting-page.css";
import VideoContainer from "../../components/common/VideoContainer";
import requestedVideos from "../../data/youtubeVideos/requestedVideos";

const whatsappNumbers = [
  { label: "+91 8754 054789", number: "918754054789" },
  { label: "+91 9677 486631", number: "919677486631" },
  { label: "+91 8124 013328", number: "918124013328" },
  { label: "+91 8754 685724", number: "918754685724" },
];

const prayerLabels = [
  "PRAYER AND HEALING CONTACT NUMBER",
  "PRAYER AND HEALING PHONE NUMBER",
  "PRAYER AND HEALING WHATSAPP NUMBER",
  "PRAYER AND HEALING MOBILE NUMBER",
];

const missionItems = [
  "Share the Gospel of Jesus Christ in villages, towns and communities.",
  "Identify communities where Christian fellowship and biblical teaching are needed.",
  "Encourage the establishment of new churches and prayer fellowships.",
  "Support local believers in developing regular worship and prayer gatherings.",
  "Encourage and train committed believers for Christian service and leadership.",
  "Promote Bible teaching, discipleship and spiritual growth.",
  "Organise Sunday School programmes for children.",
  "Encourage youth and family fellowship activities.",
  "Support evangelism, follow-up and soul-winning programmes.",
  "Encourage unity, love, compassion and fellowship among believers.",
  "Strengthen churches through prayer, biblical teaching and mutual encouragement.",
  "Encourage churches to serve poor, needy and suffering people in their communities.",
];

const activities = [
  {
    number: "01",
    icon: Church,
    title: "ESTABLISHING NEW CHURCHES",
    paragraphs: [
      "We seek to encourage and support the establishment of new Christian congregations in villages, towns and other communities where people need opportunities to worship God and learn His Word.",
      "Our aim is to help local believers come together for prayer, worship, Bible study and Christian fellowship.",
    ],
  },
  {
    number: "02",
    icon: Globe2,
    title: "VILLAGE CHURCH PLANTING",
    paragraphs: [
      "Many villages and rural communities need opportunities to hear the Gospel and participate in Christian fellowship.",
      "Through village outreach, evangelism, personal visits and prayer meetings, we seek to encourage local believers and support the development of village churches.",
    ],
  },
  {
    number: "03",
    icon: House,
    title: "PRAYER FELLOWSHIPS AND HOUSE CHURCHES",
    paragraphs: [
      "We encourage families and small groups of believers to gather regularly in homes and suitable places for prayer, worship, Bible reading and spiritual fellowship.",
      "These gatherings can become a foundation for stronger Christian communities and future church development.",
    ],
  },
  {
    number: "04",
    icon: Building2,
    title: "CHURCH BUILDING SUPPORT",
    paragraphs: [
      "Where possible, we seek to encourage and support suitable arrangements for places of worship and Christian fellowship.",
      "We believe that a church is more than a building; it is a community of believers united in Christ. However, suitable worship facilities can provide a welcoming place for prayer, teaching, fellowship and ministry activities.",
    ],
  },
  {
    number: "05",
    icon: Users,
    title: "PASTORAL AND LEADERSHIP ENCOURAGEMENT",
    paragraphs: [
      "We desire to encourage pastors, evangelists, Christian leaders and committed believers who serve their communities.",
      "Through prayer, fellowship, biblical teaching and mutual support, we seek to strengthen those who carry responsibilities in God's work.",
    ],
  },
  {
    number: "06",
    icon: BookOpen,
    title: "BIBLE TEACHING AND DISCIPLESHIP",
    paragraphs: [
      "A strong church must be built upon the Word of God. We encourage churches to conduct Bible study, discipleship classes, prayer meetings and spiritual teaching programmes to help believers grow in faith and understanding.",
    ],
  },
  {
    number: "07",
    icon: Send,
    title: "EVANGELISM AND OUTREACH",
    paragraphs: [
      "We encourage churches to reach their surrounding communities with the Gospel of Jesus Christ through personal evangelism, Gospel literature, community programmes and online outreach.",
    ],
  },
  {
    number: "08",
    icon: GraduationCap,
    title: "CHILDREN'S AND YOUTH MINISTRY",
    paragraphs: [
      "Children and young people are important members of the Church. We encourage churches to provide age-appropriate Bible teaching, Sunday School, prayer, fellowship and activities that help them grow in faith and Christian character.",
    ],
  },
  {
    number: "09",
    icon: HeartHandshake,
    title: "FAMILY AND COMMUNITY MINISTRY",
    paragraphs: [
      "We encourage churches to strengthen families through prayer, biblical teaching, marriage and family guidance, fellowship and compassionate service.",
    ],
  },
  {
    number: "10",
    icon: HandHeart,
    title: "LOVE AND COMPASSION MINISTRY",
    paragraphs: [
      "We desire to encourage churches to care for poor, needy, disabled, blind, elderly, widows, orphans and suffering people in their communities.",
      "We believe that Christian service should demonstrate the love of Jesus Christ not only through words but also through practical acts of kindness and compassion.",
    ],
  },
];

const scriptures = [
  {
    reference: "Matthew 16:18",
    text: "And I say also unto thee, That thou art Peter, and upon this rock I will build my church; and the gates of hell shall not prevail against it.",
  },
  {
    reference: "Matthew 28:19–20",
    text: "Go ye therefore, and teach all nations, baptizing them in the name of the Father, and of the Son, and of the Holy Ghost: Teaching them to observe all things whatsoever I have commanded you: and, lo, I am with you alway, even unto the end of the world. Amen.",
  },
  {
    reference: "Acts 2:42",
    text: "And they continued stedfastly in the apostles' doctrine and fellowship, and in breaking of bread, and in prayers.",
  },
  {
    reference: "Acts 14:23",
    text: "And when they had ordained them elders in every church, and had prayed with fasting, they commended them to the Lord, on whom they believed.",
  },
  {
    reference: "Ephesians 2:19–22",
    text: "Now therefore ye are no more strangers and foreigners, but fellowcitizens with the saints, and of the household of God; And are built upon the foundation of the apostles and prophets, Jesus Christ himself being the chief corner stone; In whom all the building fitly framed together groweth unto an holy temple in the Lord: In whom ye also are builded together for an habitation of God through the Spirit.",
  },
  {
    reference: "1 Corinthians 3:9",
    text: "For we are labourers together with God: ye are God's husbandry, ye are God's building.",
  },
  {
    reference: "Hebrews 10:24–25",
    text: "And let us consider one another to provoke unto love and to good works: Not forsaking the assembling of ourselves together, as the manner of some is; but exhorting one another: and so much the more, as ye see the day approaching.",
  },
  {
    reference: "1 Peter 2:5",
    text: "Ye also, as lively stones, are built up a spiritual house, an holy priesthood, to offer up spiritual sacrifices, acceptable to God by Jesus Christ.",
  },
];

function ChurchWhatsAppLinks({ message }) {
  return (
    <div className="church-planting-whatsapp-links">
      {whatsappNumbers.map((item) => (
        <a
          key={item.number}
          href={`https://wa.me/${item.number}?text=${encodeURIComponent(message)}`}
          target="_blank"
          rel="noreferrer"
        >
          <MessageCircle size={16} />
          {item.label}
          <ArrowRight size={14} />
        </a>
      ))}
    </div>
  );
}

function PrayerContactBand({ light = false, startIndex = 0 }) {
  return (
    <section
      className={`church-prayer-band ${light ? "church-prayer-band-light" : ""}`}
    >
      <div className="church-prayer-band-inner">
        <div className="church-prayer-band-heading">
          <span className="church-eyebrow">WE ARE HERE TO PRAY WITH YOU</span>
          <h2>Prayer and Healing Support</h2>
          <p>
            Connect with GOD’S FAMILY through our prayer and healing contact
            numbers.
          </p>
        </div>

        <div className="church-prayer-labels">
          {prayerLabels.slice(startIndex, startIndex + 2).map((label) => (
            <div className="church-prayer-label" key={label}>
              <Heart size={20} />
              <span>{label}</span>
            </div>
          ))}
        </div>

        <ChurchWhatsAppLinks message="Hello GOD'S FAMILY, I would like to connect with your Church Planting Ministry for prayer and information." />
      </div>
    </section>
  );
}

export default function ChurchPlanting() {
  return (
    <main className="church-planting-page">
      {/* HERO */}
      <section className="church-planting-hero">
        <div className="church-hero-decoration church-hero-decoration-one" />
        <div className="church-hero-decoration church-hero-decoration-two" />

        <div className="church-hero-content">
          <span className="church-hero-label">
            GOD’S FAMILY · EVANGELISM MINISTRY
          </span>

          <div className="church-hero-icon">
            <Church size={42} strokeWidth={1.4} />
          </div>

          <h1>CHURCH PLANTING</h1>

          <p className="church-hero-subtitle">
            Establishing Churches, Building Communities of Faith and Spreading
            the Gospel of Jesus Christ
          </p>

          <div className="church-hero-verse">
            “I WILL BUILD MY CHURCH; AND THE GATES OF HELL SHALL NOT PREVAIL
            AGAINST IT.”
            <span>MATTHEW 16:18 (KJV)</span>
          </div>

          <a href="#church-introduction" className="church-hero-button">
            Discover Our Ministry <ArrowRight size={17} />
          </a>
        </div>

        <div className="church-hero-bottom">BUILT UPON THE WORD OF GOD</div>
      </section>

      {/* INTRODUCTION */}
      <section className="church-introduction" id="church-introduction">
        <div className="church-intro-art">
          <div className="church-intro-art-circle">
            <Church size={76} strokeWidth={1.2} />
          </div>
          <span className="church-intro-art-small">ONE BODY IN CHRIST</span>
          <h2>BUILDING COMMUNITIES OF FAITH</h2>
          <div className="church-intro-art-line" />
          <p>Worship · Fellowship · Prayer · Service</p>
        </div>

        <div className="church-intro-content">
          <span className="church-eyebrow">WELCOME TO OUR MINISTRY</span>
          <h2>GOD’S FAMILY CHURCH PLANTING MINISTRY!</h2>
          <p>
            The Church is a community of people who believe in Jesus Christ,
            worship Almighty God, follow His Word and serve one another in love.
            It is a place where people come together for prayer, worship, Bible
            teaching, spiritual fellowship and the sharing of the Gospel.
          </p>
          <p>
            At GOD’S FAMILY, we believe that every village, town, city and
            community should have opportunities to hear the Word of God and
            experience Christian fellowship.
          </p>
          <p>
            Our Church Planting Ministry is dedicated to encouraging the
            establishment and development of Christ-centred churches, prayer
            fellowships and Christian communities, especially in places where
            people have limited opportunities for spiritual fellowship and
            biblical teaching.
          </p>
          <p>
            Our desire is to support the growth of churches where people can
            worship God, learn the Holy Bible, receive spiritual encouragement,
            nurture their families in Christian values and become faithful
            witnesses of Jesus Christ.
          </p>
          <p>
            Through evangelism, prayer, discipleship, leadership development,
            Sunday School programmes and community outreach, we seek to
            strengthen the foundation of Christian fellowship and help establish
            churches that serve God and people.
          </p>
          <p>
            Our vision is not simply to establish church buildings, but to build
            loving, prayerful and spiritually strong communities founded upon
            the Word of God.
          </p>
        </div>
      </section>

      {/* VISION */}
      <section className="church-vision">
        <div className="church-vision-icon">
          <Globe2 size={47} />
        </div>
        <div className="church-vision-content">
          <span className="church-eyebrow">OUR VISION</span>
          <h2>Christ-Centred Churches in Every Community</h2>
          <p>
            Our vision is to see Christ-centred churches established in
            villages, towns, cities and communities throughout the world.
          </p>
          <p>
            We desire to see people coming together to worship God, hear His
            Word, grow in faith, support one another and share the Gospel with
            others.
          </p>
          <p>
            We also desire to encourage spiritually mature leaders, strengthen
            families, guide children and young people, and develop churches that
            extend love and compassion to their surrounding communities.
          </p>
        </div>
      </section>

      {/* MISSION */}
      <section className="church-mission">
        <div className="church-section-heading">
          <span className="church-eyebrow">OUR PURPOSE AND COMMITMENT</span>
          <h2>OUR MISSION</h2>
          <p>
            The mission of GOD’S FAMILY Church Planting Ministry is to build
            communities rooted in faith, prayer, fellowship and the Word of God.
          </p>
        </div>

        <div className="church-mission-grid">
          {missionItems.map((item, index) => (
            <article className="church-mission-card" key={item}>
              <span className="church-mission-number">
                {String(index + 1).padStart(2, "0")}
              </span>
              <CheckCircle2 size={22} />
              <p>{item}</p>
            </article>
          ))}
        </div>
      </section>

      <PrayerContactBand />

      {/* ACTIVITIES */}
      <section className="church-activities">
        <div className="church-section-heading">
          <span className="church-eyebrow">OUR WORK IN THE COMMUNITY</span>
          <h2>OUR CHURCH PLANTING ACTIVITIES</h2>
          <p>
            We encourage practical ministry activities that help establish,
            nurture and strengthen Christian communities.
          </p>
        </div>

        <div className="church-activities-grid">
          {activities.map((activity) => {
            const ActivityIcon = activity.icon;

            return (
              <article className="church-activity-card" key={activity.number}>
                <div className="church-activity-top">
                  <span>{activity.number}</span>
                  <div>
                    <ActivityIcon size={27} />
                  </div>
                </div>
                <h3>{activity.title}</h3>
                {activity.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
                <div className="church-activity-bottom" />
              </article>
            );
          })}
        </div>
      </section>

      {/* IMPORTANCE */}
      <section className="church-importance">
        <div className="church-importance-visual">
          <div className="church-importance-cross">
            <Cross size={65} strokeWidth={1.3} />
          </div>
          <span>UNITED IN CHRIST</span>
          <strong>ONE FAITH</strong>
          <strong>ONE FAMILY</strong>
          <strong>ONE PURPOSE</strong>
        </div>

        <div className="church-importance-content">
          <span className="church-eyebrow">GROWING TOGETHER IN FAITH</span>
          <h2>THE IMPORTANCE OF CHURCH PLANTING</h2>
          <p>
            Church planting plays an important role in spreading the Gospel and
            establishing Christian fellowship in new communities.
          </p>
          <p>
            A local church can become a place where people receive spiritual
            encouragement, learn the Bible, pray together, support one another
            and discover opportunities to serve God.
          </p>
          <p>
            Churches can also become centres of hope, compassion and community
            service, helping families and individuals through prayer, teaching
            and practical care.
          </p>
          <p>
            We believe that every church should remain faithful to the teachings
            of Jesus Christ and the Holy Bible, welcoming people with love,
            humility and respect.
          </p>
        </div>
      </section>

      <PrayerContactBand light startIndex={2} />

      {/* BIBLE VERSES */}
      <section className="church-scriptures">
        <div className="church-section-heading">
          <span className="church-eyebrow">THE FOUNDATION OF OUR FAITH</span>
          <h2>
            HOLY BIBLE VERSES ABOUT CHURCH PLANTING AND CHRISTIAN FELLOWSHIP
          </h2>
          <p>God’s Word guides and strengthens the work of His Church.</p>
          <span className="church-kjv-label">KING JAMES VERSION (KJV)</span>
        </div>

        <div className="church-scriptures-grid">
          {scriptures.map((verse, index) => (
            <article className="church-scripture-card" key={verse.reference}>
              <div className="church-scripture-number">
                {String(index + 1).padStart(2, "0")}
              </div>
              <Quote size={24} />
              <h3>{verse.reference}</h3>
              <p>“{verse.text}”</p>
              <span>HOLY BIBLE · KJV</span>
            </article>
          ))}
        </div>
      </section>

      {/* JOIN HANDS */}
      <section className="church-join">
        <div className="church-join-symbol">
          <HandHeart size={48} />
        </div>
        <div className="church-join-content">
          <span className="church-eyebrow">BE A PART OF THIS MISSION</span>
          <h2>JOIN HANDS WITH US IN CHURCH PLANTING</h2>
          <p>Dear brothers and sisters in Christ,</p>
          <p>
            There are many communities where people need opportunities to hear
            the Gospel, learn the Word of God and experience Christian
            fellowship.
          </p>
          <p>
            You can become a part of this mission through prayer, evangelism,
            volunteering, sharing your God-given gifts and supporting church
            planting activities.
          </p>
          <p>
            We warmly invite pastors, evangelists, Christian leaders, prayer
            partners, Bible teachers and committed believers to join hands with
            GOD’S FAMILY in this important work.
          </p>
          <p>
            Together, let us encourage new churches, strengthen existing
            fellowships, nurture children and young people, support Christian
            families and reach communities with the love of Jesus Christ.
          </p>
          <p className="church-join-highlight">
            Let us build not merely places of worship, but communities of faith,
            love, prayer, unity and compassion.
          </p>
        </div>
      </section>

      {/* CONTACT */}
      <section className="church-contact">
        <div className="church-contact-heading">
          <span className="church-eyebrow">WE WELCOME YOUR CONNECTION</span>
          <h2>CONTACT GOD’S FAMILY</h2>
          <p>GOD’S FAMILY – The universal Family</p>
        </div>

        <div className="church-contact-card">
          <div className="church-contact-founder">
            <div className="church-contact-founder-icon">
              <UserRound size={29} />
            </div>
            <div>
              <span>FOUNDER CUM PRESIDENT</span>
              <h3>Pastor P. R. Pani</h3>
              <p>GOD’S FAMILY – The universal Family</p>
            </div>
          </div>

          <div className="church-contact-divider" />

          <div className="church-contact-group">
            <h3>
              <MessageCircle size={20} />
              WhatsApp / Mobile Numbers
            </h3>
            <ChurchWhatsAppLinks message="Hello GOD'S FAMILY, I would like to know more about your Church Planting Ministry, village outreach and prayer fellowships." />
          </div>

          <div className="church-contact-group">
            <h3>
              <Mail size={20} />
              Email Addresses
            </h3>
            <div className="church-email-links">
              <a href="mailto:godsfamily2000@gmail.com">
                godsfamily2000@gmail.com
              </a>
              <a href="mailto:godsfamily2001@gmail.com">
                godsfamily2001@gmail.com
              </a>
            </div>
          </div>

          <p className="church-contact-note">
            Please contact us for information about church planting, village
            outreach, prayer fellowships, Sunday School and other ministry
            programmes.
          </p>
        </div>
      </section>

      {/* SUPPORT */}
      <section className="church-support">
        <div className="church-support-icon">
          <HeartHandshake size={43} />
        </div>
        <div className="church-support-content">
          <span className="church-eyebrow">PARTNER WITH OUR MINISTRY</span>
          <h2>SUPPORT OUR CHURCH PLANTING MINISTRY</h2>
          <p>
            GOD’S FAMILY is committed to spreading the Gospel, encouraging
            Christian fellowship, supporting church development and reaching
            communities with the love and compassion of Jesus Christ.
          </p>
          <p>
            If you are inspired by this mission, we warmly invite you to extend
            voluntary financial support towards our church planting and outreach
            activities.
          </p>
          <p>
            Your cheerful contributions can help support evangelism, Bible
            teaching, prayer fellowships, Sunday School programmes, leadership
            encouragement and compassionate community service.
          </p>
          <p>
            Every contribution, given willingly and according to one's ability,
            is sincerely appreciated. All support should be used responsibly for
            the stated ministry purposes.
          </p>

          <blockquote>
            “And let us not be weary in well doing: for in due season we shall
            reap, if we faint not.”
            <strong> – GALATIANS 6:9 (KJV)</strong>
          </blockquote>
        </div>
      </section>
      <VideoContainer
        title="Ministry Videos"
        categories={[requestedVideos.churchPlanting]}
        columns={3}
      />

      {/* CLOSING */}
      <section className="church-closing">
        <div className="church-closing-icon">
          <BookMarked size={34} />
        </div>
        <span className="church-eyebrow">OUR MOTTO</span>
        <h2>
          WE LOVE, WE CARE, WE SHARE AND WE PRAY FOR THE FAMILIES OF THE WORLD.
        </h2>
        <div className="church-closing-divider" />
        <h3>GOD’S FAMILY – SERVING GOD BY SERVING HIS PEOPLE.</h3>

        <p>
          May Almighty God strengthen His Church, bless every faithful servant,
          guide every Christian leader and open new opportunities for the Gospel
          to reach people throughout the world.
        </p>
        <p>
          May every church become a house of prayer, a centre of biblical
          teaching and a living testimony of the love of Jesus Christ. To God be
          all the glory! Amen.
        </p>

        <div className="church-closing-signature">
          <strong>GOD’S FAMILY</strong>
          <span>Establishing Churches · Building Faith · Sharing His Love</span>
        </div>
      </section>
    </main>
  );
}
