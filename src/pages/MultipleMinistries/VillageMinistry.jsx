import {
  ArrowRight,
  BookOpen,
  Church,
  HandHeart,
  Heart,
  HeartHandshake,
  House,
  MapPin,
  MessageCircle,
  Phone,
  Sprout,
  Users,
  Globe,
  BookMarked,
  Send,
  Cross,
  Quote,
  HandHelping,
} from "lucide-react";
import { Link } from "react-router-dom";
import "../../styles/pages/multiple-ministries/village-ministry-page.css";
import PoorChildrenImages from "../Gallery/PoorChildrenImages";
import VideoContainer from "../../components/common/VideoContainer";
import requestedVideos from "../../data/youtubeVideos/requestedVideos";

const prayerNumbers = [
  "918754054789",
  "919677486631",
  "918124013328",
  "918754685724",
];

const visionPoints = [
  "The Gospel of Jesus Christ proclaimed in villages and rural communities.",
  "Unreached people introduced to the love and salvation of Christ.",
  "Families encouraged to live in love, peace, unity and forgiveness.",
  "Broken-hearted and discouraged people comforted through prayer and God’s Word.",
  "Children and young people encouraged to grow in faith and good values.",
  "People strengthened through Bible teaching, prayer and spiritual guidance.",
  "New believers encouraged to grow in their relationship with Jesus Christ.",
];

const outreachActivities = [
  {
    number: "01",
    icon: <Globe />,
    title: "Village Gospel Outreach",
    description:
      "Visit villages and rural communities to share the Good News of Jesus Christ and proclaim the message of salvation and eternal life.",
  },
  {
    number: "02",
    icon: <Users />,
    title: "Village Prayer Gatherings",
    description:
      "Organise prayer gatherings and fellowship opportunities wherever possible, praying for individuals, families, peace and the spiritual well-being of the community.",
  },
  {
    number: "03",
    icon: <MessageCircle />,
    title: "Personal Evangelism",
    description:
      "Meet people personally, share the love of Christ, explain the message of the Gospel and encourage them to receive Jesus Christ as their personal Lord and Saviour.",
  },
  {
    number: "04",
    icon: <HeartHandshake />,
    title: "Family Prayer and Encouragement",
    description:
      "Encourage families experiencing difficulties, misunderstandings, sickness, financial struggles and other challenges through prayer, biblical guidance and compassionate support.",
  },
  {
    number: "05",
    icon: <BookOpen />,
    title: "Bible Teaching and Spiritual Guidance",
    description:
      "Help interested individuals understand the Word of God, learn Christian values and develop a stronger relationship with Jesus Christ.",
  },
  {
    number: "06",
    icon: <BookMarked />,
    title: "Gospel Literature Distribution",
    description:
      "Share Christian literature and Gospel tracts with villagers so that they can read, understand and reflect upon the message of salvation.",
  },
  {
    number: "07",
    icon: <Heart />,
    title: "Follow-Up and Spiritual Care",
    description:
      "Encourage those who show interest in the Gospel to continue learning God’s Word, participate in Christian fellowship and grow in faith.",
  },
];

const scriptures = [
  {
    reference: "MARK 16:15",
    text: "And he said unto them, Go ye into all the world, and preach the gospel to every creature.",
  },
  {
    reference: "MATTHEW 9:37–38",
    text: "Then saith he unto his disciples, The harvest truly is plenteous, but the labourers are few; Pray ye therefore the Lord of the harvest, that he will send forth labourers into his harvest.",
  },
  {
    reference: "ACTS 8:4",
    text: "Therefore they that were scattered abroad went every where preaching the word.",
  },
  {
    reference: "MATTHEW 28:19–20",
    text: "Go ye therefore, and teach all nations, baptizing them in the name of the Father, and of the Son, and of the Holy Ghost: Teaching them to observe all things whatsoever I have commanded you: and, lo, I am with you alway, even unto the end of the world. Amen.",
  },
  {
    reference: "ROMANS 10:14–15",
    text: "How then shall they call on him in whom they have not believed? and how shall they believe in him of whom they have not heard? and how shall they hear without a preacher? And how shall they preach, except they be sent? as it is written, How beautiful are the feet of them that preach the gospel of peace, and bring glad tidings of good things!",
  },
  {
    reference: "ISAIAH 52:7",
    text: "How beautiful upon the mountains are the feet of him that bringeth good tidings, that publisheth peace; that bringeth good tidings of good, that publisheth salvation; that saith unto Zion, Thy God reigneth!",
  },
  {
    reference: "ACTS 1:8",
    text: "But ye shall receive power, after that the Holy Ghost is come upon you: and ye shall be witnesses unto me both in Jerusalem, and in all Judaea, and in Samaria, and unto the uttermost part of the earth.",
  },
  {
    reference: "PSALM 96:3",
    text: "Declare his glory among the heathen, his wonders among all people.",
  },
];

const participationWays = [
  {
    icon: <Heart />,
    text: "Praying regularly for village evangelism.",
  },
  {
    icon: <MapPin />,
    text: "Joining us in Gospel outreach activities.",
  },
  {
    icon: <BookOpen />,
    text: "Supporting the distribution of Gospel tracts and Christian literature.",
  },
  {
    icon: <HandHeart />,
    text: "Encouraging village families through prayer and fellowship.",
  },
  {
    icon: <Users />,
    text: "Helping us reach unreached communities.",
  },
  {
    icon: <HandHelping />,
    text: "Supporting the ministry through voluntary financial contributions.",
  },
];

function PrayerContactBand({ light = false }) {
  return (
    <section className={`village-prayer-band ${light ? "is-light" : ""}`}>
      <div className="village-prayer-band-inner">
        <div className="village-prayer-band-heading">
          <span className="village-prayer-icon">
            <MessageCircle />
          </span>
          <div>
            <span className="village-eyebrow">
              WE ARE HERE TO PRAY WITH YOU
            </span>
            <h2>Miracle Prayer Contact</h2>
            <p>
              Reach out to us through WhatsApp for prayer and encouragement.
            </p>
          </div>
        </div>

        <div className="village-prayer-numbers">
          {prayerNumbers.map((number) => (
            <a
              href={`https://wa.me/${number}`}
              target="_blank"
              rel="noreferrer"
              key={number}
            >
              <MessageCircle />+{number}
              <ArrowRight />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function VillageMinistry() {
  return (
    <main className="village-ministry-page">
      {/* HERO */}
      <section className="village-hero">
        <div className="village-hero-pattern" />
        <div className="village-hero-content">
          <span className="village-hero-label">
            <Sprout size={17} /> MULTIPLE MINISTRIES · OUTREACH MINISTRY
          </span>

          <h1>
            Village <span>Ministry</span>
          </h1>

          <p className="village-hero-subtitle">
            Taking the Gospel to Every Village
          </p>

          <div className="village-hero-verse">
            <Quote />
            <p>
              “HOW BEAUTIFUL ARE THE FEET OF THEM THAT PREACH THE GOSPEL OF
              PEACE, AND BRING GLAD TIDINGS OF GOOD THINGS!”
            </p>
            <span>ROMANS 10:15 (KJV)</span>
          </div>

          <a href="#village-introduction" className="village-hero-button">
            Explore Our Ministry <ArrowRight size={18} />
          </a>
        </div>

        <div className="village-hero-decoration">
          <House />
          <span />
          <Cross />
        </div>

        <div className="village-hero-bottom">
          <span>REACHING VILLAGES</span>
          <span>SHARING GOD’S LOVE</span>
          <span>PROCLAIMING THE GOSPEL</span>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="village-introduction" id="village-introduction">
        <div className="village-intro-side">
          <div className="village-intro-symbol">
            <Church />
          </div>
          <span className="village-eyebrow">OUR OUTREACH MISSION</span>
          <h2>Taking His Word Beyond Church Walls</h2>
          <div className="village-gold-line" />
          <p>Every village deserves an opportunity to hear the Good News.</p>
        </div>

        <div className="village-intro-content">
          <span className="village-eyebrow">ABOUT VILLAGE MINISTRY</span>
          <h2>Reaching Every Village with the Love of Christ</h2>
          <p>
            The Village Ministry of GOD’S FAMILY – The Universal Family is a
            Gospel outreach initiative dedicated to carrying the life-changing
            message of our Lord Jesus Christ to villages, rural communities and
            unreached people.
          </p>
          <p>
            Our heartfelt desire is to reach every village with the love, truth,
            grace and salvation of Jesus Christ. We believe that every person,
            irrespective of their background, circumstances, education or
            financial condition, deserves an opportunity to hear the Gospel and
            experience the love of God.
          </p>
          <p>
            Many people living in villages face various challenges, including
            poverty, sickness, lack of spiritual guidance, family difficulties,
            loneliness and hopelessness. Our desire is to reach such people with
            the message of God’s love, offer prayer and encouragement, and point
            them towards the hope found in Jesus Christ.
          </p>
          <p>
            We believe that the Gospel is not meant to remain within church
            buildings. It must reach homes, streets, villages and every corner
            of the world. Therefore, we earnestly desire to take the Word of God
            to people wherever they are.
          </p>
        </div>
      </section>

      {/* VISION */}
      <section className="village-vision">
        <div className="village-vision-heading">
          <span className="village-eyebrow">OUR HEART AND DIRECTION</span>
          <h2>Our Vision</h2>
          <p>
            Our vision is to see every village filled with the light of the
            Gospel, every family encouraged by the love of God, and every
            individual given an opportunity to know Jesus Christ as Lord and
            Saviour.
          </p>
          <h3>We desire to see:</h3>
        </div>

        <div className="village-vision-list">
          {visionPoints.map((point, index) => (
            <div className="village-vision-item" key={point}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <p>{point}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CONTACT BAND */}
      <PrayerContactBand />

      {/* OUTREACH ACTIVITIES */}
      <section className="village-activities">
        <div className="village-section-heading">
          <span className="village-eyebrow">HOW WE SERVE</span>
          <h2>Our Outreach Activities</h2>
          <p>
            Through the Village Ministry, we desire to undertake the following
            outreach activities:
          </p>
        </div>

        <div className="village-activities-grid">
          {outreachActivities.map((activity) => (
            <article className="village-activity-card" key={activity.number}>
              <div className="village-activity-top">
                <span className="village-activity-icon">{activity.icon}</span>
                <span className="village-activity-number">
                  {activity.number}
                </span>
              </div>
              <h3>{activity.title}</h3>
              <p>{activity.description}</p>
              <div className="village-activity-line" />
            </article>
          ))}
        </div>
      </section>

      {/* HEART FOR VILLAGES */}
      <section className="village-heart">
        <div className="village-heart-visual">
          <div className="village-heart-icon">
            <HeartHandshake />
          </div>
          <span>LOVE</span>
          <span>COMPASSION</span>
          <span>HOPE</span>
        </div>

        <div className="village-heart-content">
          <span className="village-eyebrow">OUR HEART FOR THE VILLAGES</span>
          <h2>Every Village Matters. Every Person Matters.</h2>
          <p>
            Dear friends, every village has people who need love, encouragement,
            prayer and hope. Behind every home, there may be a family carrying
            unseen burdens, a child longing for a better future, an elderly
            person seeking comfort or someone silently searching for the truth.
          </p>
          <p>
            We want to reach such hearts with the compassion of Jesus Christ.
          </p>
          <p>
            Our prayer is that no village should be forgotten, no family should
            feel neglected and no person should be denied the opportunity to
            hear the Good News of salvation.
          </p>
          <p>
            We desire to serve people with humility, without discrimination
            based on caste, creed, colour, language, religion or social status.
            Our purpose is to share God’s love, show compassion and proclaim the
            Gospel of Jesus Christ.
          </p>
        </div>
      </section>

      {/* PHONE CONTACT BAND */}
      <PrayerContactBand light />

      {/* SCRIPTURES */}
      <section className="village-scriptures">
        <div className="village-section-heading">
          <span className="village-eyebrow">GOD’S WORD IS OUR FOUNDATION</span>
          <h2>The Holy Bible – Our Foundation for Village Evangelism</h2>
          <p>
            The Word of God inspires and guides our commitment to share the
            Gospel with every community.
          </p>
        </div>

        <div className="village-scriptures-grid">
          {scriptures.map((scripture, index) => (
            <article
              className="village-scripture-card"
              key={scripture.reference}
            >
              <div className="village-scripture-top">
                <span>{String(index + 1).padStart(2, "0")}</span>
                <BookOpen />
              </div>
              <h3>{scripture.reference}</h3>
              <p>“{scripture.text}”</p>
              <span className="village-scripture-version">
                KING JAMES VERSION
              </span>
            </article>
          ))}
        </div>
      </section>

      {/* JOIN HANDS */}
      <section className="village-join">
        <div className="village-join-heading">
          <span className="village-eyebrow">BE A PART OF THE MISSION</span>
          <h2>Join Hands with Us in Village Evangelism</h2>
          <p>Beloved brothers and sisters in Christ,</p>
          <p>
            The work of reaching villages with the Gospel is a great
            responsibility and a blessed opportunity to serve our Lord Jesus
            Christ.
          </p>
          <p>
            We warmly invite pastors, evangelists, churches, Christian
            fellowships, prayer partners, volunteers and all believers to join
            hands with GOD’S FAMILY MINISTRY in this mission.
          </p>
          <h3>You can participate in this ministry through:</h3>
        </div>

        <div className="village-participation-grid">
          {participationWays.map((way, index) => (
            <div className="village-participation-item" key={index}>
              <span>{way.icon}</span>
              <p>{way.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* SUPPORT */}
      <section className="village-support">
        <div className="village-support-icon">
          <HandHeart />
        </div>
        <div className="village-support-content">
          <span className="village-eyebrow">
            YOUR SUPPORT MAKES A DIFFERENCE
          </span>
          <h2>Your Support Can Help Us Reach More Villages</h2>
          <p>
            Your prayers, encouragement, participation and generous support can
            help us extend this outreach to more villages and communities.
          </p>
          <p>
            If God places this ministry in your heart, kindly support GOD’S
            FAMILY MINISTRY according to your willingness and ability. Your
            cheerful contribution can help meet the practical needs of village
            outreach, Gospel literature and evangelism activities.
          </p>
          <p>
            Every contribution, whether small or large, is deeply appreciated
            when given with love and a willing heart.
          </p>
          <Link to="/contact" className="village-support-button">
            Connect With Our Ministry <ArrowRight />
          </Link>
        </div>
      </section>

      <PoorChildrenImages />

      <VideoContainer
        title="Ministry Videos"
        categories={[requestedVideos.villageMinistry]}
        columns={3}
      />
      {/* CLOSING */}
      <section className="village-closing">
        <div className="village-closing-cross">
          <Cross />
        </div>
        <span className="village-eyebrow">
          GOD’S FAMILY – THE UNIVERSAL FAMILY
        </span>
        <h2>“SERVING GOD BY SERVING HIS PEOPLE.”</h2>
        <p className="village-closing-motto">
          WE LOVE, WE CARE, WE SHARE AND WE PRAY FOR THE FAMILIES OF THE WORLD.
        </p>
        <div className="village-closing-divider" />
        <p className="village-closing-blessing">
          May the light of Jesus Christ shine in every village, may the Gospel
          reach every home, and may countless people come to know the love,
          grace and salvation of our Lord Jesus Christ.
        </p>
        <h3>GOD’S FAMILY – THE UNIVERSAL FAMILY</h3>
        <p className="village-closing-tagline">
          Reaching Villages, Sharing God’s Love and Proclaiming the Gospel of
          Jesus Christ.
        </p>
      </section>
    </main>
  );
}
