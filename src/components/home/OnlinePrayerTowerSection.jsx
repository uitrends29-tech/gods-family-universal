
import {
  Smartphone,
  MessageCircle,
  Video,
  Globe2,
} from "lucide-react";
import "../../styles/online-prayer-tower-home.css";

function OnlinePrayerTowerSection() {
  return (
    <section className="online-prayer-tower-section">
      <div className="container">
        <div className="online-prayer-tower-content">
          <div className="online-prayer-tower-heading">
            <span>GOD’S FAMILY</span>
            <h2>ONLINE PRAYER TOWER</h2>
            <div className="online-prayer-divider"></div>
            <h3>24/7 Prayer Support</h3>
          </div>

          <p className="online-prayer-description">
            We welcome your prayer requests through mobile calls,
            WhatsApp and online prayer meetings conducted through
            Google Meet and Zoom.
          </p>

          <p className="online-prayer-worldwide">
            Wherever you are in the world, you are welcome to share
            your prayer requests with us.
          </p>

          <div className="online-prayer-facilities">
            <div className="online-prayer-facility">
              <Smartphone size={28} />
              <span>Mobile Calls</span>
            </div>

            <div className="online-prayer-facility">
              <MessageCircle size={28} />
              <span>WhatsApp</span>
            </div>

            <div className="online-prayer-facility">
              <Video size={28} />
              <span>Google Meet</span>
            </div>

            <div className="online-prayer-facility">
              <Globe2 size={28} />
              <span>Zoom Meetings</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default OnlinePrayerTowerSection;
