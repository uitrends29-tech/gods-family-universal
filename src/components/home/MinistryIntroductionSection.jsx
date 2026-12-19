
import { Cross } from "lucide-react";
import "../../styles/ministry-introduction.css";

function MinistryIntroductionSection() {
  return (
    <section className="ministry-introduction-section">
      <div className="container">
        <div className="ministry-introduction-content">
          <div className="ministry-introduction-icon">
            <Cross size={32} />
          </div>

          <span className="ministry-introduction-label">
            WELCOME TO
          </span>

          <h2>GOD’S FAMILY MINISTRY</h2>

          <div className="ministry-introduction-divider"></div>

          <p>
            Sharing God's Truth, Power, Glory, Holiness,
            Righteousness, Love, Care, Compassion and Salvation
            with people and families throughout the world.
          </p>
        </div>
      </div>
    </section>
  );
}

export default MinistryIntroductionSection;
