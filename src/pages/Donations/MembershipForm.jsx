
import React, { useState } from "react";
import {
  CheckCircle2,
  FileText,
  Globe2,
  Send,
  ShieldCheck,
  UserRound,
} from "lucide-react";
import "../../styles/pages/donations/membership-form.css";
const translations = {
  en: {
    badge: "Membership Application",
    title: "Become a Member of GOD'S FAMILY",
    subtitle: "Join Hands with Us in Prayer, Love, Faith and Service",
    verse: '"For we are members of his body, of his flesh, and of his bones."',
    reference: "Ephesians 5:30 (KJV)",
    intro:
      "We warmly invite individuals, families, prayer partners and volunteers to become part of GOD'S FAMILY – The Universal Family. Together, we can share God's love, pray for families and serve people with compassion.",
    language: "Select Form Language",
    english: "English",
    hindi: "हिन्दी",
    residency: "Applicant Category",
    indian: "Indian Applicant",
    international: "International Applicant",
    personal: "Personal Information",
    fullName: "Full Name",
    fatherName: "Father's Name",
    spouseName: "Spouse's Name",
    age: "Age",
    occupation: "Occupation",
    country: "State / Country",
    address: "Full Address",
    mobile: "WhatsApp / Mobile Number",
    email: "Email Address",
    membership: "Membership Category",
    membershipOptions: [
      "Individual Membership",
      "Family Membership",
      "Prayer Partner Membership",
      "Volunteer Membership",
      "Life Membership",
    ],
    prayer: "Prayer Request / Message (Optional)",
    prayerPlaceholder: "Write your prayer request or message here...",
    declarationTitle: "Declaration and Agreement",
    declaration:
      "I declare that the information provided above is true and correct. I am willing to associate with GOD'S FAMILY – The Universal Family and participate in its prayer, fellowship and service activities. I agree to respect the ministry's guidelines and uphold Christian values and conduct. I understand that membership is subject to ministry approval. Any donation or contribution is voluntary and is not a compulsory condition of membership unless separately communicated and accepted.",
    declarationCheck:
      "I have read and agree to the above declaration.",
    privacy:
      "I consent to the use of my submitted information for membership administration and ministry communication, in accordance with the applicable privacy policy.",
    submit: "Submit Membership Application",
    submitting: "Submitting...",
    success:
      "Your membership application has been submitted successfully. Thank you for connecting with GOD'S FAMILY!",
    error:
      "Unable to submit your application. Please try again or contact the ministry.",
    required: "Please complete all required fields and accept both declarations.",
    formError: "Please check your information and try again.",
  },
  hi: {
    badge: "सदस्यता आवेदन पत्र",
    title: "परमेश्वर के परिवार के सदस्य बनें",
    subtitle: "प्रार्थना, प्रेम, विश्वास और सेवा में हमारे साथ जुड़ें",
    verse:
      '"क्योंकि हम उसकी देह के अंग हैं, और उसके मांस और हड्डियों में से हैं।"',
    reference: "इफिसियों 5:30",
    intro:
      "हम व्यक्तियों, परिवारों, प्रार्थना सहयोगियों और स्वयंसेवकों को परमेश्वर के परिवार – द यूनिवर्सल फैमिली का हिस्सा बनने के लिए प्रेमपूर्वक आमंत्रित करते हैं। आइए, हम मिलकर परमेश्वर का प्रेम बाँटें, परिवारों के लिए प्रार्थना करें और करुणा के साथ लोगों की सेवा करें।",
    language: "आवेदन पत्र की भाषा चुनें",
    english: "English",
    hindi: "हिन्दी",
    residency: "आवेदक का प्रकार",
    indian: "भारतीय आवेदक",
    international: "अंतरराष्ट्रीय आवेदक",
    personal: "व्यक्तिगत जानकारी",
    fullName: "पूरा नाम",
    fatherName: "पिता का नाम",
    spouseName: "पति / पत्नी का नाम",
    age: "आयु",
    occupation: "व्यवसाय",
    country: "राज्य / देश",
    address: "पूरा पता",
    mobile: "व्हाट्सऐप / मोबाइल नंबर",
    email: "ईमेल पता",
    membership: "सदस्यता की श्रेणी",
    membershipOptions: [
      "व्यक्तिगत सदस्यता",
      "पारिवारिक सदस्यता",
      "प्रार्थना सहयोगी सदस्यता",
      "स्वयंसेवक सदस्यता",
      "आजीवन सदस्यता",
    ],
    prayer: "प्रार्थना निवेदन / संदेश (वैकल्पिक)",
    prayerPlaceholder: "अपना प्रार्थना निवेदन या संदेश यहाँ लिखें...",
    declarationTitle: "घोषणा और सहमति",
    declaration:
      "मैं घोषणा करता/करती हूँ कि ऊपर दी गई जानकारी मेरी जानकारी के अनुसार सत्य और सही है। मैं परमेश्वर के परिवार – द यूनिवर्सल फैमिली से जुड़ने तथा इसकी प्रार्थना, संगति और सेवा गतिविधियों में भाग लेने के लिए इच्छुक हूँ। मैं सेवकाई के दिशा-निर्देशों का सम्मान करने और मसीही मूल्यों एवं आचरण को बनाए रखने के लिए सहमत हूँ। मैं समझता/समझती हूँ कि सदस्यता सेवकाई की स्वीकृति के अधीन है। कोई भी दान या आर्थिक योगदान स्वैच्छिक है और सदस्यता की अनिवार्य शर्त नहीं है, जब तक कि इसे अलग से बताया और स्वीकार नहीं किया गया हो।",
    declarationCheck:
      "मैंने उपरोक्त घोषणा पढ़ ली है और इससे सहमत हूँ।",
    privacy:
      "मैं लागू गोपनीयता नीति के अनुसार सदस्यता प्रशासन और सेवकाई से संबंधित संचार के लिए अपनी दी गई जानकारी के उपयोग की सहमति देता/देती हूँ।",
    submit: "सदस्यता आवेदन जमा करें",
    submitting: "जमा किया जा रहा है...",
    success:
      "आपका सदस्यता आवेदन सफलतापूर्वक जमा हो गया है। परमेश्वर के परिवार से जुड़ने के लिए धन्यवाद!",
    error:
      "आपका आवेदन जमा नहीं हो सका। कृपया पुनः प्रयास करें या सेवकाई से संपर्क करें।",
    required: "कृपया सभी आवश्यक जानकारी भरें और दोनों घोषणाओं को स्वीकार करें।",
    formError: "कृपया अपनी जानकारी जाँचें और पुनः प्रयास करें।",
  },
};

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
  membershipType: "Individual Membership",
  prayerRequest: "",
};

export default function MembershipApplicationForm() {
  const [language, setLanguage] = useState("en");
  const [residency, setResidency] = useState("indian");
  const [formData, setFormData] = useState(initialForm);
  const [declarationAccepted, setDeclarationAccepted] = useState(false);
  const [privacyAccepted, setPrivacyAccepted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");

  const t = translations[language];

  const updateField = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setMessage("");

    if (!declarationAccepted || !privacyAccepted) {
      setMessage(t.required);
      setMessageType("error");
      return;
    }

    if (
      !formData.fullName.trim() ||
      !formData.fatherName.trim() ||
      !formData.age ||
      !formData.occupation.trim() ||
      !formData.stateCountry.trim() ||
      !formData.address.trim() ||
      !formData.mobile.trim() ||
      !formData.membershipType
    ) {
      setMessage(t.formError);
      setMessageType("error");
      return;
    }

    if (residency === "international" && !formData.email.trim()) {
      setMessage(t.formError);
      setMessageType("error");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch("/api/send-email.php", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          formType: "membership",
          residency,
          language,
          ...formData,
          declarationAccepted,
          privacyAccepted,
        }),
      });

      const result = await response.json();

      if (!response.ok || result.success === false) {
        throw new Error(result.message || "Submission failed");
      }

      setMessage(t.success);
      setMessageType("success");
      setFormData(initialForm);
      setDeclarationAccepted(false);
      setPrivacyAccepted(false);
    } catch (error) {
      console.error("Membership form error:", error);
      setMessage(t.error);
      setMessageType("error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="membership-form-section">
      <div className="membership-form-container">
        <div className="membership-form-heading">
          <span className="membership-form-badge">
            <UserRound size={16} />
            {t.badge}
          </span>

          <h2>{t.title}</h2>
          <h3>{t.subtitle}</h3>

          <p className="membership-form-verse">{t.verse}</p>
          <span className="membership-form-reference">{t.reference}</span>
          <p className="membership-form-intro">{t.intro}</p>
        </div>

        <div className="membership-form-language">
          <label>{t.language}</label>
          <div className="membership-language-buttons">
            <button
              type="button"
              className={language === "en" ? "active" : ""}
              onClick={() => setLanguage("en")}
            >
              English
            </button>

            <button
              type="button"
              className={language === "hi" ? "active" : ""}
              onClick={() => setLanguage("hi")}
            >
              हिन्दी
            </button>
          </div>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="membership-residency">
            <label>
              <Globe2 size={18} />
              {t.residency}
            </label>

            <div className="membership-residency-options">
              <button
                type="button"
                className={residency === "indian" ? "active" : ""}
                onClick={() => setResidency("indian")}
              >
                {t.indian}
              </button>

              <button
                type="button"
                className={residency === "international" ? "active" : ""}
                onClick={() => setResidency("international")}
              >
                {t.international}
              </button>
            </div>
          </div>

          <h3 className="membership-form-section-title">
            <UserRound size={19} />
            {t.personal}
          </h3>

          <div className="membership-form-grid">
            <div className="membership-form-field">
              <label>{t.fullName} *</label>
              <input
                name="fullName"
                value={formData.fullName}
                onChange={updateField}
                placeholder={t.fullName}
                required
              />
            </div>

            <div className="membership-form-field">
              <label>{t.fatherName} *</label>
              <input
                name="fatherName"
                value={formData.fatherName}
                onChange={updateField}
                placeholder={t.fatherName}
                required
              />
            </div>

            <div className="membership-form-field">
              <label>{t.spouseName}</label>
              <input
                name="spouseName"
                value={formData.spouseName}
                onChange={updateField}
                placeholder={t.spouseName}
              />
            </div>

            <div className="membership-form-field">
              <label>{t.age} *</label>
              <input
                type="number"
                name="age"
                min="1"
                max="120"
                value={formData.age}
                onChange={updateField}
                placeholder={t.age}
                required
              />
            </div>

            <div className="membership-form-field">
              <label>{t.occupation} *</label>
              <input
                name="occupation"
                value={formData.occupation}
                onChange={updateField}
                placeholder={t.occupation}
                required
              />
            </div>

            <div className="membership-form-field">
              <label>{t.country} *</label>
              <input
                name="stateCountry"
                value={formData.stateCountry}
                onChange={updateField}
                placeholder={t.country}
                required
              />
            </div>

            <div className="membership-form-field membership-full-width">
              <label>{t.address} *</label>
              <textarea
                name="address"
                value={formData.address}
                onChange={updateField}
                placeholder={t.address}
                rows="3"
                required
              />
            </div>

            <div className="membership-form-field">
              <label>{t.mobile} *</label>
              <input
                type="tel"
                name="mobile"
                value={formData.mobile}
                onChange={updateField}
                placeholder="+91"
                required
              />
            </div>

            <div className="membership-form-field">
              <label>
                {t.email} {residency === "international" ? "*" : ""}
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={updateField}
                placeholder="example@email.com"
                required={residency === "international"}
              />
            </div>
          </div>

          <div className="membership-form-field membership-membership-type">
            <label>{t.membership} *</label>
            <select
              name="membershipType"
              value={formData.membershipType}
              onChange={updateField}
              required
            >
              {t.membershipOptions.map((option, index) => (
                <option
                  key={option}
                  value={[
                    "Individual Membership",
                    "Family Membership",
                    "Prayer Partner Membership",
                    "Volunteer Membership",
                    "Life Membership",
                  ][index]}
                >
                  {option}
                </option>
              ))}
            </select>
          </div>

          <div className="membership-form-field membership-prayer-field">
            <label>{t.prayer}</label>
            <textarea
              name="prayerRequest"
              value={formData.prayerRequest}
              onChange={updateField}
              placeholder={t.prayerPlaceholder}
              rows="4"
            />
          </div>

          <div className="membership-declaration">
            <h3>
              <FileText size={19} />
              {t.declarationTitle}
            </h3>

            <p>{t.declaration}</p>

            <label className="membership-check-label">
              <input
                type="checkbox"
                checked={declarationAccepted}
                onChange={(event) =>
                  setDeclarationAccepted(event.target.checked)
                }
              />
              <span>{t.declarationCheck}</span>
            </label>

            <label className="membership-check-label">
              <input
                type="checkbox"
                checked={privacyAccepted}
                onChange={(event) =>
                  setPrivacyAccepted(event.target.checked)
                }
              />
              <span>{t.privacy}</span>
            </label>
          </div>

          {message && (
            <div
              className={`membership-form-message ${messageType}`}
              role="status"
            >
              {messageType === "success" && <CheckCircle2 size={20} />}
              {message}
            </div>
          )}

          <button
            type="submit"
            className="membership-form-submit"
            disabled={loading}
          >
            {loading ? t.submitting : t.submit}
            {!loading && <Send size={18} />}
          </button>

          <p className="membership-form-secure-note">
            <ShieldCheck size={17} />
            {t.privacy}
          </p>
        </form>
      </div>
    </section>
  );
}
