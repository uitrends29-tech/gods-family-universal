
import { BookOpen, Quote } from "lucide-react";
import "../../styles/bible-verses-list.css";

const bibleVerses = [
  {
    reference: "Psalm 46:1",
    verse:
      "God is our refuge and strength, a very present help in trouble.",
  },
  {
    reference: "Matthew 11:28",
    verse:
      "Come unto me, all ye that labour and are heavy laden, and I will give you rest.",
  },
  {
    reference: "Psalm 34:17",
    verse:
      "The righteous cry, and the LORD heareth, and delivereth them out of all their troubles.",
  },
  {
    reference: "Jeremiah 33:3",
    verse:
      "Call unto me, and I will answer thee, and shew thee great and mighty things, which thou knowest not.",
  },
  {
    reference: "James 5:16",
    verse:
      "Confess your faults one to another, and pray one for another, that ye may be healed. The effectual fervent prayer of a righteous man availeth much.",
  },
  {
    reference: "Philippians 4:6–7",
    verse:
      "Be careful for nothing; but in every thing by prayer and supplication with thanksgiving let your requests be made known unto God. And the peace of God, which passeth all understanding, shall keep your hearts and minds through Christ Jesus.",
  },
];

function BibleVersesListSection() {
  return (
    <section className="bible-verses-list-section">
      <div className="container">
        <div className="bible-verses-list-heading">
          <span>WORDS OF FAITH AND ENCOURAGEMENT</span>
          <h2>HOLY BIBLE VERSES – GOD’S LOVE AND PRAYER</h2>
          <div className="bible-verses-list-divider"></div>
        </div>

        <div className="bible-verses-list-grid">
          {bibleVerses.map((item, index) => (
            <article className="bible-verses-list-card" key={item.reference}>
              <div className="bible-verses-list-card-top">
                <span>{String(index + 1).padStart(2, "0")}</span>
                <BookOpen size={23} />
              </div>

              <Quote className="bible-verses-list-quote" size={25} />

              <p>{item.verse}</p>

              <div className="bible-verses-list-reference">
                {item.reference}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default BibleVersesListSection;
