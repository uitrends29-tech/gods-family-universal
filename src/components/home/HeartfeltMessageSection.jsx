
import { HeartHandshake } from "lucide-react";
import "../../styles/heartfelt-message.css";

function HeartfeltMessageSection() {
  return (
    <section className="heartfelt-message-section">
      <div className="container">
        <div className="heartfelt-message-content">
          <div className="heartfelt-message-icon">
            <HeartHandshake size={32} />
          </div>

          <span className="heartfelt-message-eyebrow">
            OUR HEARTFELT MESSAGE
          </span>

          <h2>
            WE LOVE, WE CARE, WE SHARE AND WE PRAY
            <span>
              FOR THE PEOPLE AND FAMILIES OF THE WORLD.
            </span>
          </h2>

          <div className="heartfelt-message-divider">
            <span></span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeartfeltMessageSection;
