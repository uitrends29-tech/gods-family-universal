
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import "../../styles/components/MinistryFormsSection.css";
import contactImg from "../../assets/images/forms/contact-form.png";
import donationImg from "../../assets/images/forms/donation-form.png";
import membershipImg from "../../assets/images/forms/membership-form.png";
const forms = [
  {
    id: "contact",
    title: "Contact Us",
    description:
      "Have a question or need assistance? Connect with our ministry team.",
    image: contactImg,
    link: "/contact-us",
    button: "Get in Touch",
  },
  {
    id: "donation",
    title: "Support Our Ministry",
    description:
      "Your generous contribution helps us continue our mission of prayer, love and service.",
    image: donationImg,
    link: "/donations/donation-form",
    button: "Donate Now",
  },
  {
    id: "membership",
    title: "Become a Member",
    description:
      "Join GOD'S FAMILY INDIA and become part of our faith and service community.",
    image: membershipImg,
    link: "/donations/membership-form",
    button: "Join Us",
  },
];

function MinistryFormsSection() {
  return (
    <section className="ministry-forms-section">
      <div className="ministry-forms-container">
        <div className="ministry-forms-heading">
          <span>CONNECT WITH US</span>
          <h2>Take Your Next Step With GOD'S FAMILY</h2>
          <p>
            Connect with our ministry, support our mission, and become
            part of our growing family of faith.
          </p>
        </div>

        <div className="ministry-forms-grid">
          {forms.map((form) => (
            <article className="ministry-form-card" key={form.id}>
              <div className="ministry-form-image">
                <img src={form.image} alt={form.title} loading="lazy" />
              </div>

              <div className="ministry-form-content">
                <h3>{form.title}</h3>
                <p>{form.description}</p>

                <Link to={form.link} className="ministry-form-link">
                  {form.button}
                  <ArrowRight size={17} />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default MinistryFormsSection;
