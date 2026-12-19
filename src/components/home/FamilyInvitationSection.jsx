
import { HeartHandshake, Heart, Users, HandHeart } from "lucide-react";
import "../../styles/family-invitation.css";

function FamilyInvitationSection() {
  return (
    <section className="family-invitation-section">
      <div className="container">
        <div className="family-invitation-content">
          <div className="family-invitation-icon">
            <HeartHandshake size={34} />
          </div>

          <span className="family-invitation-label">
            A WORLDWIDE FAMILY OF PRAYER AND FELLOWSHIP
          </span>

          <h2>
            GOD’S FAMILY – A FAMILY OF
            <span> LOVE, CARE AND COMPASSION</span>
          </h2>

          <div className="family-invitation-divider"></div>

          <p>
            We warmly invite you to become part of this worldwide family
            of prayer and fellowship. Let us pray for one another,
            encourage one another, help one another and share God's love
            with those who need it most.
          </p>

          <div className="family-invitation-values">
            <div>
              <Heart size={23} />
              <span>Love</span>
            </div>

            <div>
              <HandHeart size={23} />
              <span>Care</span>
            </div>

            <div>
              <Users size={23} />
              <span>Fellowship</span>
            </div>

            <div>
              <HeartHandshake size={23} />
              <span>Compassion</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default FamilyInvitationSection;
