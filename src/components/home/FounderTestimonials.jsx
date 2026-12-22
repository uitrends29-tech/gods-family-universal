
import { Link } from "react-router-dom";
import { ArrowRight, Heart, Quote } from "lucide-react";
import founderImg from "../../assets/images/founder/pastor-pr-pani.png";
import founderWifeImg from "../../assets/images/christadasi.jpg";
import "../../styles/components/FounderTestimonials.css";
import newLifeImg from "../../assets/images/founder/their-new-life.png";

const founders = [
  {
    id: "founder",
    name: "Pastor P. R. Pani",
    designation: "Founder Cum President",
    image:  founderImg,
    description:
      "Discover the journey of faith, dedication and God's calling behind the GOD'S FAMILY INDIA ministry.",
    link: "founder/testimony",
  },
  {
    id: "founder-wife",
    name: "Evangelist Christidasi Pani",
    designation: "Founder’s Wife",
    image: founderWifeImg,
    description:
      "Read a heartfelt testimony of faith, prayer, commitment and God's wonderful grace.",
    link: "/founder/wife-testimony",
  },
  {
  id: "new-life",
  name: "Pastor P. R. Pani New Life",
  designation: "A New Life Together",
  image: newLifeImg,
  description:
    "Discover their journey of togetherness, faith, love and God's blessings as they begin a new chapter of life.",
  link: "/founder/new-life",
},
];

function FounderTestimonials() {
  return (
    <section className="founder-testimonials-section">
      <div className="founder-testimonials-container">

        <div className="founder-testimonials-heading">
          <span className="founder-testimonials-eyebrow">
            OUR FOUNDERS
          </span>

          <h2>Lives of Faith & Testimony</h2>

          <div className="founder-heading-divider">
            <span />
            <Heart size={17} />
            <span />
          </div>

          <p>
            Get to know the lives, faith and testimonies of
            those whom God has called to serve His people.
          </p>
        </div>

        <div className="founder-testimonials-grid">
          {founders.map((founder) => (
            <article
              className="founder-testimonial-card"
              key={founder.id}
            >
              <div className="founder-testimonial-image">
                <img
                  src={founder.image}
                  alt={founder.name}
                  loading="lazy"
                />

                <div className="founder-image-quote">
                  <Quote size={24} />
                </div>
              </div>

              <div className="founder-testimonial-content">
                <span className="founder-testimonial-designation">
                  {founder.designation}
                </span>

                <h3>{founder.name}</h3>

                <p>{founder.description}</p>

                <Link
                  to={founder.link}
                  className="founder-testimonial-link"
                >
                  Read Testimony
                  <ArrowRight size={18} />
                </Link>
              </div>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
}

export default FounderTestimonials;
