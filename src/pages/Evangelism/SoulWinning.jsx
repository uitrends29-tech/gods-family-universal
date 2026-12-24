import {
  ArrowRight,
  BookOpen,
  Heart,
  Cross,
  Globe2,
  HandHeart,
  MessageCircle,
  Users,
  Church,
  BookText,
  Radio,
  HeartHandshake,
  CheckCircle2,
  Mail,
  Phone,
  Send,
  Sparkles,
  Quote,
} from "lucide-react";

import "../../styles/pages/evangelism/soulwinning-page.css";
import SEO from "../../components/common/SEO";
import VideoContainer from "../../components/common/VideoContainer";
import requestedVideos from "../../data/youtubeVideos/requestedVideos";

const whatsappNumbers = [
  "918754054789",
  "919677486631",
  "918124013328",
  "918754685724",
];

const whatsappLink = (number, message) =>
  `https://wa.me/${number}?text=${encodeURIComponent(message)}`;

const missionItems = [
  "Share the Gospel of Jesus Christ with people from every walk of life.",
  "Explain the biblical message of sin, repentance, forgiveness and salvation.",
  "Encourage people to accept Jesus Christ as their personal Lord and Saviour.",
  "Share the truth about the death and resurrection of Jesus Christ.",
  "Teach people about God's love, grace, mercy and forgiveness.",
  "Reach villages, towns, cities and communities with the message of eternal life.",
  "Distribute Gospel literature and Christian messages.",
  "Use social media and digital platforms to spread the Gospel throughout the world.",
  "Pray for people who desire to know Jesus Christ.",
  "Encourage new believers to read the Bible, pray and participate in Christian fellowship.",
  "Guide believers towards baptism and spiritual growth.",
  "Encourage every believer to become a witness for Jesus Christ.",
];

const salvationSteps = [
  {
    number: "01",
    title: "God Loves Every Person",
    text: "God created us and loves us. His love is not limited by our background, circumstances or past. He desires that we come to know Him and live according to His purpose.",
  },
  {
    number: "02",
    title: "All Have Sinned",
    text: "The Bible teaches that all human beings have sinned and need God's forgiveness. No one can earn salvation through personal goodness or human achievements.",
  },
  {
    number: "03",
    title: "Jesus Christ Died for Our Sins",
    text: "Jesus Christ came into the world to save sinners. He willingly gave His life on the cross for our sins and shed His precious blood for our redemption.",
  },
  {
    number: "04",
    title: "Jesus Christ Rose Again",
    text: "Jesus Christ rose from the dead, demonstrating His victory over sin and death. Through His resurrection, we have the hope of new life and eternal life.",
  },
  {
    number: "05",
    title: "Salvation Is Received Through Faith",
    text: "The Bible teaches that salvation is God's gift of grace, received through faith in Jesus Christ. We are called to repent, believe in Him and follow His teachings.",
  },
  {
    number: "06",
    title: "A New Life in Christ",
    text: "When a person places faith in Jesus Christ, that person is called to begin a new life of love, obedience, holiness, forgiveness and fellowship with God.",
  },
];

const activities = [
  {
    number: "01",
    title: "Personal Evangelism",
    icon: Users,
    text: "We encourage believers to share the Gospel personally with relatives, friends, neighbours and people in their communities. Through loving conversations, personal testimonies and the sharing of God's Word, we seek to introduce people to Jesus Christ.",
  },
  {
    number: "02",
    title: "Village and Community Evangelism",
    icon: Globe2,
    text: "We desire to reach people in villages, rural areas, towns and communities where many may have limited opportunities to hear the Gospel. Through outreach programmes, prayer and Gospel sharing, we seek to bring the message of Christ to every community.",
  },
  {
    number: "03",
    title: "Gospel Meetings and Special Programmes",
    icon: Church,
    text: "We encourage Gospel meetings, prayer gatherings and special evangelistic programmes to share the message of salvation and invite people to know Jesus Christ.",
  },
  {
    number: "04",
    title: "Gospel Literature Distribution",
    icon: BookText,
    text: "We distribute Gospel tracts, Christian literature and Bible-based messages to help people understand God's love, the Gospel of salvation and the teachings of Jesus Christ.",
  },
  {
    number: "05",
    title: "Online and Social Media Evangelism",
    icon: Radio,
    text: "We use digital platforms to reach people across geographical boundaries. Through YouTube, Facebook, Instagram, WhatsApp and other online communication channels, we share Christian messages, Bible teachings, prayer programmes and testimonies.",
  },
  {
    number: "06",
    title: "Prayer for Salvation",
    icon: HandHeart,
    text: "We pray for individuals and families who have not yet accepted Jesus Christ, asking God to guide them towards understanding His Word and receiving His gift of salvation.",
  },
  {
    number: "07",
    title: "Testimony Sharing",
    icon: Heart,
    text: "We encourage believers to share their testimonies of God's grace and faithfulness. Personal testimonies can encourage others and help them understand the transforming message of the Gospel.",
  },
  {
    number: "08",
    title: "New Believers' Guidance",
    icon: HeartHandshake,
    text: "After people respond to the Gospel, we encourage them to grow in their faith through Bible reading, prayer, fellowship, discipleship and baptism according to biblical teaching.",
  },
];

const scriptures = [
  {
    reference: "Mark 16:15",
    text: "And he said unto them, Go ye into all the world, and preach the gospel to every creature.",
  },
  {
    reference: "Matthew 28:19–20",
    text: "Go ye therefore, and teach all nations, baptizing them in the name of the Father, and of the Son, and of the Holy Ghost: Teaching them to observe all things whatsoever I have commanded you: and, lo, I am with you alway, even unto the end of the world. Amen.",
  },
  {
    reference: "Romans 10:13–15",
    text: "For whosoever shall call upon the name of the Lord shall be saved. How then shall they call on him in whom they have not believed? and how shall they believe in him of whom they have not heard? and how shall they hear without a preacher? And how shall they preach, except they be sent? as it is written, How beautiful are the feet of them that preach the gospel of peace, and bring glad tidings of good things!",
  },
  {
    reference: "John 3:16",
    text: "For God so loved the world, that he gave his only begotten Son, that whosoever believeth in him should not perish, but have everlasting life.",
  },
  {
    reference: "Acts 4:12",
    text: "Neither is there salvation in any other: for there is none other name under heaven given among men, whereby we must be saved.",
  },
  {
    reference: "Luke 19:10",
    text: "For the Son of man is come to seek and to save that which was lost.",
  },
  {
    reference: "2 Corinthians 5:20",
    text: "Now then we are ambassadors for Christ, as though God did beseech you by us: we pray you in Christ's stead, be ye reconciled to God.",
  },
  {
    reference: "Proverbs 11:30",
    text: "The fruit of the righteous is a tree of life; and he that winneth souls is wise.",
  },
];

const prayerContactLabels = [
  "Online Prayer Call Contact Number",
  "Online Prayer Call Phone Number",
  "Online Prayer Call WhatsApp Number",
  "Online Prayer Call Mobile Number",
  "Prayer Tower Call WhatsApp Number",
  "Prayer Tower Call Mobile Number",
];

function SoulWinningWhatsApp({ message }) {
  return (
    <div className="soul-whatsapp-list">
      {whatsappNumbers.map((number) => (
        <a
          href={whatsappLink(number, message)}
          target="_blank"
          rel="noreferrer"
          key={number}
        >
          <MessageCircle size={16} />+{number.slice(0, 2)} {number.slice(2, 6)}{" "}
          {number.slice(6)}
        </a>
      ))}
    </div>
  );
}

function SoulPrayerContact({ title }) {
  return (
    <div className="soul-prayer-contact">
      <div className="soul-prayer-contact-title">
        <MessageCircle size={19} />
        <h3>{title}</h3>
      </div>
      <SoulWinningWhatsApp
        message={`Hello GOD'S FAMILY, I would like to connect regarding ${title.toLowerCase()}. Please guide me.`}
      />
    </div>
  );
}

export default function SoulWinning() {
  return (
    <>
      <SEO
        title="Soul Winning Ministry"
        description="Learn about the soul winning ministry of GOD'S FAMILY INDIA and our commitment to sharing the Gospel of Jesus Christ."
        path="/soul-winning"
      />
      <main className="soul-winning-page">
        {/* HERO */}
        <section className="soul-hero">
          <div className="soul-hero-circle soul-hero-circle-one" />
          <div className="soul-hero-circle soul-hero-circle-two" />

          <div className="soul-hero-content">
            <span className="soul-hero-overline">
              GOD'S FAMILY · EVANGELISM MINISTRY
            </span>

            <div className="soul-hero-cross">
              <Cross size={39} strokeWidth={1.4} />
            </div>

            <h1>SOUL WINNING</h1>

            <h2>
              Winning Souls for Christ – Sharing the Love, Grace and Salvation
              of Jesus Christ
            </h2>

            <div className="soul-hero-verse">
              “HE THAT WINNETH SOULS IS WISE.”
              <span>PROVERBS 11:30 (KJV)</span>
            </div>

            <p className="soul-hero-welcome">
              Welcome to GOD’S FAMILY SOUL WINNING MINISTRY!
            </p>

            <a href="#soul-introduction" className="soul-hero-button">
              Discover Our Mission <ArrowRight size={17} />
            </a>
          </div>

          <div className="soul-hero-bottom">
            <span>SHARE THE GOSPEL</span>
            <span />
            <span>REACH THE WORLD</span>
            <span />
            <span>WIN SOULS FOR CHRIST</span>
          </div>
        </section>

        {/* INTRODUCTION */}
        <section className="soul-introduction" id="soul-introduction">
          <div className="soul-intro-aside">
            <span>01</span>
            <div />
            <p>OUR CALLING</p>
          </div>

          <div className="soul-intro-content">
            <span className="soul-kicker">SHARING THE GOOD NEWS</span>
            <h2>Every Soul Is Precious in the Sight of God</h2>

            <p>
              The greatest blessing we can share with another human being is the
              message of salvation through our Lord and Saviour Jesus Christ.
              The love of God is for all people, and the Gospel of Jesus Christ
              brings hope, forgiveness, redemption and the promise of eternal
              life.
            </p>

            <p>
              At GOD’S FAMILY, we believe that every human soul is precious in
              the sight of Almighty God. Regardless of a person's background,
              circumstances, suffering or past mistakes, God's love and
              invitation to salvation are extended to everyone.
            </p>

            <p>
              Our Soul Winning Ministry is dedicated to sharing the Good News of
              Jesus Christ, reaching people with the message of repentance and
              faith, encouraging them to receive Christ as their personal Lord
              and Saviour, and helping them begin a new life in Him.
            </p>

            <p>
              Through personal evangelism, Gospel meetings, prayer gatherings,
              village outreach, Gospel literature, social media, online ministry
              and personal testimonies, we desire to reach individuals and
              families with the everlasting message of God's love.
            </p>

            <p>
              Our greatest desire is to see people come to know Jesus Christ,
              experience His saving grace and receive the gift of eternal life.
            </p>

            <div className="soul-intro-highlight">
              <Heart size={27} />
              <strong>
                Every soul matters. Every life is precious. Every person
                deserves to hear the Good News of Jesus Christ.
              </strong>
            </div>
          </div>
        </section>

        {/* VISION */}
        <section className="soul-vision">
          <div className="soul-vision-inner">
            <div className="soul-vision-icon">
              <Globe2 size={45} />
            </div>

            <div className="soul-vision-content">
              <span className="soul-kicker">OUR VISION</span>
              <h2>Taking the Gospel to Every Heart and Nation</h2>

              <p>
                Our vision is to reach individuals, families, communities and
                nations with the Gospel of Jesus Christ and encourage people
                everywhere to experience the love, forgiveness and salvation of
                God.
              </p>

              <p>
                We desire to see lost souls brought to Christ, new believers
                established in faith, families transformed through the teachings
                of Jesus and believers becoming faithful witnesses of the
                Gospel.
              </p>
            </div>
          </div>
        </section>

        {/* MISSION */}
        <section className="soul-mission">
          <div className="soul-section-heading">
            <span className="soul-kicker">OUR PURPOSE AND RESPONSIBILITY</span>
            <h2>Our Mission</h2>
            <p>The mission of GOD’S FAMILY Soul Winning Ministry is to:</p>
          </div>

          <div className="soul-mission-grid">
            {missionItems.map((item, index) => (
              <div className="soul-mission-item" key={item}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <CheckCircle2 size={19} />
                <p>{item}</p>
              </div>
            ))}
          </div>
        </section>

        {/* PRAYER CONTACTS */}
        <section className="soul-prayer-band">
          <div className="soul-prayer-band-heading">
            <MessageCircle size={31} />
            <div>
              <span>PRAYER AND SPIRITUAL SUPPORT</span>
              <h2>Connect With Our Prayer Ministry</h2>
            </div>
          </div>

          <div className="soul-prayer-band-grid">
            {prayerContactLabels.slice(0, 2).map((label) => (
              <SoulPrayerContact title={label} key={label} />
            ))}
          </div>
        </section>

        {/* MESSAGE OF SALVATION */}
        <section className="soul-salvation">
          <div className="soul-section-heading">
            <span className="soul-kicker">THE GOOD NEWS OF JESUS CHRIST</span>
            <h2>The Message of Salvation</h2>
            <p>
              The Gospel of Jesus Christ is the message of God's love and His
              plan of salvation for humanity.
            </p>
          </div>

          <div className="soul-salvation-list">
            {salvationSteps.map((step) => (
              <article className="soul-salvation-item" key={step.number}>
                <div className="soul-salvation-number">{step.number}</div>
                <div className="soul-salvation-content">
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </div>
                <span className="soul-salvation-line" />
              </article>
            ))}
          </div>
        </section>

        {/* ACTIVITIES */}
        <section className="soul-activities">
          <div className="soul-section-heading">
            <span className="soul-kicker">PUTTING FAITH INTO ACTION</span>
            <h2>Our Soul Winning Activities</h2>
            <p>
              Sharing the Gospel through personal relationships, community
              outreach and every available opportunity.
            </p>
          </div>

          <div className="soul-activities-grid">
            {activities.map((activity) => {
              const Icon = activity.icon;

              return (
                <article className="soul-activity-card" key={activity.number}>
                  <div className="soul-activity-card-top">
                    <span>{activity.number}</span>
                    <Icon size={29} strokeWidth={1.6} />
                  </div>

                  <h3>{activity.title}</h3>
                  <p>{activity.text}</p>
                  <div className="soul-activity-bottom-line" />
                </article>
              );
            })}
          </div>
        </section>

        {/* IMPORTANCE */}
        <section className="soul-importance">
          <div className="soul-importance-mark">
            <Quote size={45} />
          </div>

          <div className="soul-importance-content">
            <span className="soul-kicker">WHY THIS MISSION MATTERS</span>
            <h2>The Importance of Winning Souls</h2>

            <p>
              The Gospel of Jesus Christ is a message of hope for every person.
              Many people are searching for peace, forgiveness, purpose and
              eternal life. We believe that sharing the Gospel is an expression
              of Christian love and obedience to the command of Jesus Christ.
            </p>

            <p>
              Soul winning is not about forcing anyone to believe. It is about
              sharing the truth of God's Word with love, humility, patience and
              respect, allowing every individual to make a personal response.
            </p>

            <p>
              We desire to reach people not with condemnation, but with the
              message of God's grace, forgiveness and everlasting love.
            </p>
          </div>
        </section>

        {/* MORE PRAYER CONTACTS */}
        <section className="soul-prayer-band soul-prayer-band-light">
          <div className="soul-prayer-band-heading">
            <HandHeart size={31} />
            <div>
              <span>WE ARE READY TO STAND WITH YOU IN PRAYER</span>
              <h2>Online Prayer and Prayer Tower Contact</h2>
            </div>
          </div>

          <div className="soul-prayer-band-grid">
            {prayerContactLabels.slice(2).map((label) => (
              <SoulPrayerContact title={label} key={label} />
            ))}
          </div>
        </section>

        {/* SCRIPTURES */}
        <section className="soul-scriptures">
          <div className="soul-scriptures-heading">
            <BookOpen size={34} />
            <span className="soul-kicker">THE FOUNDATION OF OUR MISSION</span>
            <h2>Holy Bible Verses About Soul Winning and Salvation</h2>
            <p>Selected Scriptures from the King James Version (KJV)</p>
          </div>

          <div className="soul-scriptures-grid">
            {scriptures.map((verse, index) => (
              <article className="soul-scripture-card" key={verse.reference}>
                <span className="soul-scripture-number">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3>{verse.reference}</h3>
                <p>“{verse.text}”</p>
                <span className="soul-scripture-version">HOLY BIBLE · KJV</span>
              </article>
            ))}
          </div>
        </section>

        {/* PERSONAL INVITATION */}
        <section className="soul-invitation">
          <div className="soul-invitation-inner">
            <div className="soul-invitation-symbol">
              <Heart size={43} />
            </div>

            <span className="soul-kicker">A MESSAGE FOR YOU</span>
            <h2>A Personal Invitation to Receive Jesus Christ</h2>
            <h3>Dear beloved friend,</h3>

            <p>
              Have you personally experienced the love of Jesus Christ? Do you
              know Him as your Lord and Saviour? Have you ever considered the
              wonderful gift of salvation and eternal life that God offers
              through His Son?
            </p>

            <p>
              Jesus Christ loves you. He came into this world to save sinners,
              give hope to the hopeless and bring people into a restored
              relationship with God.
            </p>

            <p>
              The Bible teaches that salvation is received through repentance
              and faith in Jesus Christ. You are invited to turn to Him, trust
              in His sacrifice and follow Him as your Lord and Saviour.
            </p>

            <p>
              You may begin by sincerely praying to God, confessing your sins,
              asking for His forgiveness and placing your faith in Jesus Christ.
              Remember, salvation is God's gift of grace; it is not something we
              can earn through our own works.
            </p>

            <p>
              If you desire to know more about Jesus Christ, understand the
              Gospel or receive prayer and spiritual guidance, please contact
              GOD’S FAMILY. We would be glad to share God's Word and encourage
              you in your spiritual journey.
            </p>

            <a
              href={whatsappLink(
                whatsappNumbers[0],
                "Hello GOD'S FAMILY, I would like to know more about Jesus Christ and the message of salvation. Please guide me.",
              )}
              target="_blank"
              rel="noreferrer"
              className="soul-invitation-button"
            >
              <MessageCircle size={18} />
              Talk With Our Ministry
            </a>
          </div>
        </section>

        {/* JOIN HANDS */}
        <section className="soul-join">
          <div className="soul-join-heading">
            <span className="soul-kicker">BECOME A GOSPEL PARTNER</span>
            <h2>Join Hands With Us to Win Souls for Christ</h2>
            <h3>Dear brothers and sisters in Christ,</h3>
          </div>

          <div className="soul-join-content">
            <p>
              The mission of sharing the Gospel is not limited to pastors,
              evangelists or Christian leaders. Every believer can become a
              witness for Jesus Christ.
            </p>

            <p>
              You can participate by praying for lost souls, sharing Gospel
              messages, distributing Christian literature, supporting
              evangelistic programmes and encouraging people to know Jesus
              Christ.
            </p>

            <p>
              We warmly invite pastors, evangelists, prayer partners, Christian
              workers, volunteers and believers to join hands with GOD’S FAMILY
              in this important mission.
            </p>

            <p>
              Together, let us take the message of salvation to homes, villages,
              towns, cities and nations.
            </p>

            <div className="soul-join-quote">
              One message of hope can touch a heart. One testimony can encourage
              a life. One act of love can open a door to the Gospel. Let us
              faithfully share the Good News of Jesus Christ with the world.
            </div>
          </div>
        </section>

        {/* CONTACT */}

        <section className="soul-contact">
          <div className="soul-contact-heading">
            <span className="soul-kicker">WE WELCOME YOUR CONNECTION</span>
            <h2>Contact GOD’S FAMILY</h2>
            <p>GOD’S FAMILY MINISTRY – THE UNIVERSAL FAMILY</p>
          </div>

          <div className="soul-contact-card">
            <div className="soul-contact-founder">
              <Users size={30} />
              <div>
                <span>FOUNDER CUM PRESIDENT</span>
                <h3>Pastor P. R. Pani</h3>
              </div>
            </div>

            <div className="soul-contact-divider" />

            <h3 className="soul-contact-subheading">
              <MessageCircle size={20} />
              WhatsApp / Mobile Numbers
            </h3>

            <div className="soul-email-list soul-phone-list">
              <a
                href="https://wa.me/918754054789?text=Hello%20GOD%27S%20FAMILY%2C%20I%20would%20like%20to%20connect%20with%20your%20Soul%20Winning%20Ministry."
                target="_blank"
                rel="noreferrer"
              >
                +91 8754 054789
              </a>
              <a
                href="https://wa.me/919677486631?text=Hello%20GOD%27S%20FAMILY%2C%20I%20would%20like%20to%20connect%20with%20your%20Soul%20Winning%20Ministry."
                target="_blank"
                rel="noreferrer"
              >
                +91 9677 486631
              </a>
              <a
                href="https://wa.me/918124013328?text=Hello%20GOD%27S%20FAMILY%2C%20I%20would%20like%20to%20connect%20with%20your%20Soul%20Winning%20Ministry."
                target="_blank"
                rel="noreferrer"
              >
                +91 8124 013328
              </a>
              <a
                href="https://wa.me/918754685724?text=Hello%20GOD%27S%20FAMILY%2C%20I%20would%20like%20to%20connect%20with%20your%20Soul%20Winning%20Ministry."
                target="_blank"
                rel="noreferrer"
              >
                +91 8754 685724
              </a>
            </div>

            <h3 className="soul-contact-subheading soul-email-heading">
              <Mail size={20} />
              Email Addresses
            </h3>

            <div className="soul-email-list">
              <a href="mailto:godsfamily2000@gmail.com">
                godsfamily2000@gmail.com
              </a>
              <a href="mailto:godsfamily2001@gmail.com">
                godsfamily2001@gmail.com
              </a>
            </div>
          </div>
        </section>

        {/* SUPPORT */}
        <section className="soul-support">
          <div className="soul-support-icon">
            <HeartHandshake size={39} />
          </div>

          <div className="soul-support-content">
            <span className="soul-kicker">PARTNER WITH THE GOSPEL MISSION</span>
            <h2>Support Our Soul Winning Ministry</h2>

            <p>
              GOD’S FAMILY is committed to sharing the Gospel of Jesus Christ,
              reaching unreached communities, distributing Gospel literature,
              conducting evangelistic programmes and encouraging people to
              receive the message of salvation.
            </p>

            <p>
              If you are touched by this mission and desire to become a partner
              in spreading the Gospel, we warmly welcome your voluntary
              financial support.
            </p>

            <p>
              Your cheerful contributions can help us continue evangelism,
              Gospel literature distribution, village outreach, online ministry
              and follow-up activities.
            </p>

            <p>
              Every contribution, given willingly and according to one's
              ability, is sincerely appreciated.
            </p>

            <blockquote>
              “How beautiful are the feet of them that preach the gospel of
              peace, and bring glad tidings of good things!”
              <span>ROMANS 10:15 (KJV)</span>
            </blockquote>
          </div>
        </section>
        <VideoContainer
          title="Ministry Videos"
          categories={[requestedVideos.soulWinning]}
          columns={3}
        />

        {/* MOTTO AND CLOSING */}
        <section className="soul-closing">
          <Sparkles size={27} />

          <span className="soul-kicker">OUR MOTTO</span>

          <h2>
            WE LOVE, WE CARE, WE SHARE AND WE PRAY FOR THE FAMILIES OF THE
            WORLD.
          </h2>

          <p className="soul-closing-tagline">
            GOD’S FAMILY – SERVING GOD BY SERVING HIS PEOPLE.
          </p>

          <div className="soul-closing-divider">
            <span />
            <Cross size={20} />
            <span />
          </div>

          <p>
            May Almighty God bless this mission, strengthen every Gospel worker
            and open doors for the message of Jesus Christ to reach many hearts
            and families throughout the world.
          </p>

          <p>
            Let us work together, pray together and share the everlasting love
            of Jesus Christ. To God be all the glory! Amen.
          </p>

          <div className="soul-founder-signature">
            <strong>Pastor P. R. Pani</strong>
            <span>Founder and President</span>
            <span>GOD’S FAMILY – The universal Family</span>
          </div>

          <span className="soul-closing-amen">AMEN</span>
        </section>
      </main>
    </>
  );
}
