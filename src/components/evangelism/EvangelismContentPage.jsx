import { Link } from "react-router-dom";
import {
  ArrowRight,
  BookOpen,
  Cross,
  HeartHandshake,
  MessageCircle,
  Phone,
  Users,
  Globe2 ,
  Church,
  HandHeart,
  BookMarked,
  Share2,
  ShieldCheck,
} from "lucide-react";
import evangelismPages from "../../data/evangelismPages";
import "../../styles/pages/evangelism-shared.css";

const phoneNumbers = [
  "+91 8754054789",
  "+91 9677486631",
  "+91 8124013328",
  "+91 8754685724",
];

const submenuLinks = [
  { title: "Follow Up", path: "/evangelism/follow-up", icon: HeartHandshake },
  { title: "Baptism", path: "/evangelism/baptism", icon: Cross },
  { title: "Soul Winning", path: "/evangelism/soul-winning", icon: Users },
  { title: "Discipleship", path: "/evangelism/discipleship", icon: BookOpen },
  { title: "Church Planting", path: "/evangelism/church-planting", icon: Church },
];

const mainIcons = [Globe2, BookMarked, Share2];

function isPhoneLine(value) {
  return /(?:\+91\s*)?8\d{9}/.test(value) && /(number|contact|phone|whatsapp)/i.test(value);
}

function isBibleHeading(value) {
  return /^(?:\d+\.\s*)?(?:[1-3]\s*)?[A-Z][A-Z0-9\s:–—,&'()-]+(?:\(KJV\))?$/.test(value)
    && /(BIBLE|SCRIPTURE|KJV|MARK|MATTHEW|ACTS|ROMANS|JOHN|PSALM|GALATIANS|HEBREWS|PETER|TIMOTHY|EPHESIANS|CORINTHIANS|THESSALONIANS|ISAIAH|PROVERBS|LUKE|GENESIS|TITUS|JAMES|COLOSSIANS|PHILIPPIANS|REVELATION|DEUTERONOMY|EZEKIEL|1 SAMUEL|2 SAMUEL|1 CHRONICLES|2 CHRONICLES|ZECHARIAH|MICAH|DANIEL|JEREMIAH)/i.test(value);
}

function isSectionHeading(value) {
  if (value.length > 105) return false;
  if (/^(?:\d+\.\s*)?[A-Z][A-Z0-9\s:–—,&'’()!?-]+$/.test(value)) return true;
  return /^(OUR VISION|OUR MISSION|OUR COMMITMENT|OUR MOTTO|INTRODUCTION|WHAT IS|WHO CAN|THE IMPORTANCE|JOIN HANDS|BECOME A PART|CONTACT GOD|SUPPORT OUR|A HEARTFELT|WHY IS|HOW TO|HOLY BIBLE|THE BIBLICAL|OUR MAIN|OUR FOLLOW-UP|OUR SOUL|OUR DISCIPLESHIP|OUR CHURCH)/i.test(value);
}

function isNumberedHeading(value) {
  return /^\d+\.\s+[A-Z][A-Z\s'’–—-]{3,}$/.test(value) && value.length < 100;
}

function isQuote(value) {
  return (value.startsWith("“") || value.startsWith('"') || value.startsWith("‘")) && value.length > 35;
}

function ContactPanel({ whatsapp = false }) {
  return (
    <div className="evg-contact-card">
      <div className="evg-contact-symbol">
        {whatsapp ? <MessageCircle size={23} /> : <Phone size={23} />}
      </div>
      <div className="evg-contact-body">
        <span>{whatsapp ? "WHATSAPP PRAYER SUPPORT" : "PHONE CALL PRAYER SUPPORT"}</span>
        <h3>{whatsapp ? "Connect with our ministry" : "Speak with our prayer team"}</h3>
        <div className="evg-phone-list">
          {phoneNumbers.map((number) => (
            <a
              key={number}
              href={whatsapp ? `https://wa.me/${number.replace(/\D/g, "")}` : `tel:${number.replace(/\s/g, "")}`}
              target={whatsapp ? "_blank" : undefined}
              rel={whatsapp ? "noreferrer" : undefined}
            >
              {number}
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}

function ContentBlock({ value, index, pageKey }) {
  if (!value) return null;

  if (isPhoneLine(value)) {
    return (
      <div className="evg-source-contact-line" key={`${pageKey}-${index}`}>
        <Phone size={16} />
        <span>{value}</span>
      </div>
    );
  }

  if (isBibleHeading(value)) {
    return <h3 className="evg-verse-reference" key={`${pageKey}-${index}`}>{value}</h3>;
  }

  if (isSectionHeading(value) || isNumberedHeading(value)) {
    return <h2 className="evg-source-heading" key={`${pageKey}-${index}`}>{value}</h2>;
  }

  if (isQuote(value)) {
    return <blockquote className="evg-source-quote" key={`${pageKey}-${index}`}>{value}</blockquote>;
  }

  if (/^(?:\d+\.|[•-])\s/.test(value)) {
    return <p className="evg-source-list-item" key={`${pageKey}-${index}`}>{value}</p>;
  }

  return <p className="evg-source-paragraph" key={`${pageKey}-${index}`}>{value}</p>;
}

export default function EvangelismContentPage({ pageKey, pageTitle, pageSubtitle, isMain = false }) {
  const content = evangelismPages[pageKey] || [];
  const first = content[0] || pageTitle;
  const second = content[1] || pageSubtitle;
  const third = content[2] || "";

  // The first three source paragraphs form the page heading area.
  const body = content.slice(3);

  return (
    <main className={`evg-page ${isMain ? "evg-main-page" : ""}`}>
      <header className="evg-hero">
        <div className="evg-hero-shade" />
        <div className="evg-hero-content">
          <span className="evg-kicker">GOD’S FAMILY – THE UNIVERSAL FAMILY</span>
          <h1>{isMain ? pageTitle : (first || pageTitle)}</h1>
          <p>{isMain ? pageSubtitle : (second || pageSubtitle)}</p>
          {third && <div className="evg-hero-scripture">{third}</div>}
        </div>
      </header>

      <section className="evg-content-wrap">
        <div className="evg-content-layout">
          <article className="evg-document-content">
            {body.map((value, index) => (
              <ContentBlock value={value} index={index} pageKey={pageKey} key={`${pageKey}-${index}`} />
            ))}
          </article>

          <aside className="evg-side-column">
            <div className="evg-side-intro">
              <span>GOD’S FAMILY MINISTRY</span>
              <h3>Sharing the Gospel with Love</h3>
              <p>Serving God by serving His people through prayer, evangelism, fellowship and compassion.</p>
            </div>
            <ContactPanel />
            <ContactPanel whatsapp />
            <div className="evg-side-menu">
              <span>EVANGELISM MINISTRY</span>
              <h3>Explore Our Ministries</h3>
              {submenuLinks.map(({ title, path, icon: Icon }) => (
                <Link to={path} key={path}>
                  <Icon size={17} />
                  {title}
                  <ArrowRight size={15} />
                </Link>
              ))}
            </div>
          </aside>
        </div>
      </section>

      <section className="evg-prayer-band">
        <div>
          <span>GOD’S FAMILY – THE UNIVERSAL FAMILY</span>
          <h2>WE LOVE, WE CARE, WE SHARE AND WE PRAY FOR THE FAMILIES OF THE WORLD.</h2>
          <p>Pastor P. R. Pani · Founder Cum President</p>
        </div>
      </section>
    </main>
  );
}
