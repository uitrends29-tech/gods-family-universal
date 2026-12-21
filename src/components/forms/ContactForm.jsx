import { useState } from "react";
import {
  HeartHandshake,
  Send,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
import "../../styles/forms/ContactForm.css"

const initialForm = {
  fullName: "",
  fatherName: "",
  spouseName: "",
  age: "",
  occupation: "",
  stateCountry: "",
  address: "",
  mobile: "",
  email: "",
  prayerRequest: "",
};

export default function ContactForm() {
  const [formData, setFormData] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));

    setErrorMessage("");
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = "Please enter your full name.";
    } else if (formData.fullName.trim().length < 2) {
      newErrors.fullName = "Name must contain at least 2 characters.";
    }

    if (!formData.fatherName.trim()) {
      newErrors.fatherName = "Please enter your father's name.";
    } else if (formData.fatherName.trim().length < 2) {
      newErrors.fatherName = "Please enter a valid father's name.";
    }

    if (
      formData.spouseName.trim() &&
      formData.spouseName.trim().length < 2
    ) {
      newErrors.spouseName = "Please enter a valid spouse name.";
    }

    if (!formData.age) {
      newErrors.age = "Please enter your age.";
    } else if (
      !Number.isInteger(Number(formData.age)) ||
      Number(formData.age) < 1 ||
      Number(formData.age) > 120
    ) {
      newErrors.age = "Enter a valid age between 1 and 120.";
    }

    if (!formData.occupation.trim()) {
      newErrors.occupation = "Please enter your occupation.";
    }

    if (!formData.stateCountry.trim()) {
      newErrors.stateCountry = "Please enter your state and country.";
    }

    if (!formData.address.trim()) {
      newErrors.address = "Please enter your permanent address.";
    } else if (formData.address.trim().length < 5) {
      newErrors.address = "Please enter a complete address.";
    }

    const mobileDigits = formData.mobile.replace(/\D/g, "");

    if (!formData.mobile.trim()) {
      newErrors.mobile = "Please enter your mobile number.";
    } else if (mobileDigits.length < 7 || mobileDigits.length > 15) {
      newErrors.mobile = "Enter a valid mobile number (7–15 digits).";
    }

    if (
      formData.email.trim() &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())
    ) {
      newErrors.email = "Please enter a valid email address.";
    }

    if (!formData.prayerRequest.trim()) {
      newErrors.prayerRequest = "Please enter your prayer request.";
    } else if (formData.prayerRequest.trim().length < 5) {
      newErrors.prayerRequest =
        "Prayer request must contain at least 5 characters.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    setIsSubmitting(true);
    setErrorMessage("");

    try {
      const response = await fetch("/api/send-email.php", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          formType: "prayer",
          ...formData,
        }),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(
          result.message ||
            "Unable to submit your form. Please try again."
        );
      }

      setSubmitted(true);
      setFormData(initialForm);
      setErrors({});
    } catch (error) {
      console.error("Contact form submission error:", error);

      setErrorMessage(
        error.message || "Something went wrong. Please try again later."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const renderError = (field) =>
    errors[field] ? (
      <span className="gfi-contact-error-text">
        <AlertCircle size={13} />
        {errors[field]}
      </span>
    ) : null;

  return (
    <section className="gfi-contact-form-card">
      <div className="gfi-contact-form-top">
        <div className="gfi-contact-form-icon">
          <HeartHandshake size={29} strokeWidth={1.7} />
        </div>

        <div className="gfi-contact-form-heading">
          <span className="gfi-contact-eyebrow">
            GOD’S FAMILY – THE UNIVERSAL FAMILY
          </span>
          <h2>We Would Love to Hear From You</h2>
          <p>
            Share your details and prayer request with us. Our ministry
            team will be glad to connect with you.
          </p>
        </div>
      </div>

      <div className="gfi-contact-form-divider" />

      {submitted ? (
        <div className="gfi-contact-success" role="status">
          <div className="gfi-contact-success-icon">
            <CheckCircle2 size={42} />
          </div>

          <span className="gfi-contact-eyebrow">FORM SUBMITTED</span>
          <h3>Thank You for Contacting Us!</h3>

          <p>
            Thank you very much for contacting GOD’S FAMILY MINISTRY.
            May Almighty GOD be with you always and bless you more.
            Amen. We will contact you shortly.
          </p>

          <button
            type="button"
            className="gfi-contact-another-btn"
            onClick={() => {
              setSubmitted(false);
              setErrorMessage("");
            }}
          >
            Submit Another Response
          </button>
        </div>
      ) : (
        <form
          className="gfi-contact-form"
          onSubmit={handleSubmit}
          noValidate
        >
          <div className="gfi-contact-form-section-heading">
            <span className="gfi-contact-section-number">01</span>
            <div>
              <h3>Personal Information</h3>
              <p>Please provide your basic details below.</p>
            </div>
          </div>

          <div className="gfi-contact-fields-grid">
            <div className="gfi-contact-field">
              <label htmlFor="contact-fullName">
                Full Name <span>*</span>
              </label>
              <input
                id="contact-fullName"
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                placeholder="Enter your full name"
                className={errors.fullName ? "has-error" : ""}
                autoComplete="name"
              />
              {renderError("fullName")}
            </div>

            <div className="gfi-contact-field">
              <label htmlFor="contact-fatherName">
                Father Name <span>*</span>
              </label>
              <input
                id="contact-fatherName"
                name="fatherName"
                value={formData.fatherName}
                onChange={handleChange}
                placeholder="Enter your father's name"
                className={errors.fatherName ? "has-error" : ""}
              />
              {renderError("fatherName")}
            </div>

            <div className="gfi-contact-field">
              <label htmlFor="contact-spouseName">Spouse Name</label>
              <input
                id="contact-spouseName"
                name="spouseName"
                value={formData.spouseName}
                onChange={handleChange}
                placeholder="Enter spouse name (if applicable)"
                className={errors.spouseName ? "has-error" : ""}
              />
              {renderError("spouseName")}
            </div>

            <div className="gfi-contact-field">
              <label htmlFor="contact-age">
                Age <span>*</span>
              </label>
              <input
                id="contact-age"
                type="number"
                name="age"
                value={formData.age}
                onChange={handleChange}
                placeholder="Enter your age"
                min="1"
                max="120"
                className={errors.age ? "has-error" : ""}
              />
              {renderError("age")}
            </div>

            <div className="gfi-contact-field">
              <label htmlFor="contact-occupation">
                Occupation <span>*</span>
              </label>
              <input
                id="contact-occupation"
                name="occupation"
                value={formData.occupation}
                onChange={handleChange}
                placeholder="Enter your occupation"
                className={errors.occupation ? "has-error" : ""}
              />
              {renderError("occupation")}
            </div>

            <div className="gfi-contact-field">
              <label htmlFor="contact-stateCountry">
                State & Country Name <span>*</span>
              </label>
              <input
                id="contact-stateCountry"
                name="stateCountry"
                value={formData.stateCountry}
                onChange={handleChange}
                placeholder="Enter your state and country"
                className={errors.stateCountry ? "has-error" : ""}
              />
              {renderError("stateCountry")}
            </div>

            <div className="gfi-contact-field gfi-contact-field-full">
              <label htmlFor="contact-address">
                Permanent Address <span>*</span>
              </label>
              <textarea
                id="contact-address"
                name="address"
                value={formData.address}
                onChange={handleChange}
                placeholder="Enter your complete permanent address"
                rows="3"
                className={errors.address ? "has-error" : ""}
              />
              {renderError("address")}
            </div>

            <div className="gfi-contact-field">
              <label htmlFor="contact-mobile">
                Mobile Number <span>*</span>
              </label>
              <input
                id="contact-mobile"
                type="tel"
                name="mobile"
                value={formData.mobile}
                onChange={handleChange}
                placeholder="Enter your mobile number"
                autoComplete="tel"
                className={errors.mobile ? "has-error" : ""}
              />
              {renderError("mobile")}
            </div>

            <div className="gfi-contact-field">
              <label htmlFor="contact-email">Email ID</label>
              <input
                id="contact-email"
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter your email address"
                autoComplete="email"
                className={errors.email ? "has-error" : ""}
              />
              {renderError("email")}
            </div>
          </div>

          <div className="gfi-contact-form-section-heading gfi-contact-prayer-heading">
            <span className="gfi-contact-section-number">02</span>
            <div>
              <h3>Your Prayer Request</h3>
              <p>
                Let us know how we can stand with you in prayer.
              </p>
            </div>
          </div>

          <div className="gfi-contact-field">
            <label htmlFor="contact-prayerRequest">
              Prayer Request <span>*</span>
            </label>
            <textarea
              id="contact-prayerRequest"
              name="prayerRequest"
              value={formData.prayerRequest}
              onChange={handleChange}
              placeholder="Write your prayer request here..."
              rows="5"
              className={errors.prayerRequest ? "has-error" : ""}
            />
            {renderError("prayerRequest")}
          </div>

          {errorMessage && (
            <div className="gfi-contact-submit-error" role="alert">
              <AlertCircle size={18} />
              {errorMessage}
            </div>
          )}

          <div className="gfi-contact-form-footer">
            <p>
              <span>*</span> Required fields
            </p>

            <button
              className="gfi-contact-submit-btn"
              type="submit"
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                "Submitting..."
              ) : (
                <>
                  Submit Contact Form
                  <Send size={17} />
                </>
              )}
            </button>
          </div>
        </form>
      )}
    </section>
  );
}