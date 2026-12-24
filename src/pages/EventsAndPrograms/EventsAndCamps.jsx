import React from "react";
import {
  CalendarDays,
  Clock,
  HeartHandshake,
  BookOpen,
  Users,
  HandHeart,
  Church,
  Globe2,
  Music,
  MessageCircle,
  Sparkles,
  ArrowRight,
  PhoneCall,
  Cross,
  Baby,
  GraduationCap,
  Church as ChurchIcon,
  Quote,
  Heart,
  Gift,
  HandHelping,
  MapPin,
} from "lucide-react";

import "../../styles/pages/events-and-programs/events-and-camps-page.css";
import CombinedMinistryImages from "../Gallery/CombinedMinistryImages";
import VideoContainer from "../../components/common/VideoContainer";
import requestedVideos from "../../data/youtubeVideos/requestedVideos";

const contacts = [
  { number: "918754054789", display: "+91 8754054789" },
  { number: "919677486631", display: "+91 9677486631" },
  { number: "918124013328", display: "+91 8124013328" },
  { number: "918754685724", display: "+91 8754685724" },
];

const programmes = [
  {
    number: "01",
    title: "Daily Prayer Meetings",
    icon: HandHeart,
    description:
      "Prayer is the foundation of our ministry. We encourage people to participate in regular prayer meetings and bring their personal needs, family concerns, church activities and the needs of the world before God.",
    detail:
      "Our prayer meetings include thanksgiving, worship, intercession, Bible-based encouragement and prayer for those who are suffering.",
  },
  {
    number: "02",
    title: "Online Prayer Meetings",
    icon: Globe2,
    description:
      "Through online platforms such as Google Meet and Zoom, we seek to connect believers from different places and provide opportunities to participate in prayer and fellowship.",
    detail:
      "These meetings are especially helpful for people who cannot travel or attend physical gatherings. Participants can join from their homes and pray together for personal needs, families, churches, communities and nations.",
  },
  {
    number: "03",
    title: "Fasting Prayer Meetings",
    icon: Clock,
    description:
      "Fasting and prayer are important spiritual disciplines that help believers devote themselves to seeking God with humility and sincerity.",
    detail:
      "We encourage fasting prayer programmes for spiritual renewal, repentance, guidance, family concerns, evangelism, the Church and the needs of suffering humanity.",
    note: "Our fasting programmes are conducted with an emphasis on prayer, biblical teaching and sincere devotion to God. Participants should consider their individual health circumstances and seek appropriate medical advice when necessary.",
  },
  {
    number: "04",
    title: "Family Prayer Meetings",
    icon: HeartHandshake,
    description:
      "The family is an important gift from God. We encourage families to come together in prayer and seek God’s wisdom, guidance, peace and protection.",
    detail:
      "Family prayer meetings provide opportunities to pray for married couples, children, parents, relationships, family unity, education, employment and other family needs.",
    closing:
      "Our desire is to see every family grow in love, understanding, forgiveness and faith.",
  },
  {
    number: "05",
    title: "Bible Study Programmes",
    icon: BookOpen,
    description:
      "The Holy Bible is the foundation of our Christian faith. We encourage believers to study the Scriptures regularly and understand God’s Word.",
    listTitle: "Our Bible study programmes seek to cover:",
    items: [
      "The life and teachings of Jesus Christ.",
      "Salvation through faith in Jesus Christ.",
      "The love and grace of God.",
      "The power and guidance of the Holy Spirit.",
      "Christian faith and spiritual growth.",
      "Prayer and fasting.",
      "Forgiveness and reconciliation.",
      "Christian family life.",
      "Biblical values and godly character.",
      "The Second Coming of Jesus Christ and eternal life.",
    ],
  },
  {
    number: "06",
    title: "Worship and Praise Meetings",
    icon: Music,
    description:
      "Worship is an expression of our love, gratitude and devotion to God.",
    detail:
      "We encourage believers to gather together to praise the Lord through Christian songs, hymns, thanksgiving, Scripture reading and prayer.",
    closing:
      "Our desire is that every worship gathering will help people focus their hearts on God and grow in their relationship with Jesus Christ.",
  },
  {
    number: "07",
    title: "Special Prayer Programmes",
    icon: Sparkles,
    description:
      "We encourage special prayer meetings for people and families facing different challenges, including:",
    items: [
      "Healing and comfort for the sick.",
      "Family peace and unity.",
      "Married couples and relationships.",
      "Children and their future.",
      "Wisdom and guidance.",
      "Education and career opportunities.",
      "Employment and financial difficulties.",
      "People facing loneliness and emotional distress.",
      "Spiritual growth and deliverance from harmful influences.",
      "Churches, pastors, missionaries and evangelists.",
      "Peace among communities and nations.",
    ],
    note: "These programmes offer prayer and spiritual encouragement. They do not replace medical treatment, professional counselling or other necessary assistance.",
  },
  {
    number: "08",
    title: "Testimony and Thanksgiving Meetings",
    icon: MessageCircle,
    description:
      "Sharing testimonies can encourage others and remind us of God’s faithfulness.",
    detail:
      "We encourage believers to share genuine testimonies of God’s goodness, answered prayers, spiritual growth and experiences of faith.",
    closing:
      "Our testimony meetings are intended to glorify God and strengthen the faith of others.",
  },
  {
    number: "09",
    title: "Youth and Children’s Programmes",
    icon: GraduationCap,
    description:
      "Children and young people need spiritual guidance, encouragement and opportunities to grow in Christian values.",
    detail:
      "We encourage special programmes that help them learn the Bible, participate in prayer and worship, develop good character and use their talents in meaningful ways.",
  },
  {
    number: "10",
    title: "Women’s Prayer and Fellowship Meetings",
    icon: Users,
    description:
      "We encourage women to gather together for prayer, Bible study, mutual encouragement and spiritual fellowship.",
    detail:
      "These meetings can provide opportunities to pray for families, children, marriages, communities and the needs of other women.",
  },
  {
    number: "11",
    title: "Village Prayer Meetings and Cottage Fellowships",
    icon: Church,
    description:
      "We desire to encourage prayer gatherings in villages and local communities where believers may have limited opportunities for regular Christian fellowship.",
    detail:
      "Through cottage prayer meetings, small-group gatherings and local fellowships, people can pray together, study the Bible and encourage one another in faith.",
  },
  {
    number: "12",
    title: "Special Christian Meetings and Celebrations",
    icon: CalendarDays,
    description:
      "We also encourage special gatherings on important Christian occasions, including:",
    items: [
      "Christmas celebrations.",
      "Easter and Resurrection Sunday programmes.",
      "Good Friday prayer services.",
      "New Year thanksgiving meetings.",
      "Special family prayer gatherings.",
      "Church anniversary programmes.",
      "Gospel and evangelistic meetings.",
      "Special thanksgiving and praise programmes.",
    ],
    closing:
      "These occasions provide opportunities to remember God’s goodness, share the Gospel and encourage Christian fellowship.",
  },
];

const onlineActivities = [
  "Daily prayer and intercession.",
  "Online fasting prayer.",
  "Family prayer meetings.",
  "Bible study and teaching.",
  "Worship and praise.",
  "Spiritual encouragement.",
  "Testimony sharing.",
  "Special prayer programmes.",
];

const scriptures = [
  {
    reference: "Matthew 18:20",
    text: "For where two or three are gathered together in my name, there am I in the midst of them.",
  },
  {
    reference: "Acts 2:42",
    text: "And they continued stedfastly in the apostles' doctrine and fellowship, and in breaking of bread, and in prayers.",
  },
  {
    reference: "1 Thessalonians 5:17",
    text: "Pray without ceasing.",
  },
  {
    reference: "Hebrews 10:24",
    text: "And let us consider one another to provoke unto love and to good works:",
  },
  {
    reference: "Hebrews 10:25",
    text: "Not forsaking the assembling of ourselves together, as the manner of some is; but exhorting one another: and so much the more, as ye see the day approaching.",
  },
  {
    reference: "Psalm 133:1",
    text: "Behold, how good and how pleasant it is for brethren to dwell together in unity!",
  },
  {
    reference: "Philippians 4:6",
    text: "Be careful for nothing; but in every thing by prayer and supplication with thanksgiving let your requests be made known unto God.",
  },
  {
    reference: "Colossians 3:16",
    text: "Let the word of Christ dwell in you richly in all wisdom; teaching and admonishing one another in psalms and hymns and spiritual songs, singing with grace in your hearts to the Lord.",
  },
  {
    reference: "James 5:16",
    text: "Confess your faults one to another, and pray one for another, that ye may be healed. The effectual fervent prayer of a righteous man availeth much.",
  },
  {
    reference: "Psalm 100:2",
    text: "Serve the LORD with gladness: come before his presence with singing.",
  },
];

const supportItems = [
  "Conducting prayer meetings and spiritual programmes.",
  "Supporting online prayer and Bible study activities.",
  "Preparing and sharing biblical teaching materials.",
  "Organising special fellowship and worship gatherings.",
  "Reaching people and families who need spiritual encouragement.",
  "Supporting evangelism and other ministry activities.",
];

function WhatsAppContacts({ title }) {
  return (
    <div className="ec-contact-block">
      <h3>{title}</h3>
      <div className="ec-contact-list">
        {contacts.map((contact, index) => (
          <a
            href={`https://wa.me/${contact.number}`}
            target="_blank"
            rel="noreferrer"
            key={contact.number}
            className="ec-contact-link"
          >
            <span className="ec-contact-number">
              {String(index + 1).padStart(2, "0")}
            </span>
            <strong>{contact.display}</strong>
            <ArrowRight size={17} />
          </a>
        ))}
      </div>
    </div>
  );
}

function EventsAndCamps() {
  return (
    <main className="ec-page">
      {/* HERO */}
      <section className="ec-hero">
        <div className="ec-hero-background" />

        <div className="ec-container ec-hero-layout">
          <div className="ec-hero-content">
            <span className="ec-kicker">
              <span />
              EVENTS AND PROGRAMMES
            </span>

            <h1>
              EVENTS
              <span> AND CAMPS</span>
            </h1>

            <p className="ec-hero-description">
              Prayer, Worship, Fellowship and Spiritual Growth
            </p>

            <p className="ec-hero-intro">
              Come together in faith, encourage one another and grow in the
              knowledge of God's Word through meaningful Christian meetings and
              programmes.
            </p>

            <div className="ec-hero-verse">
              <Quote size={27} />
              <p>
                “For where two or three are gathered together in my name, there
                am I in the midst of them.”
              </p>
              <strong>MATTHEW 18:20 (KJV)</strong>
            </div>

            <a href="#ec-programmes" className="ec-primary-button">
              Explore Our Meetings
              <ArrowRight size={18} />
            </a>
          </div>

          <div className="ec-hero-art">
            <div className="ec-hero-ring ec-ring-one" />
            <div className="ec-hero-ring ec-ring-two" />

            <div className="ec-hero-emblem">
              <div className="ec-emblem-icon">
                <ChurchIcon size={58} />
              </div>
              <span>GATHER TOGETHER</span>
              <strong>IN FAITH</strong>
              <div className="ec-emblem-divider" />
              <small>PRAY • WORSHIP • GROW</small>
            </div>

            <div className="ec-floating-note ec-floating-note-one">
              <CalendarDays size={19} />
              <span>Prayer Meetings</span>
            </div>

            <div className="ec-floating-note ec-floating-note-two">
              <BookOpen size={19} />
              <span>Bible Fellowship</span>
            </div>
          </div>
        </div>

        <div className="ec-hero-footer">
          <span>PRAYER</span>
          <i />
          <span>WORSHIP</span>
          <i />
          <span>FELLOWSHIP</span>
          <i />
          <span>GOD’S WORD</span>
        </div>
      </section>

      {/* PROGRAMMES INTRO */}
      <section className="ec-introduction ec-section-space" id="ec-programmes">
        <div className="ec-container ec-intro-layout">
          <div className="ec-intro-heading">
            <span className="ec-section-label">OUR GATHERINGS</span>
            <h2>
              MEETINGS THAT
              <span> STRENGTHEN FAITH</span>
            </h2>
            <p>
              Different opportunities to pray, learn, worship and grow together
              in Christ.
            </p>
            <div className="ec-intro-decoration">
              <span />
              <HeartHandshake size={25} />
              <span />
            </div>
          </div>

          <div className="ec-intro-text">
            <p>
              GOD’S FAMILY encourages individuals, families and believers to
              participate in different meetings and programmes that strengthen
              Christian faith and fellowship.
            </p>
            <p>
              Through prayer meetings, Bible studies, worship gatherings,
              fasting programmes, family fellowships and special Christian
              events, we seek to provide opportunities for people to grow
              spiritually and encourage one another.
            </p>
          </div>
        </div>
      </section>

      {/* TWELVE PROGRAMMES */}
      <section className="ec-programmes-section ec-section-space">
        <div className="ec-container">
          <div className="ec-section-heading">
            <span className="ec-section-label">
              OUR MEETINGS AND ACTIVITIES
            </span>
            <h2>TWELVE WAYS TO GATHER IN FAITH</h2>
            <p>
              Each programme provides an opportunity for prayer, learning,
              encouragement and Christian fellowship.
            </p>
          </div>

          <div className="ec-programme-list">
            {programmes.map((programme) => {
              const Icon = programme.icon;

              return (
                <article className="ec-programme-card" key={programme.number}>
                  <div className="ec-programme-number">{programme.number}</div>

                  <div className="ec-programme-icon">
                    <Icon size={29} strokeWidth={1.5} />
                  </div>

                  <div className="ec-programme-content">
                    <h3>{programme.title}</h3>
                    <p>{programme.description}</p>

                    {programme.detail && <p>{programme.detail}</p>}

                    {programme.listTitle && <h4>{programme.listTitle}</h4>}

                    {programme.items && (
                      <ul className="ec-programme-bullet-list">
                        {programme.items.map((item, index) => (
                          <li key={index}>{item}</li>
                        ))}
                      </ul>
                    )}

                    {programme.closing && (
                      <p className="ec-programme-closing">
                        {programme.closing}
                      </p>
                    )}

                    {programme.note && (
                      <div className="ec-programme-note">
                        <Heart size={17} />
                        <p>{programme.note}</p>
                      </div>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ONLINE MEETINGS */}
      <section className="ec-online-section ec-section-space">
        <div className="ec-container ec-online-layout">
          <div className="ec-online-art">
            <div className="ec-online-circle">
              <Globe2 size={68} strokeWidth={1.1} />
              <div className="ec-online-small-circle">
                <VideoIcon />
              </div>
            </div>
            <span>BEYOND DISTANCE</span>
            <strong>UNITED IN PRAYER</strong>
          </div>

          <div className="ec-online-content">
            <span className="ec-section-label">CONNECTING BELIEVERS</span>
            <h2>ONLINE MEETINGS – CONNECTING BELIEVERS AROUND THE WORLD</h2>

            <p>
              Through Google Meet, Zoom and other suitable communication
              platforms, GOD’S FAMILY seeks to bring believers together
              regardless of geographical distance.
            </p>

            <h3>Our online meetings can provide opportunities for:</h3>

            <div className="ec-online-activity-grid">
              {onlineActivities.map((activity, index) => (
                <div className="ec-online-activity" key={index}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <p>{activity}</p>
                </div>
              ))}
            </div>

            <div className="ec-online-information">
              <MessageCircle size={21} />
              <p>
                People who wish to participate may contact GOD’S FAMILY to
                enquire about meeting schedules and joining instructions.
                Meeting schedules and online access details may be updated from
                time to time. Please contact the ministry for the latest
                information.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* PARTICIPATION */}
      <section className="ec-participation-section">
        <div className="ec-container ec-participation-layout">
          <div className="ec-participation-icon">
            <Users size={48} strokeWidth={1.3} />
          </div>

          <div className="ec-participation-content">
            <span className="ec-section-label">YOU ARE WELCOME</span>
            <h2>PARTICIPATION AND FELLOWSHIP</h2>

            <p>
              We warmly welcome individuals, families, pastors, church leaders,
              prayer partners, missionaries, Christian organisations and
              believers from different places to participate in our meetings and
              programmes.
            </p>

            <p>
              Whether you are a new believer, a regular church member or someone
              who is searching for spiritual encouragement, we invite you to
              join us in prayer, worship and the study of God’s Word.
            </p>

            <p>
              You are welcome to bring your prayer requests, share your
              testimonies and encourage others through your faith and
              fellowship.
            </p>

            <div className="ec-participation-highlight">
              We believe that when people come together in love and unity, they
              can strengthen one another and become a blessing to their families
              and communities.
            </div>
          </div>
        </div>
      </section>

      {/* PRAYER SUPPORT */}
      <section className="ec-contacts-section ec-section-space">
        <div className="ec-container">
          <div className="ec-contacts-heading">
            <span className="ec-section-label">
              WE ARE HERE TO PRAY WITH YOU
            </span>
            <h2>EMERGENCY PRAYER SUPPORT</h2>
            <p>
              If you or your family need prayer, please connect with GOD’S
              FAMILY through WhatsApp.
            </p>
          </div>

          <div className="ec-contacts-grid">
            <WhatsAppContacts title="EMERGENCY PRAYER SUPPORT WHATSAPP NUMBER" />
            <WhatsAppContacts title="EMERGENCY PRAYER SUPPORT MOBILE NUMBER" />
          </div>
        </div>
      </section>

      {/* SCRIPTURES */}
      <section className="ec-scriptures-section ec-section-space">
        <div className="ec-container">
          <div className="ec-section-heading">
            <span className="ec-section-label">THE WORD OF GOD</span>
            <h2>HOLY BIBLE VERSES</h2>
            <p>Prayer, Fellowship and Worship – King James Version (KJV)</p>
          </div>

          <div className="ec-scripture-grid">
            {scriptures.map((verse, index) => (
              <article
                className={`ec-scripture-card ${
                  index === 0 ? "ec-scripture-featured" : ""
                }`}
                key={verse.reference}
              >
                <span className="ec-scripture-number">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <Quote size={22} className="ec-scripture-quote" />
                <p>“{verse.text}”</p>
                <strong>{verse.reference.toUpperCase()}</strong>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* INVITATION */}
      <section className="ec-invitation-section ec-section-space">
        <div className="ec-container ec-invitation-layout">
          <div className="ec-invitation-side">
            <div className="ec-invitation-symbol">
              <HeartHandshake size={47} />
            </div>
            <span>COME TOGETHER</span>
            <strong>IN CHRIST</strong>
          </div>

          <div className="ec-invitation-content">
            <span className="ec-section-label">A PERSONAL INVITATION</span>
            <h2>A HEARTFELT INVITATION</h2>

            <p className="ec-invitation-greeting">
              Dear Brothers and Sisters in Christ,
            </p>

            <p>
              Are you looking for a place where you can pray, worship God, study
              His Word and experience Christian fellowship?
            </p>

            <p>
              Do you desire to grow spiritually, strengthen your family through
              prayer or receive encouragement during difficult circumstances?
            </p>

            <p>
              GOD’S FAMILY warmly invites you to participate in our prayer
              meetings, fasting programmes, Bible studies, worship gatherings
              and special spiritual programmes.
            </p>

            <p>
              You do not have to face every difficulty alone. We welcome your
              prayer requests and will be glad to pray with you and encourage
              you through the Word of God.
            </p>

            <p>
              Let us gather together in faith, encourage one another in love and
              glorify the name of our Lord Jesus Christ.
            </p>

            <div className="ec-invitation-call">
              COME, LET US PRAY TOGETHER, WORSHIP TOGETHER, LEARN TOGETHER AND
              GROW TOGETHER IN CHRIST!
            </div>
          </div>
        </div>
      </section>

      {/* PRAYER */}
      <section className="ec-prayer-section">
        <div className="ec-container ec-prayer-inner">
          <div className="ec-prayer-heading">
            <Cross size={34} />
            <span>OUR PRAYER</span>
          </div>

          <div className="ec-prayer-text">
            <p>Heavenly Father,</p>

            <p>
              We thank You for the wonderful privilege of gathering together in
              Your holy name. Thank You for the gift of prayer, the fellowship
              of believers and the precious Word of God.
            </p>

            <p>
              Bless every prayer meeting, fasting programme, Bible study,
              worship gathering and special programme conducted through GOD’S
              FAMILY.
            </p>

            <p>
              Touch the hearts of everyone who participates. Strengthen those
              who are weak, comfort those who are suffering, encourage those who
              are discouraged and guide those who are searching for Your truth.
            </p>

            <p>
              Bless every family, every church, every pastor, every missionary,
              every prayer partner and every believer. May our gatherings bring
              glory to Your holy name.
            </p>

            <p>
              Give us hearts filled with love, humility, unity and compassion.
              Help us to grow in faith and become faithful witnesses of Jesus
              Christ.
            </p>

            <p>
              May Your Word guide our lives, Your love unite our hearts and Your
              peace fill our families and communities.
            </p>

            <p className="ec-prayer-ending">
              In the precious name of our Lord and Saviour Jesus Christ, we
              pray. Amen.
            </p>
          </div>
        </div>
      </section>

      {/* SUPPORT */}
      <section className="ec-support-section ec-section-space">
        <div className="ec-container ec-support-layout">
          <div className="ec-support-content">
            <span className="ec-section-label">PARTNER WITH THE MINISTRY</span>
            <h2>SUPPORT OUR MEETINGS AND PROGRAMMES MINISTRY</h2>

            <p>Dear Friends and Well-Wishers,</p>

            <p>
              GOD’S FAMILY seeks to encourage people around the world through
              prayer meetings, fasting programmes, Bible teaching, worship
              gatherings, family fellowships and special spiritual activities.
            </p>

            <p>
              We invite you to become a part of this mission through your
              prayers, participation, encouragement, voluntary donations and
              other forms of support.
            </p>

            <h3>Your generous contributions may help towards:</h3>

            <ul className="ec-support-list">
              {supportItems.map((item, index) => (
                <li key={index}>
                  <span>
                    <HandHelping size={17} />
                  </span>
                  {item}
                </li>
              ))}
            </ul>

            <div className="ec-support-note">
              All financial contributions are voluntary and will be handled
              responsibly and transparently according to ministry needs and
              available resources.
            </div>

            <p className="ec-support-closing">
              Together, let us create opportunities for people to pray, worship,
              learn God’s Word and experience the love of Jesus Christ.
            </p>
          </div>

          <div className="ec-support-art">
            <div className="ec-support-art-circle">
              <Gift size={65} strokeWidth={1.2} />
            </div>
            <span>YOUR PRAYERS AND SUPPORT</span>
            <strong>MAKE A DIFFERENCE</strong>
            <div className="ec-support-art-line" />
            <p>Serving God by serving His people.</p>
          </div>
        </div>
        <CombinedMinistryImages />
      </section>

      {/* CONTACT */}
      <section className="ec-contact-section">
        <div className="ec-container">
          <div className="ec-contact-heading">
            <span className="ec-section-label">
              WE WOULD LOVE TO HEAR FROM YOU
            </span>
            <h2>CONTACT US</h2>
          </div>

          <div className="ec-contact-layout">
            <div className="ec-contact-ministry">
              <div className="ec-contact-ministry-icon">
                <Church size={37} />
              </div>
              <h3>GOD’S FAMILY MINISTRY</h3>
              <p>Founder Cum President</p>
              <strong>Pastor P. R. Pani</strong>
              <div className="ec-contact-divider" />
              <span>JOIN US IN PRAYER AND FELLOWSHIP</span>
            </div>

            <div className="ec-contact-details">
              <div className="ec-contact-detail-heading">
                <PhoneCall size={22} />
                <h3>Mobile / WhatsApp</h3>
              </div>

              <div className="ec-contact-phone-grid">
                {contacts.map((contact) => (
                  <a
                    href={`https://wa.me/${contact.number}`}
                    target="_blank"
                    rel="noreferrer"
                    key={contact.number}
                  >
                    <MessageCircle size={17} />
                    {contact.display}
                  </a>
                ))}
              </div>

              <div className="ec-contact-detail-heading ec-email-heading">
                <MessageCircle size={22} />
                <h3>Email</h3>
              </div>

              <div className="ec-email-list">
                <a href="mailto:godsfamily2000@gmail.com">
                  godsfamily2000@gmail.com
                </a>
                <a href="mailto:godsfamily2001@gmail.com">
                  godsfamily2001@gmail.com
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <VideoContainer
        title="Ministry Videos"
        categories={[requestedVideos.eventsAndCamps]}
        columns={3}
      />
      {/* FINAL MOTTO */}
      <section className="ec-final-section">
        <div className="ec-container ec-final-inner">
          <div className="ec-final-icon">
            <HeartHandshake size={42} />
          </div>

          <span className="ec-section-label">OUR MOTTO</span>

          <h2>
            WE LOVE, WE CARE, WE SHARE AND WE PRAY FOR THE FAMILIES OF THE
            WORLD.
          </h2>

          <strong>GOD’S FAMILY – SERVING GOD BY SERVING HIS PEOPLE</strong>

          <div className="ec-final-divider" />

          <p>
            LET US COME TOGETHER IN PRAYER, UNITED IN LOVE, STRENGTHENED BY
            GOD’S WORD AND COMMITTED TO THE SERVICE OF JESUS CHRIST.
          </p>

          <p className="ec-final-blessing">
            May every meeting become an opportunity to grow in faith, every
            prayer bring us closer to God and every programme become a blessing
            to individuals, families and communities.
          </p>
        </div>
      </section>
    </main>
  );
}

function VideoIcon() {
  return <CalendarDays size={27} />;
}

export default EventsAndCamps;
