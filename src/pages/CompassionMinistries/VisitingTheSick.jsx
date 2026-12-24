import React from "react";
import {
  Heart,
  HeartPulse,
  Phone,
  MessageCircle,
  Hospital,
  House,
  Users,
  BookOpen,
  Handshake,
  ShieldCheck,
  Stethoscope,
  Activity,
  Clock,
  ArrowRight,
  CheckCircle2,
  Cross,
  CalendarHeart,
  HelpingHand,
} from "lucide-react";

import "../../styles/pages/compassion-ministries/visiting-the-sick-page.css";
import PoorChildrenImages from "../Gallery/PoorChildrenImages";
import VideoContainer from "../../components/common/VideoContainer";
import requestedVideos from "../../data/youtubeVideos/requestedVideos";

const phoneNumbers = [
  "918754054789",
  "919677486631",
  "918124013328",
  "918754685724",
];

const prayerNeeds = [
  "Prayer for people suffering from serious and long-term illnesses.",
  "Prayer for hospital patients and those undergoing medical treatment.",
  "Prayer for people experiencing physical pain and weakness.",
  "Prayer for bedridden people and those unable to carry out daily activities.",
  "Prayer for elderly people facing health challenges.",
  "Prayer for people suffering from emotional distress, fear and discouragement.",
  "Prayer for families caring for sick and dependent loved ones.",
  "Prayer for strength, comfort, peace, healing and recovery.",
  "Prayer for wisdom and guidance for doctors, nurses and caregivers.",
];

const visitActivities = [
  "Meet sick people and offer loving encouragement.",
  "Listen patiently to their concerns and difficulties.",
  "Pray with patients and their family members.",
  "Share comforting and encouraging words from the Holy Bible.",
  "Offer spiritual counselling and emotional support.",
  "Encourage families who are caring for seriously ill loved ones.",
  "Extend practical assistance wherever possible.",
  "Remind patients that they are loved, valued and not forgotten.",
];

const fastingPrayerNeeds = [
  "God's strength during difficult medical treatments.",
  "Comfort for patients experiencing pain and uncertainty.",
  "Peace for families worried about their loved ones.",
  "Wisdom for doctors and healthcare professionals.",
  "Encouragement for caregivers who are physically and emotionally exhausted.",
  "Hope for people facing long periods of illness.",
  "God's guidance in every decision concerning health and treatment.",
];

const scriptures = [
  {
    reference: "JEREMIAH 17:14",
    text: "Heal me, O LORD, and I shall be healed; save me, and I shall be saved: for thou art my praise.",
  },
  {
    reference: "EXODUS 15:26",
    text: "And said, If thou wilt diligently hearken to the voice of the LORD thy God, and wilt do that which is right in his sight, and wilt give ear to his commandments, and keep all his statutes, I will put none of these diseases upon thee, which I have brought upon the Egyptians: for I am the LORD that healeth thee.",
  },
  {
    reference: "PSALM 41:3",
    text: "The LORD will strengthen him upon the bed of languishing: thou wilt make all his bed in his sickness.",
  },
  {
    reference: "PSALM 103:2–3",
    text: "Bless the LORD, O my soul, and forget not all his benefits: Who forgiveth all thine iniquities; who healeth all thy diseases;",
  },
  {
    reference: "PSALM 147:3",
    text: "He healeth the broken in heart, and bindeth up their wounds.",
  },
  {
    reference: "JAMES 5:14–15",
    text: "Is any sick among you? let him call for the elders of the church; and let them pray over him, anointing him with oil in the name of the Lord: And the prayer of faith shall save the sick, and the Lord shall raise him up; and if he have committed sins, they shall be forgiven him.",
  },
  {
    reference: "MATTHEW 11:28",
    text: "Come unto me, all ye that labour and are heavy laden, and I will give you rest.",
  },
  {
    reference: "2 CORINTHIANS 12:9",
    text: "And he said unto me, My grace is sufficient for thee: for my strength is made perfect in weakness. Most gladly therefore will I rather glory in my infirmities, that the power of Christ may rest upon me.",
  },
  {
    reference: "PHILIPPIANS 4:6–7",
    text: "Be careful for nothing; but in every thing by prayer and supplication with thanksgiving let your requests be made known unto God. And the peace of God, which passeth all understanding, shall keep your hearts and minds through Christ Jesus.",
  },
  {
    reference: "1 PETER 5:7",
    text: "Casting all your care upon him; for he careth for you.",
  },
];

const personalPrayerSupport = [
  "Personal Healing Prayer.",
  "Telephone and WhatsApp Prayer.",
  "Hospital and Home Visit Prayer.",
  "Special Intercessory Prayer.",
  "Fasting Prayer Support.",
  "Prayer for Seriously Ill Patients.",
  "Family Prayer and Spiritual Counselling.",
  "Prayer for Strength, Comfort and Recovery.",
];

const supportWays = [
  "Becoming a regular prayer partner.",
  "Volunteering to visit sick and bedridden people.",
  "Helping with travel expenses for hospital and home visits.",
  "Supporting needy patients and their families with essential necessities.",
  "Contributing towards compassionate outreach activities.",
  "Introducing this ministry to churches, friends and generous well-wishers.",
];

function WhatsAppContacts({ title, subtitle }) {
  return (
    <div className="vts-contact-box">
      <div className="vts-contact-heading">
        <span className="vts-contact-icon">
          <MessageCircle size={23} />
        </span>
        <div>
          <span className="vts-eyebrow">{subtitle}</span>
          <h3>{title}</h3>
        </div>
      </div>

      <div className="vts-contact-list">
        {phoneNumbers.map((number) => (
          <a
            key={number}
            href={`https://wa.me/${number}`}
            target="_blank"
            rel="noreferrer"
            className="vts-contact-link"
          >
            <MessageCircle size={17} />
            <span>
              +{number.slice(0, 2)} {number.slice(2, 6)} {number.slice(6, 10)}
            </span>
            <ArrowRight size={15} />
          </a>
        ))}
      </div>
    </div>
  );
}

function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="vts-section-heading">
      <span className="vts-eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
      <span className="vts-heading-line" />
    </div>
  );
}

function NumberedList({ items, className = "" }) {
  return (
    <div className={`vts-numbered-list ${className}`}>
      {items.map((item, index) => (
        <div className="vts-numbered-item" key={item}>
          <span className="vts-item-number">
            {String(index + 1).padStart(2, "0")}
          </span>
          <CheckCircle2 size={17} />
          <p>{item}</p>
        </div>
      ))}
    </div>
  );
}

export default function VisitingTheSick() {
  return (
    <main className="vts-page">
      {/* HERO */}
      <section className="vts-hero">
        <div className="vts-hero-pattern" />

        <div className="vts-hero-inner">
          <div className="vts-hero-content">
            <span className="vts-hero-kicker">
              GOD’S FAMILY MINISTRY · COMPASSION MINISTRIES
            </span>

            <div className="vts-hero-label">
              <HeartPulse size={16} />
              <span>HEALING PRAYER & COMPASSIONATE CARE</span>
            </div>

            <h1>
              VISITING
              <span>THE SICK</span>
            </h1>

            <h2>
              Bringing the Love, Comfort, Healing Prayer and Compassion of
              Christ to the Sick and Suffering
            </h2>

            <div className="vts-hero-verse">
              <span className="vts-quote-mark">“</span>
              <p>“I was sick, and ye visited me.”</p>
              <strong>MATTHEW 25:36 (KJV)</strong>
            </div>

            <a href="#vts-contact" className="vts-hero-button">
              <MessageCircle size={17} />
              REQUEST PRAYER
              <ArrowRight size={16} />
            </a>
          </div>

          <div className="vts-hero-visual">
            <div className="vts-visual-orbit vts-orbit-one" />
            <div className="vts-visual-orbit vts-orbit-two" />

            <div className="vts-visual-center">
              <div className="vts-visual-cross">
                <Cross size={48} strokeWidth={1.5} />
              </div>
              <div className="vts-visual-heart">
                <Heart size={30} fill="currentColor" />
              </div>
            </div>

            <div className="vts-floating-card vts-floating-top">
              <HeartPulse size={20} />
              <span>Healing Prayer</span>
            </div>

            <div className="vts-floating-card vts-floating-bottom">
              <Handshake size={20} />
              <span>Love & Compassion</span>
            </div>

            <div className="vts-visual-caption">
              <span>WE PRAY</span>
              <span className="vts-caption-dot" />
              <span>WE CARE</span>
              <span className="vts-caption-dot" />
              <span>WE VISIT</span>
            </div>
          </div>
        </div>

        <div className="vts-hero-footer">
          <span>PRAYER</span>
          <span>ENCOURAGEMENT</span>
          <span>COMPASSION</span>
          <span>HOPE</span>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="vts-introduction">
        <div className="vts-intro-visual">
          <div className="vts-intro-top">
            <HeartPulse size={19} />
            <span>A MINISTRY OF LOVE</span>
          </div>

          <div className="vts-intro-symbol">
            <div className="vts-intro-symbol-ring">
              <Heart size={65} strokeWidth={1.2} />
            </div>
            <span>YOU ARE NOT FORGOTTEN</span>
          </div>

          <div className="vts-intro-bottom">
            <span>GOD’S FAMILY MINISTRY</span>
            <Cross size={20} />
          </div>
        </div>

        <div className="vts-intro-content">
          <span className="vts-eyebrow">OUR HEARTFELT MINISTRY</span>
          <h2>OUR HEARTFELT MINISTRY AMONG THE SICK AND SUFFERING</h2>

          <p>
            Sickness is one of the most painful and challenging experiences in
            human life. When someone becomes seriously ill, the entire family
            may experience fear, anxiety, helplessness and emotional suffering.
            A hospital bed, a long period of medical treatment, a chronic
            illness or being bedridden at home can bring loneliness,
            discouragement and uncertainty about the future.
          </p>

          <p>
            Many sick people silently shed tears, longing for someone to visit
            them, listen to their pain, pray with them and give them words of
            hope. Some are admitted to hospitals and struggling with serious
            illnesses. Some are suffering from chronic diseases and physical
            disabilities. Others are confined to their homes, unable to walk,
            work or carry out their daily activities. Their family members also
            carry heavy emotional and financial burdens while caring for their
            loved ones.
          </p>

          <p>
            At GOD’S FAMILY MINISTRY, we believe that visiting the sick,
            comforting the suffering and praying for those in distress are
            important expressions of Christian love and compassion. We do not
            want sick people to feel abandoned or forgotten. Our heartfelt
            desire is to reach them with the love of Jesus Christ, encourage
            their hearts, strengthen their faith and remind them that they are
            precious in God’s sight.
          </p>

          <p>
            Therefore, through our VISITING THE SICK AND HEALING PRAYER
            MINISTRY, we reach out to sick and suffering individuals and their
            families through telephone calls, WhatsApp, email, social media, our
            website and personal visits.
          </p>

          <div className="vts-intro-highlight">
            <Heart size={21} />
            <strong>
              No sick person should feel abandoned. Every suffering person
              deserves love, prayer, encouragement and compassionate care.
            </strong>
          </div>
        </div>
      </section>

      {/* HEALING PRAYER */}
      <section className="vts-prayer-section vts-section-space">
        <div className="vts-container">
          <div className="vts-number-heading">
            <span className="vts-section-number">01</span>
            <div>
              <span className="vts-eyebrow">
                REACHING PEOPLE THROUGH PRAYER
              </span>
              <h2>HEALING PRAYER THROUGH PHONE CALLS AND WHATSAPP</h2>
            </div>
          </div>

          <div className="vts-prayer-layout">
            <div className="vts-prayer-main">
              <div className="vts-prayer-intro">
                <span className="vts-round-icon">
                  <Phone size={27} />
                </span>
                <div>
                  <h3>We Are Here to Pray With You</h3>
                  <p>
                    Every day, many sick people and families contact GOD’S
                    FAMILY MINISTRY seeking prayer, encouragement and spiritual
                    support. They share their health difficulties, medical
                    challenges, emotional struggles and prayer requests through
                    telephone calls, WhatsApp messages and other communication
                    platforms.
                  </p>
                </div>
              </div>

              <p className="vts-prayer-description">
                We lovingly receive their prayer requests and pray for them
                through phone calls and online prayer support. We pray for
                people suffering from various kinds of sicknesses, diseases,
                physical weaknesses, chronic illnesses, pain, disabilities and
                other health difficulties.
              </p>

              <div className="vts-prayer-list-heading">
                <HeartPulse size={19} />
                <h3>OUR PRAYERS INCLUDE</h3>
              </div>

              <NumberedList items={prayerNeeds} />

              <div className="vts-prayer-belief">
                <BookOpen size={23} />
                <p>
                  We believe that prayer is a wonderful privilege through which
                  we can bring our needs before Almighty God. We encourage every
                  sick person and family to call upon the Lord, trust in His
                  mercy and receive strength through His Word.
                </p>
              </div>
            </div>

            <aside className="vts-prayer-sidebar">
              <div className="vts-sidebar-icon">
                <MessageCircle size={33} />
              </div>
              <span className="vts-eyebrow">WE ARE READY TO PRAY</span>
              <h3>Need Healing Prayer?</h3>
              <p>
                Contact GOD’S FAMILY MINISTRY and share your prayer request. We
                would be privileged to pray with you.
              </p>

              <WhatsAppContacts
                title="Prayer Support for Healing and Miracle"
                subtitle="WHATSAPP PRAYER SUPPORT"
              />

              <WhatsAppContacts
                title="Prayer Help for Healing and Miracle"
                subtitle="CONTACT OUR PRAYER TEAM"
              />
            </aside>
          </div>
        </div>
      </section>

      {/* HOSPITAL AND HOME VISITS */}
      <section className="vts-visits-section vts-section-space">
        <div className="vts-container">
          <SectionHeading
            eyebrow="PERSONAL CARE & ENCOURAGEMENT"
            title="PHYSICAL VISITS TO HOSPITALS AND HOMES"
            description="A caring presence, a sincere prayer and a kind word can bring comfort to someone experiencing a difficult season."
          />

          <div className="vts-visit-intro-grid">
            <div className="vts-visit-intro-card">
              <span className="vts-visit-icon">
                <Hospital size={32} />
              </span>
              <h3>Hospital Visits</h3>
              <p>
                Our Compassion Ministry reaches out personally to sick people
                who are admitted to hospitals, nursing homes and other care
                facilities, wherever visits are permitted.
              </p>
            </div>

            <div className="vts-visit-intro-card">
              <span className="vts-visit-icon">
                <House size={32} />
              </span>
              <h3>Home Visits</h3>
              <p>
                We also visit bedridden and seriously ill people at their homes,
                according to their needs and our available resources.
              </p>
            </div>
          </div>

          <div className="vts-visit-activities">
            <div className="vts-visit-activities-heading">
              <span className="vts-eyebrow">DURING THESE VISITS</span>
              <h3>WE SEEK TO</h3>
              <p>
                Offer practical care and spiritual encouragement with love,
                patience and respect.
              </p>
            </div>

            <NumberedList items={visitActivities} className="vts-visit-list" />
          </div>

          <div className="vts-visit-bottom">
            <div className="vts-visit-bottom-icon">
              <Heart size={27} />
            </div>
            <div>
              <h3>A Small Visit Can Make a Big Difference</h3>
              <p>
                Sometimes a short visit, a sincere prayer, a kind word or a
                caring presence can bring great comfort to someone who is
                suffering. Our desire is to become instruments of God’s love and
                compassion to those who need encouragement most.
              </p>
              <p className="vts-privacy-note">
                <ShieldCheck size={16} />
                All visits are arranged with respect for the patient’s wishes,
                hospital rules, privacy and medical needs.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FASTING PRAYER */}
      <section className="vts-fasting-section vts-section-space">
        <div className="vts-container">
          <div className="vts-number-heading">
            <span className="vts-section-number">03</span>
            <div>
              <span className="vts-eyebrow">
                INTERCESSION & SPIRITUAL SUPPORT
              </span>
              <h2>SPECIAL HEALING AND FASTING PRAYER MINISTRY</h2>
            </div>
          </div>

          <div className="vts-fasting-layout">
            <div className="vts-fasting-art">
              <div className="vts-fasting-art-circle">
                <CalendarHeart size={57} />
              </div>
              <span>SPECIAL PRAYER</span>
              <h3>Standing Together in Prayer</h3>
              <p>For the sick, the suffering and their families.</p>
            </div>

            <div className="vts-fasting-content">
              <p>
                At GOD’S FAMILY MINISTRY, we conduct special intercessory
                prayers and fasting prayer programmes for sick people and
                families facing difficult health situations.
              </p>

              <p>
                We bring their names and prayer requests before Almighty God and
                pray for His mercy, strength, healing and comfort. We pray for
                people suffering from different illnesses and infirmities, and
                for those who are undergoing surgery, treatment or recovery.
              </p>

              <div className="vts-fasting-list-heading">
                <Activity size={19} />
                <h3>WE ALSO PRAY FOR</h3>
              </div>

              <NumberedList items={fastingPrayerNeeds} />

              <div className="vts-testimony-note">
                <HeartPulse size={24} />
                <p>
                  We are grateful for the testimonies shared by individuals and
                  families who believe they have experienced God’s healing,
                  strength, comfort and deliverance through prayer. Such
                  testimonies encourage us to continue praying with faith and
                  compassion, giving all glory to Almighty God.
                </p>
              </div>
            </div>
          </div>

          <div className="vts-medical-disclaimer">
            <ShieldCheck size={27} />
            <div>
              <h3>OUR COMMITMENT TO RESPONSIBLE CARE</h3>
              <p>
                We believe in God’s power to heal, but we also recognise that
                each person’s circumstances and recovery journey may be
                different. We do not promise guaranteed healing or miracles. We
                encourage everyone to continue appropriate medical treatment and
                follow the advice of qualified healthcare professionals while
                seeking God’s help through prayer.
              </p>
            </div>
          </div>

          <div className="vts-fasting-contacts">
            <div>
              <span className="vts-eyebrow">PRAYER SUPPORT</span>
              <h3>Healing and Miracle Prayer Contact</h3>
              <p>
                Reach out to our ministry for healing prayer and spiritual
                encouragement.
              </p>
            </div>
            <WhatsAppContacts
              title="Contact for Healing and Miracle"
              subtitle="WHATSAPP CONTACT NUMBERS"
            />
            <WhatsAppContacts
              title="Mobile Number for Healing and Miracle"
              subtitle="WHATSAPP PRAYER SUPPORT"
            />
          </div>
        </div>
      </section>

      {/* BIBLE VERSES */}
      <section className="vts-scripture-section vts-section-space">
        <div className="vts-container">
          <SectionHeading
            eyebrow="STRENGTH FROM THE HOLY BIBLE"
            title="GOD’S WORD BRINGS HOPE TO THE SICK"
            description="The Holy Bible contains many wonderful promises and words of comfort for people who are sick, weak, frightened or discouraged. These Scriptures remind us of God’s love, mercy, faithfulness and presence during difficult times."
          />

          <div className="vts-scripture-grid">
            {scriptures.map((verse, index) => (
              <article
                className={`vts-scripture-card ${
                  index === 0 || index === 5 ? "vts-scripture-featured" : ""
                }`}
                key={verse.reference}
              >
                <div className="vts-scripture-top">
                  <BookOpen size={19} />
                  <span>{String(index + 1).padStart(2, "0")}</span>
                </div>
                <h3>{verse.reference}</h3>
                <p>“{verse.text}”</p>
                <strong>KING JAMES VERSION</strong>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* INVITATION */}
      <section className="vts-invitation-section vts-section-space">
        <div className="vts-container">
          <div className="vts-number-heading">
            <span className="vts-section-number">05</span>
            <div>
              <span className="vts-eyebrow">A HEARTFELT INVITATION</span>
              <h2>DEAR SICK BROTHERS AND SISTERS, YOU ARE NOT ALONE!</h2>
            </div>
          </div>

          <div className="vts-invitation-layout">
            <div className="vts-invitation-content">
              <p>
                If you or any member of your family is suffering from sickness,
                physical weakness, chronic disease or any other health
                difficulty, please do not suffer in silence. We lovingly invite
                you to contact GOD’S FAMILY MINISTRY and share your prayer
                request with us.
              </p>

              <p>
                Whether you are admitted to a hospital, confined to your home,
                undergoing medical treatment or caring for a sick family member,
                we would be privileged to pray with you and offer spiritual
                encouragement.
              </p>

              <div className="vts-invitation-subheading">
                <HeartPulse size={20} />
                <h3>YOU MAY CONTACT US FOR</h3>
              </div>

              <NumberedList
                items={personalPrayerSupport}
                className="vts-invitation-list"
              />

              <div className="vts-information-note">
                <ShieldCheck size={22} />
                <p>
                  Please share only the personal and medical information
                  necessary for your prayer request. We will treat your request
                  with care and respect. Hospital and home visits are subject to
                  availability, distance, patient consent and applicable
                  hospital rules.
                </p>
              </div>
            </div>

            <aside className="vts-invitation-sidebar" id="vts-contact">
              <div className="vts-invitation-sidebar-icon">
                <Phone size={30} />
              </div>
              <span className="vts-eyebrow">WE ARE HERE TO PRAY FOR YOU</span>
              <h3>Healing Prayer and Visiting the Sick</h3>
              <p>
                Send your prayer request through WhatsApp. Our ministry would be
                glad to stand with you in prayer.
              </p>

              <WhatsAppContacts
                title="WhatsApp Contact Numbers"
                subtitle="HEALING PRAYER SUPPORT"
              />

              <div className="vts-other-platforms">
                <p>You may also send your prayer requests through:</p>
                <div>
                  <span>
                    <MessageCircle size={15} /> Website
                  </span>
                  <span>
                    <MessageCircle size={15} /> Email
                  </span>
                  <span>
                    <Users size={15} /> Social Media
                  </span>
                </div>
                <small>
                  Facebook and Instagram platforms are also available for
                  prayer-request communication.
                </small>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* SUPPORT */}
      <section className="vts-support-section vts-section-space">
        <div className="vts-container">
          <SectionHeading
            eyebrow="BECOME A BLESSING"
            title="JOIN HANDS WITH US – SUPPORT OUR VISITING THE SICK MINISTRY"
            description="Your prayers, voluntary service and generous support can help us reach more sick and suffering people with love and compassion."
          />

          <div className="vts-support-intro">
            <p>Dear friends, brothers and sisters in Christ,</p>
            <p>
              There are countless sick and suffering people around us who need
              more than medicine and treatment. They also need love,
              encouragement, prayer, friendship and someone who will stand
              beside them during their difficult moments.
            </p>
            <p>
              A hospital visit can bring comfort to a lonely patient. A
              telephone prayer can encourage someone who has lost hope. A kind
              word can strengthen a discouraged family. A small act of
              compassion can remind a suffering person that he or she is not
              forgotten.
            </p>
            <p>
              We warmly invite you to become a prayer partner, volunteer or
              supporter of this ministry. Your voluntary contributions can help
              us reach more sick people through hospital visits, home visits,
              telephone prayer support, outreach activities and compassionate
              assistance.
            </p>
          </div>

          <div className="vts-support-layout">
            <div className="vts-support-card-heading">
              <div className="vts-support-card-icon">
                <Handshake size={36} />
              </div>
              <span className="vts-eyebrow">SERVE WITH COMPASSION</span>
              <h3>YOU CAN SUPPORT US BY</h3>
              <p>
                Every act of kindness can become a source of hope to someone who
                is suffering.
              </p>
            </div>

            <NumberedList items={supportWays} className="vts-support-list" />
          </div>

          <div className="vts-support-closing">
            <Heart size={23} />
            <p>
              Every prayer, every visit, every helping hand and every
              contribution offered with love can make a meaningful difference in
              someone’s life.
            </p>
          </div>
        </div>
        <PoorChildrenImages />
      </section>
      <VideoContainer
        title="Ministry Videos"
        categories={[requestedVideos.visitingTheSick]}
        columns={3}
      />

      {/* FINAL INVITATION */}
      <section className="vts-final-cta">
        <div className="vts-final-pattern" />
        <div className="vts-final-inner">
          <div className="vts-final-icon">
            <HeartPulse size={43} />
          </div>
          <span className="vts-eyebrow">LET US SERVE TOGETHER</span>
          <h2>LET US VISIT THE SICK, PRAY FOR THE SUFFERING AND BRING HOPE.</h2>
          <p>
            Let us remember the sick, comfort the suffering, encourage the
            discouraged and share the healing love and compassion of Jesus
            Christ.
          </p>
          <div className="vts-final-ministry">
            <strong>GOD’S FAMILY MINISTRY</strong>
            <span>Serving God by Serving His People</span>
          </div>
          <div className="vts-final-motto">
            We Love, We Care, We Share and We Pray for the Families of the
            World.
          </div>
          <a href="#vts-contact" className="vts-final-button">
            JOIN HANDS WITH US
            <ArrowRight size={17} />
          </a>
          <p className="vts-final-blessing">
            Come, join hands with us! Let us visit the sick, pray for the
            suffering and bring hope to those who need our love and compassion.
            May Almighty God bless you and your family abundantly!
          </p>
        </div>
      </section>
    </main>
  );
}
