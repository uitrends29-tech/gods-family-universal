
import { HeartHandshake, HandHeart, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import "../../styles/donation-invitation.css";

function DonationInvitationSection() {
  return (
    <section className="donation-invitation-section">
      <div className="container">
        <div className="donation-invitation-wrapper">
          <div className="donation-invitation-icon">
            <HandHeart size={38} />
          </div>

          <span className="donation-invitation-label">
            YOUR LOVE AND SUPPORT CAN MAKE A DIFFERENCE
          </span>

          <h2>A LOVING INVITATION TO SUPPORT</h2>
          <h3>GOD’S FAMILY MINISTRY</h3>

          <div className="donation-invitation-divider"></div>

          <div className="donation-invitation-text">
            <p>Dear Beloved Friends,</p>

            <p>
              There are millions of people and families throughout the
              world who are waiting for someone to care, pray, encourage
              and stand beside them during their difficult times.
            </p>

            <p>
              Your prayers, kindness, love and financial support can help
              us continue our ministry activities and extend our services
              to more needy and suffering people.
            </p>

            <p>
              We lovingly invite you to become a Prayer Partner, Ministry
              Supporter or Cheerful Donor of GOD’S FAMILY MINISTRY.
            </p>

            <p>
              Your voluntary contributions will help us continue prayer
              ministry, evangelism, counselling, outreach programmes and
              charitable activities for the poor, needy, helpless and
              disadvantaged.
            </p>

            <p>
              Together, let us become instruments of God's love and
              compassion. Your support can help us reach more people with
              prayer, hope and the Gospel of Jesus Christ.
            </p>

            <p className="donation-invitation-blessing">
              May God bless you and your family abundantly.
            </p>
          </div>

          <Link to="/donations" className="donation-invitation-button">
            Support Our Ministry
            <ArrowRight size={19} />
          </Link>

          <div className="donation-invitation-footer">
            <HeartHandshake size={20} />
            <span>
              Your prayers, love and support are deeply valued.
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default DonationInvitationSection;
