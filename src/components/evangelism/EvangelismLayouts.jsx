import { Link } from "react-router-dom";
import { ArrowRight, BookOpen, Church, Cross, Globe2, HeartHandshake, MessageCircle, Phone, Users, Compass, CheckCircle2, Sprout, HandHeart } from "lucide-react";
import pages from "../../data/evangelismPages";
import "../../styles/pages/evangelism-pages.css";

const links = [
  ["Evangelism", "/evangelism", Globe2],
  ["Follow Up", "/evangelism/follow-up-ministry", HeartHandshake],
  ["Baptism", "/evangelism/baptism", Cross],
  ["Soul Winning", "/evangelism/soul-winning", Users],
  ["Discipleship", "/evangelism/discipleship", BookOpen],
  ["Church Planting", "/evangelism/church-planting", Church],
];
const phones = ["+918754054789", "+919677486631", "+918124013328", "+918754685724"];
const titles = {
  evangelism: "EVANGELISM", followUp: "FOLLOW-UP", baptism: "BAPTISM",
  soulWinning: "SOUL WINNING", discipleship: "DISCIPLESHIP", churchPlanting: "CHURCH PLANTING",
};
const subtitles = {
  evangelism: "Sharing the Love of Jesus Christ with the World",
  followUp: "Walking Together in Faith, Love, Prayer and Fellowship",
  baptism: "A Biblical Step of Faith and Obedience",
  soulWinning: "Reaching Hearts with the Message of Salvation",
  discipleship: "Growing in Faith, Truth and Spiritual Maturity",
  churchPlanting: "Establishing Churches and Communities of Faith",
};

function ContactStrip() {
  return <section className="evx-contact"><div><span className="evx-eyebrow">WE ARE HERE TO PRAY WITH YOU</span><h2>Need prayer or spiritual support?</h2><p>Contact GOD’S FAMILY MINISTRY.</p></div><div className="evx-contact-numbers">{phones.map(n => <a key={n} href={`https://wa.me/${n.slice(1)}`}><MessageCircle size={16}/>{n}</a>)}</div></section>;
}
function SideNav() { return <aside className="evx-side"><span className="evx-eyebrow">EXPLORE</span><h3>Evangelism Ministry</h3>{links.map(([label,path,Icon])=><Link to={path} key={path}><Icon size={17}/>{label}<ArrowRight size={15}/></Link>)}<div className="evx-side-note"><HandHeart/><strong>We love, we care, we share and we pray.</strong></div></aside>; }
function SourceText({ value }) {
  if (!value) return null;
  const isQuote = /^[“\"]/.test(value) && value.length > 30;
  const isPhone = /(?:\+91\s*)?8\d{9}/.test(value) && /(number|contact|phone|whatsapp)/i.test(value);
  const isNumber = /^\d+\.\s/.test(value);
  const isHeading = value.length < 100 && (/^[A-Z][A-Z0-9\s:–—,&'’()!?-]+$/.test(value) || /^(OUR VISION|OUR MISSION|OUR COMMITMENT|OUR OBJECTIVES|INTRODUCTION|THE IMPORTANCE|THE BIBLICAL|WHO CAN|WHY|HOW|HOLY BIBLE|OUR MAIN|OUR PURPOSE|OUR MOTTO)/i.test(value));
  if (isPhone) return <p className="evx-phone-line"><Phone size={15}/>{value}</p>;
  if (isQuote) return <blockquote className="evx-quote">{value}</blockquote>;
  if (isHeading) return <h2 className="evx-content-heading">{value}</h2>;
  if (/^[•-]\s/.test(value) || isNumber) return <p className="evx-list-line"><CheckCircle2 size={16}/><span>{value.replace(/^[•-]\s*/, "")}</span></p>;
  return <p className="evx-paragraph">{value}</p>;
}
function Content({ items }) { return <div className="evx-prose">{items.map((s,i)=><SourceText key={`${i}-${s.slice(0,12)}`} value={s}/>)}</div>; }
function Shell({ children, variant="" }) { return <main className={`evx-page ${variant}`}><div className="evx-body"><div className="evx-main-column">{children}</div><SideNav/></div><ContactStrip/><footer className="evx-footer">GOD’S FAMILY – THE UNIVERSAL FAMILY <span>Serving God by Serving His People</span></footer></main>; }
function Head({ data, kicker="GOD’S FAMILY – THE UNIVERSAL FAMILY" }) { return <><span className="evx-eyebrow">{kicker}</span><h1>{data[0] || ""}</h1><p className="evx-lead">{data[1] || ""}</p>{data[2] && <blockquote className="evx-hero-verse">{data[2]}</blockquote>}</>; }

// 1. Main Evangelism: editorial hero + three outreach pillars + complete source content.
export function EvangelismLayout() {
 const d=pages.evangelism, body=d.slice(3);
 const cards=[{n:"01",title:"Village Ministry",desc:"Reaching rural communities with the Gospel and prayer."},{n:"02",title:"Gospel Literature",desc:"Sharing Christian literature and Gospel tracts."},{n:"03",title:"Digital Outreach",desc:"Using online platforms to share teaching, prayer and hope."}];
 return <Shell variant="evx-evangelism"><section className="evx-main-hero"><div className="evx-main-hero-copy"><Head data={d}/></div><div className="evx-hero-mark"><Globe2/><span>GO INTO ALL THE WORLD</span><b>MARK 16:15</b></div></section><section className="evx-pillars"><div className="evx-section-intro"><span className="evx-eyebrow">OUR OUTREACH</span><h2>Sharing the Gospel in every possible way</h2></div><div className="evx-pillar-grid">{cards.map(c=><article key={c.n}><span>{c.n}</span><h3>{c.title}</h3><p>{c.desc}</p></article>)}</div></section><section className="evx-content-panel"><Content items={body}/></section></Shell>;
}

// 2. Follow Up: relationship-focused timeline layout.
export function FollowUpLayout() {
 const d=pages.followUp, body=d.slice(3);
 const stages=["Stay connected","Visit and encourage","Pray together","Grow through the Word"];
 return <Shell variant="evx-follow"><header className="evx-follow-hero"><div className="evx-follow-icon"><HeartHandshake/></div><div><Head data={d}/></div></header><section className="evx-follow-journey"><span className="evx-eyebrow">A CONTINUING SPIRITUAL JOURNEY</span><h2>Walking alongside every believer</h2><div className="evx-journey-steps">{stages.map((s,i)=><div key={s}><b>0{i+1}</b><span>{s}</span></div>)}</div></section><section className="evx-follow-copy"><Content items={body}/></section></Shell>;
}

// 3. Baptism: clean teaching layout with a prominent baptism statement and numbered cards.
export function BaptismLayout() {
 const d=pages.baptism, body=d.slice(3);
 const principles=["A public declaration of faith","Identification with Christ","A step of obedience","A new life in Christ"];
 return <Shell variant="evx-baptism"><header className="evx-baptism-hero"><div className="evx-baptism-symbol"><Cross/></div><div><Head data={d} kicker="A FOUNDATION OF CHRISTIAN FAITH"/></div></header><section className="evx-baptism-principles"><span className="evx-eyebrow">THE MEANING OF BAPTISM</span><h2>An outward declaration of an inward faith</h2><div className="evx-principle-grid">{principles.map((p,i)=><article key={p}><b>0{i+1}</b><h3>{p}</h3></article>)}</div></section><section className="evx-baptism-content"><Content items={body}/></section></Shell>;
}

// 4. Soul Winning: bold mission banner and outreach field-note layout.
export function SoulWinningLayout() {
 const d=pages.soulWinning, body=d.slice(3);
 return <Shell variant="evx-soul"><header className="evx-soul-hero"><div className="evx-soul-orbit"><Users/><span>EVERY SOUL MATTERS</span></div><div><Head data={d} kicker="THE GREAT COMMISSION"/></div></header><section className="evx-soul-statement"><span>OUR HEART FOR SOULS</span><h2>That every person may hear the message of salvation.</h2></section><section className="evx-soul-content"><Content items={body}/></section></Shell>;
}

// 5. Discipleship: structured growth pathway with milestone rail.
export function DiscipleshipLayout() {
 const d=pages.discipleship, body=d.slice(3);
 const stages=["Know the Word","Build a life of prayer","Live out Christ’s teachings","Serve and strengthen others"];
 return <Shell variant="evx-disciple"><header className="evx-disciple-hero"><div className="evx-disciple-badge"><BookOpen/><span>GROW · LEARN · SERVE</span></div><div><Head data={d} kicker="BECOMING FAITHFUL FOLLOWERS OF JESUS"/></div></header><section className="evx-growth"><span className="evx-eyebrow">THE DISCIPLESHIP PATHWAY</span><h2>A life of continual spiritual growth</h2><div className="evx-growth-rail">{stages.map((s,i)=><div key={s}><b>{`0${i+1}`}</b><span>{s}</span></div>)}</div></section><section className="evx-disciple-content"><Content items={body}/></section></Shell>;
}

// 6. Church Planting: vision-led landscape layout and mission content.
export function ChurchPlantingLayout() {
 const d=pages.churchPlanting, body=d.slice(3);
 const goals=["Tribal and rural villages","House churches and prayer fellowships","Biblical teaching and worship","Local leaders and growing congregations"];
 return <Shell variant="evx-church"><header className="evx-church-hero"><div className="evx-church-emblem"><Church/><span>ROOTED IN CHRIST</span></div><div><Head data={d} kicker="BUILDING CHRIST-CENTRED COMMUNITIES"/></div></header><section className="evx-church-vision"><span className="evx-eyebrow">OUR VISION IN ACTION</span><h2>Establishing places of worship, prayer and fellowship</h2><div className="evx-church-goals">{goals.map((g,i)=><div key={g}><Sprout/><b>0{i+1}</b><span>{g}</span></div>)}</div></section><section className="evx-church-content"><Content items={body}/></section></Shell>;
}
