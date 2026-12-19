
import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  BookOpen,
  HeartHandshake,
  Users,
  HandHeart,
} from "lucide-react";

import evangelismImage from "../../assets/images/ministry/evangelism.png";
import blessingsImage from "../../assets/images/ministry/blessings.jpg";
import prayerImage from "../../assets/images/ministry/prayer-tower.jpg";
import compassionImage from "../../assets/images/ministry/compassion.jpg";

import "../../styles/ministries.css";

const ministries = [
  {
    title: "Evangelism",
    description:
      "Sharing the Gospel and spreading God's love and message of salvation.",
    image: evangelismImage,
    icon: BookOpen,
    path: "/evangelism",
  },
  {
    title: "Blessings",
    description:
      "Praying for children, families and God's blessings in their lives.",
    image: blessingsImage,
    icon: Users,
    path: "/blessings",
  },
  {
    title: "Prayer Tower",
    description:
      "Providing prayer support, counseling and online prayer meetings.",
    image: prayerImage,
    icon: HeartHandshake,
    path: "/prayer-tower",
  },
  {
    title: "Compassion Ministries",
    description:
      "Sharing love, care and compassion with people in need.",
    image: compassionImage,
    icon: HandHeart,
    path: "/compassion-ministries",
  },
];

function MinistriesSection() {
  return (
    <section className="ministries-section section">
      <div className="container">
        <div className="ministries-heading">
          <span className="ministries-eyebrow">
            SERVING PEOPLE AND FAMILIES
          </span>

          <h2>
            Our <span>Ministries</span>
          </h2>

          <p>
            We love, we care, we share and we pray for the
            people and families of the world.
          </p>
        </div>

        <div className="ministries-grid">
          {ministries.map((ministry) => {
            const Icon = ministry.icon;

            return (
              <article className="ministry-card" key={ministry.title}>
                <Link
                  to={ministry.path}
                  className="ministry-image-link"
                  aria-label={`Explore ${ministry.title}`}
                >
                  <img
                    src={ministry.image}
                    alt={ministry.title}
                    className="ministry-image"
                    loading="lazy"
                  />
                  <span className="ministry-icon">
                    <Icon size={23} />
                  </span>
                </Link>

                <div className="ministry-card-content">
                  <h3>{ministry.title}</h3>

                  <p>{ministry.description}</p>

                  <Link to={ministry.path} className="ministry-card-link">
                    Explore Ministry
                    <ArrowUpRight size={17} />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default MinistriesSection;
