import { useState } from "react";
import {
  HeartHandshake,
  Send,
  CheckCircle2,
  AlertCircle,
  ShieldCheck,
  HandHeart,
  Phone,
  Globe2,
  UserRound,
  MapPin,
  Landmark,
} from "lucide-react";

import SEO from "../components/common/SEO";
import "../styles/pages/PrayerRequest.css";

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

const translations = {
  en: {
    badge: "WE ARE HERE TO PRAY WITH YOU",
    title: "Share Your Prayer Request",
    subtitle:
      "Whatever you are going through, you are not alone. Share your prayer needs with us. Our ministry team will stand with you in prayer.",
    introTitle: "We Believe in the Power of Prayer",
    introText:
      "Prayer is a powerful expression of faith. Whatever your situation may be, we would be honoured to pray with you and stand together in faith.",
    bibleQuote:
      "Again I say to you, that if two of you agree on earth concerning anything that they ask, it will be done for them by My Father in heaven.",
    bibleReference: "Matthew 18:19",
    formTitle: "Prayer Request Form",
    formSubtitle: "Please provide your details and prayer needs.",
    formIntro:
      "Send your prayer request to ONLINE PRAYER TOWER INDIA - GOD'S FAMILY INDIA. Kindly complete this form so our ministry team can pray with you.",
    languageLabel: "Choose your language",
    personalInfo: "Personal Information",
    personalInfoText: "Please provide your basic details below.",
    fullName: "Full Name",
    fullNamePlaceholder: "Enter your full name",
    fatherName: "Father's Name",
    fatherNamePlaceholder: "Enter your father's name",
    spouseName: "Spouse Name",
    spouseNamePlaceholder: "Enter spouse name (if applicable)",
    age: "Age",
    agePlaceholder: "Enter your age",
    occupation: "Occupation",
    occupationPlaceholder: "Enter your occupation",
    stateCountry: "State & Country Name",
    stateCountryPlaceholder: "Enter your state and country",
    address: "Permanent Address",
    addressPlaceholder: "Enter your complete permanent address",
    mobile: "Mobile Number",
    mobilePlaceholder: "Enter your mobile number",
    email: "Email Address",
    emailPlaceholder: "Enter your email address (optional)",
    prayerTitle: "Your Prayer Request",
    prayerSubtitle: "Let us know how we can stand with you in prayer.",
    prayerRequest: "Prayer Request",
    prayerRequestPlaceholder: "Write your prayer request here...",
    required: "This field is required.",
    invalidName: "Please enter at least 2 characters.",
    invalidAddress: "Please enter a complete address.",
    invalidEmail: "Please enter a valid email address.",
    invalidMobile: "Enter a valid mobile number (7–15 digits).",
    invalidAge: "Enter a valid age between 1 and 120.",
    invalidPrayer: "Prayer request must contain at least 5 characters.",
    requiredNote: "* Required fields",
    privacy:
      "Your information will be kept private and used only for ministry purposes.",
    submit: "Submit Prayer Request",
    submitting: "Submitting...",
    successTitle: "Your Prayer Request Has Been Received!",
    successText:
      "Thank you very much for your prayer request. We will uphold you in our daily prayers. May Almighty God always be with you and bless you more. Amen.",
    another: "Submit Another Prayer Request",
    errorTitle: "Unable to Submit Your Request",
    errorDefault: "Something went wrong. Please try again later.",
    supportEyebrow: "PARTNER WITH OUR MINISTRY",
    supportTitle: "Support GOD'S FAMILY MINISTRY",
    supportText:
      "We humbly request your generous prayers and financial support for GOD'S FAMILY MINISTRY. Your cheerful donations help us spread the Gospel of Jesus Christ, win souls, support poor and needy families, care for orphans, widows, blind, disabled and destitute people, and extend God's love and compassion to the suffering. Every contribution, however small, makes a meaningful difference. Become a blessing to someone in need. May God abundantly bless you and your family.",
    supportThankYou: "Thank you for your love, prayers and generous support!",
    bankTitle: "Bank Direct Transaction Details",
    westernTitle: "Western Union / MoneyGram Details",
    accountHolder: "Account Holder",
    accountNumber: "Account Number",
    ifsc: "IFSC Code",
    swift: "SWIFT Code",
    branchCode: "Branch Code",
    micr: "MICR",
    cif: "CIF Number",
    branch: "Branch",
    mobileLabel: "Mobile",
    addressLabel: "Address",
    urgentTitle: "Need Urgent Prayer?",
    urgentText:
      "If your prayer request is very urgent, then you can call us over the phone.",
    callUs: "Call Us",
  },

  hi: {
    badge: "हम आपके साथ प्रार्थना करने के लिए यहाँ हैं",
    title: "अपना प्रार्थना अनुरोध साझा करें",
    subtitle:
      "आप जिस भी परिस्थिति से गुजर रहे हैं, आप अकेले नहीं हैं। अपनी प्रार्थना की आवश्यकता हमारे साथ साझा करें। हमारी सेवकाई टीम आपके लिए प्रार्थना करेगी।",
    introTitle: "हम प्रार्थना की शक्ति में विश्वास करते हैं",
    introText:
      "प्रार्थना विश्वास की एक शक्तिशाली अभिव्यक्ति है। हम आपके साथ प्रार्थना करने और विश्वास में आपके साथ खड़े होने के लिए सम्मानित महसूस करेंगे।",
    bibleQuote:
      "फिर मैं तुम से कहता हूं, यदि तुम में से दो जन पृथ्वी पर किसी बात के लिये जिसे वे मांगें, एक मन हों, तो वह मेरे पिता की ओर से जो स्वर्ग में है, उनके लिये हो जाएगी।",
    bibleReference: "मत्ती 18:19",
    formTitle: "प्रार्थना अनुरोध फॉर्म",
    formSubtitle: "कृपया अपनी जानकारी और प्रार्थना की आवश्यकता भरें।",
    formIntro:
      "ONLINE PRAYER TOWER INDIA - GOD'S FAMILY INDIA को अपना प्रार्थना अनुरोध भेजें। कृपया इस फॉर्म को भरें ताकि हमारी सेवकाई टीम आपके लिए प्रार्थना कर सके।",
    languageLabel: "अपनी भाषा चुनें",
    personalInfo: "व्यक्तिगत जानकारी",
    personalInfoText: "कृपया नीचे अपनी बुनियादी जानकारी दें।",
    fullName: "पूरा नाम",
    fullNamePlaceholder: "अपना पूरा नाम लिखें",
    fatherName: "पिता का नाम",
    fatherNamePlaceholder: "अपने पिता का नाम लिखें",
    spouseName: "पति / पत्नी का नाम",
    spouseNamePlaceholder: "यदि लागू हो तो नाम लिखें",
    age: "आयु",
    agePlaceholder: "अपनी आयु दर्ज करें",
    occupation: "व्यवसाय",
    occupationPlaceholder: "अपना व्यवसाय लिखें",
    stateCountry: "राज्य और देश",
    stateCountryPlaceholder: "अपने राज्य और देश का नाम लिखें",
    address: "स्थायी पता",
    addressPlaceholder: "अपना पूरा स्थायी पता लिखें",
    mobile: "मोबाइल नंबर",
    mobilePlaceholder: "अपना मोबाइल नंबर लिखें",
    email: "ईमेल पता",
    emailPlaceholder: "अपना ईमेल पता लिखें (वैकल्पिक)",
    prayerTitle: "आपका प्रार्थना अनुरोध",
    prayerSubtitle: "बताएं कि हम आपके लिए कैसे प्रार्थना कर सकते हैं।",
    prayerRequest: "प्रार्थना अनुरोध",
    prayerRequestPlaceholder: "अपना प्रार्थना अनुरोध यहाँ लिखें...",
    required: "यह जानकारी आवश्यक है।",
    invalidName: "कृपया कम से कम 2 अक्षर दर्ज करें।",
    invalidAddress: "कृपया पूरा पता दर्ज करें।",
    invalidEmail: "कृपया सही ईमेल पता दर्ज करें।",
    invalidMobile: "कृपया सही मोबाइल नंबर दर्ज करें (7–15 अंक)।",
    invalidAge: "कृपया 1 से 120 के बीच सही आयु दर्ज करें।",
    invalidPrayer: "प्रार्थना अनुरोध में कम से कम 5 अक्षर होने चाहिए।",
    requiredNote: "* आवश्यक जानकारी",
    privacy:
      "आपकी जानकारी गोपनीय रखी जाएगी और केवल सेवकाई के कार्यों के लिए उपयोग होगी।",
    submit: "प्रार्थना अनुरोध भेजें",
    submitting: "भेजा जा रहा है...",
    successTitle: "आपका प्रार्थना अनुरोध प्राप्त हो गया है!",
    successText:
      "आपके प्रार्थना अनुरोध के लिए बहुत-बहुत धन्यवाद। हम प्रतिदिन आपके लिए प्रार्थना करेंगे। सर्वशक्तिमान परमेश्वर हमेशा आपके साथ रहें और आपको आशीष दें। आमीन।",
    another: "एक और प्रार्थना अनुरोध भेजें",
    errorTitle: "आपका अनुरोध भेजा नहीं जा सका",
    errorDefault: "कुछ गलत हुआ। कृपया बाद में पुनः प्रयास करें।",
    supportEyebrow: "हमारी सेवकाई में सहभागी बनें",
    supportTitle: "GOD'S FAMILY MINISTRY का सहयोग करें",
    supportText:
      "हम GOD'S FAMILY MINISTRY के लिए आपके प्रार्थनापूर्ण और आर्थिक सहयोग का विनम्र अनुरोध करते हैं। आपका सहयोग हमें यीशु मसीह का सुसमाचार फैलाने, जरूरतमंद परिवारों, अनाथों, विधवाओं और असहाय लोगों की सहायता करने में मदद करता है। आपका हर छोटा-बड़ा योगदान महत्वपूर्ण है। परमेश्वर आपको और आपके परिवार को बहुतायत से आशीष दें।",
    supportThankYou: "आपके प्रेम, प्रार्थना और सहयोग के लिए धन्यवाद!",
    bankTitle: "सीधे बैंक लेनदेन के लिए बैंक विवरण",
    westernTitle: "वेस्टर्न यूनियन / मनीग्राम विवरण",
    accountHolder: "खाताधारक",
    accountNumber: "खाता संख्या",
    ifsc: "IFSC कोड",
    swift: "SWIFT कोड",
    branchCode: "ब्रांच कोड",
    micr: "MICR",
    cif: "CIF नंबर",
    branch: "शाखा",
    mobileLabel: "मोबाइल",
    addressLabel: "पता",
    urgentTitle: "क्या आपको तुरंत प्रार्थना की आवश्यकता है?",
    urgentText:
      "यदि आपका प्रार्थना अनुरोध बहुत जरूरी है, तो आप हमें फोन कर सकते हैं।",
    callUs: "हमें कॉल करें",
  },
};

const bankAccounts = [
  {
    id: "pranaya-bank",
    name: "Pranaya Ranjan Pani",
    account: "33321029851",
    ifsc: "SBIN0013074",
    swift: "SBININBB473",
    branchCode: "13074",
    micr: "632002100",
    cif: "86955694425",
    branch: "Katpadi Branch, Vellore, Tamilnadu State, India",
    mobile: "+918754054789",
  },
  {
    id: "christadasi-bank",
    name: "CHRISTADASI PANI",
    account: "20270942294",
    ifsc: "SBIN0013074",
    swift: "SBININBB473",
    branchCode: "13074",
    micr: "632002100",
    cif: "86955694425",
    branch: "Katpadi Branch, Vellore, Tamilnadu State, India",
    mobile: "+919677486631",
  },
];

const moneyTransfer = [
  {
    id: "pranaya-transfer",
    name: "Pranaya Ranjan Pani",
    address: [
      "No. 18, 3rd Main Road Bharathinagar",
      "3rd Cross, Dharapadavedu, Katpadi,",
      "Vellore-632007, Tamilnadu State, India.",
    ],
    mobile: "+918754054789",
  },
  {
    id: "christadasi-transfer",
    name: "CHRISTADASI PANI",
    relation: "W/O - Pranaya Ranjan Pani",
    address: [
      "No. 18, 3rd Main Road Bharathinagar",
      "3rd Cross, Dharapadavedu, Katpadi,",
      "Vellore-632007, Tamilnadu State, India.",
    ],
    mobile: "+919677486631",
  },
];

export default function PrayerRequest() {
  const [language, setLanguage] = useState("en");
  const [formData, setFormData] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const t = translations[language];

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
      newErrors.fullName = t.required;
    } else if (formData.fullName.trim().length < 2) {
      newErrors.fullName = t.invalidName;
    }

    if (!formData.fatherName.trim()) {
      newErrors.fatherName = t.required;
    } else if (formData.fatherName.trim().length < 2) {
      newErrors.fatherName = t.invalidName;
    }

    if (formData.spouseName.trim() && formData.spouseName.trim().length < 2) {
      newErrors.spouseName = t.invalidName;
    }

    if (!formData.age.trim()) {
      newErrors.age = t.required;
    } else if (
      !Number.isInteger(Number(formData.age)) ||
      Number(formData.age) < 1 ||
      Number(formData.age) > 120
    ) {
      newErrors.age = t.invalidAge;
    }

    if (!formData.occupation.trim()) {
      newErrors.occupation = t.required;
    }

    if (!formData.stateCountry.trim()) {
      newErrors.stateCountry = t.required;
    }

    if (!formData.address.trim()) {
      newErrors.address = t.required;
    } else if (formData.address.trim().length < 5) {
      newErrors.address = t.invalidAddress;
    }

    const mobileDigits = formData.mobile.replace(/\D/g, "");

    if (!formData.mobile.trim()) {
      newErrors.mobile = t.required;
    } else if (mobileDigits.length < 7 || mobileDigits.length > 15) {
      newErrors.mobile = t.invalidMobile;
    }

    if (
      formData.email.trim() &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())
    ) {
      newErrors.email = t.invalidEmail;
    }

    if (!formData.prayerRequest.trim()) {
      newErrors.prayerRequest = t.required;
    } else if (formData.prayerRequest.trim().length < 5) {
      newErrors.prayerRequest = t.invalidPrayer;
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      document.querySelector(".prayer-field-error")?.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });

      return;
    }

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
          language,
          ...formData,
        }),
      });

      const responseText = await response.text();

      let result;

      try {
        result = JSON.parse(responseText);
      } catch (error) {
        console.error("Invalid server response:", {
          status: response.status,
          url: response.url,
          response: responseText.slice(0, 1000),
        });

        throw new Error(
          "The server returned an HTML or invalid response instead of JSON. Please check the PHP endpoint.",
        );
      }

      if (!response.ok || !result.success) {
        throw new Error(
          result.message || "Unable to submit your prayer request.",
        );
      }

      setSubmitted(true);
      setFormData({ ...initialForm });
      setErrors({});
    } catch (error) {
      console.error("Prayer request submission error:", error);
      setErrorMessage(error.message || t.errorDefault);
    } finally {
      setIsSubmitting(false);
    }
  };

  const renderError = (field) =>
    errors[field] ? (
      <span className="prayer-field-error" role="alert">
        <AlertCircle size={13} />
        {errors[field]}
      </span>
    ) : null;

  return (
    <>
      <SEO
        title="Prayer Request"
        description="Share your prayer request with GOD'S FAMILY INDIA - ONLINE PRAYER TOWER INDIA. Our ministry team will stand with you in prayer."
        path="/prayer-request"
         image="/logo.jpg"
      />

      <main className="prayer-request-page">
        {/* HERO */}
        <section className="prayer-hero">
          <div className="prayer-container">
            <div className="prayer-hero-content">
              <span className="prayer-eyebrow">
                <HeartHandshake size={16} />
                {t.badge}
              </span>

              <h1>{t.title}</h1>

              <p>{t.subtitle}</p>

              <div className="prayer-hero-divider">
                <span />
                <HeartHandshake size={19} />
                <span />
              </div>

              <strong>GOD'S FAMILY INDIA</strong>
              <small>ONLINE PRAYER TOWER INDIA</small>
            </div>
          </div>
        </section>

        {/* INTRODUCTION */}
        <section className="prayer-intro-section">
          <div className="prayer-container">
            <div className="prayer-intro">
              <div className="prayer-intro-icon">
                <HandHeart size={30} />
              </div>

              <div className="prayer-intro-content">
                <span className="prayer-section-eyebrow">
                  PRAYER CHANGES EVERYTHING
                </span>

                <h2>{t.introTitle}</h2>
                <p>{t.introText}</p>

                <blockquote>
                  <p>“{t.bibleQuote}”</p>
                  <cite>{t.bibleReference}</cite>
                </blockquote>
              </div>
            </div>
          </div>
        </section>

        {/* PRAYER FORM */}
        <section className="prayer-main-section">
          <div className="prayer-container">
            <div className="prayer-form-card">
              <div className="prayer-form-header">
                <div className="prayer-form-icon">
                  <HeartHandshake size={29} />
                </div>

                <div className="prayer-form-heading">
                  <span className="prayer-section-eyebrow">
                    GOD'S FAMILY INDIA
                  </span>
                  <h2>{t.formTitle}</h2>
                  <p>{t.formSubtitle}</p>
                </div>
              </div>

              <div className="prayer-form-divider" />

              <div className="prayer-language-row">
                <span>
                  <Globe2 size={16} />
                  {t.languageLabel}
                </span>

                <div className="prayer-language-switch">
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

              <p className="prayer-form-intro">{t.formIntro}</p>

              {submitted ? (
                <div className="prayer-success" role="status">
                  <div className="prayer-success-icon">
                    <CheckCircle2 size={43} />
                  </div>

                  <span className="prayer-section-eyebrow">
                    GOD'S FAMILY INDIA
                  </span>

                  <h3>{t.successTitle}</h3>
                  <p>{t.successText}</p>

                  <button
                    type="button"
                    className="prayer-another-button"
                    onClick={() => {
                      setSubmitted(false);
                      setErrorMessage("");
                      setErrors({});
                    }}
                  >
                    {t.another}
                  </button>
                </div>
              ) : (
                <form
                  className="prayer-form"
                  onSubmit={handleSubmit}
                  noValidate
                >
                  <div className="prayer-form-section-heading">
                    <span className="prayer-section-number">01</span>
                    <div>
                      <h3>{t.personalInfo}</h3>
                      <p>{t.personalInfoText}</p>
                    </div>
                  </div>

                  <div className="prayer-fields-grid">
                    <div className="prayer-field">
                      <label htmlFor="prayer-fullName">
                        {t.fullName} <span>*</span>
                      </label>
                      <input
                        id="prayer-fullName"
                        name="fullName"
                        value={formData.fullName}
                        onChange={handleChange}
                        placeholder={t.fullNamePlaceholder}
                        autoComplete="name"
                        className={errors.fullName ? "has-error" : ""}
                        aria-invalid={!!errors.fullName}
                      />
                      {renderError("fullName")}
                    </div>

                    <div className="prayer-field">
                      <label htmlFor="prayer-fatherName">
                        {t.fatherName} <span>*</span>
                      </label>
                      <input
                        id="prayer-fatherName"
                        name="fatherName"
                        value={formData.fatherName}
                        onChange={handleChange}
                        placeholder={t.fatherNamePlaceholder}
                        className={errors.fatherName ? "has-error" : ""}
                        aria-invalid={!!errors.fatherName}
                      />
                      {renderError("fatherName")}
                    </div>

                    <div className="prayer-field">
                      <label htmlFor="prayer-spouseName">{t.spouseName}</label>
                      <input
                        id="prayer-spouseName"
                        name="spouseName"
                        value={formData.spouseName}
                        onChange={handleChange}
                        placeholder={t.spouseNamePlaceholder}
                        className={errors.spouseName ? "has-error" : ""}
                        aria-invalid={!!errors.spouseName}
                      />
                      {renderError("spouseName")}
                    </div>

                    <div className="prayer-field">
                      <label htmlFor="prayer-age">
                        {t.age} <span>*</span>
                      </label>
                      <input
                        id="prayer-age"
                        type="number"
                        name="age"
                        value={formData.age}
                        onChange={handleChange}
                        placeholder={t.agePlaceholder}
                        min="1"
                        max="120"
                        className={errors.age ? "has-error" : ""}
                        aria-invalid={!!errors.age}
                      />
                      {renderError("age")}
                    </div>

                    <div className="prayer-field">
                      <label htmlFor="prayer-occupation">
                        {t.occupation} <span>*</span>
                      </label>
                      <input
                        id="prayer-occupation"
                        name="occupation"
                        value={formData.occupation}
                        onChange={handleChange}
                        placeholder={t.occupationPlaceholder}
                        className={errors.occupation ? "has-error" : ""}
                        aria-invalid={!!errors.occupation}
                      />
                      {renderError("occupation")}
                    </div>

                    <div className="prayer-field">
                      <label htmlFor="prayer-stateCountry">
                        {t.stateCountry} <span>*</span>
                      </label>
                      <input
                        id="prayer-stateCountry"
                        name="stateCountry"
                        value={formData.stateCountry}
                        onChange={handleChange}
                        placeholder={t.stateCountryPlaceholder}
                        className={errors.stateCountry ? "has-error" : ""}
                        aria-invalid={!!errors.stateCountry}
                      />
                      {renderError("stateCountry")}
                    </div>

                    <div className="prayer-field prayer-field-full">
                      <label htmlFor="prayer-address">
                        {t.address} <span>*</span>
                      </label>
                      <textarea
                        id="prayer-address"
                        name="address"
                        value={formData.address}
                        onChange={handleChange}
                        placeholder={t.addressPlaceholder}
                        rows={3}
                        className={errors.address ? "has-error" : ""}
                        aria-invalid={!!errors.address}
                      />
                      {renderError("address")}
                    </div>

                    <div className="prayer-field">
                      <label htmlFor="prayer-mobile">
                        {t.mobile} <span>*</span>
                      </label>
                      <input
                        id="prayer-mobile"
                        type="tel"
                        name="mobile"
                        value={formData.mobile}
                        onChange={handleChange}
                        placeholder={t.mobilePlaceholder}
                        autoComplete="tel"
                        className={errors.mobile ? "has-error" : ""}
                        aria-invalid={!!errors.mobile}
                      />
                      {renderError("mobile")}
                    </div>

                    <div className="prayer-field">
                      <label htmlFor="prayer-email">{t.email}</label>
                      <input
                        id="prayer-email"
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder={t.emailPlaceholder}
                        autoComplete="email"
                        className={errors.email ? "has-error" : ""}
                        aria-invalid={!!errors.email}
                      />
                      {renderError("email")}
                    </div>
                  </div>

                  <div className="prayer-form-section-heading prayer-request-heading">
                    <span className="prayer-section-number">02</span>
                    <div>
                      <h3>{t.prayerTitle}</h3>
                      <p>{t.prayerSubtitle}</p>
                    </div>
                  </div>

                  <div className="prayer-field">
                    <label htmlFor="prayer-prayerRequest">
                      {t.prayerRequest} <span>*</span>
                    </label>
                    <textarea
                      id="prayer-prayerRequest"
                      name="prayerRequest"
                      value={formData.prayerRequest}
                      onChange={handleChange}
                      placeholder={t.prayerRequestPlaceholder}
                      rows={5}
                      className={errors.prayerRequest ? "has-error" : ""}
                      aria-invalid={!!errors.prayerRequest}
                    />
                    {renderError("prayerRequest")}
                  </div>

                  <div className="prayer-privacy-note">
                    <ShieldCheck size={19} />
                    <p>{t.privacy}</p>
                  </div>

                  {errorMessage && (
                    <div className="prayer-submit-error" role="alert">
                      <AlertCircle size={18} />
                      <div>
                        <strong>{t.errorTitle}</strong>
                        <p>{errorMessage}</p>
                      </div>
                    </div>
                  )}

                  <div className="prayer-form-footer">
                    <p>{t.requiredNote}</p>

                    <button
                      type="submit"
                      className="prayer-submit-button"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? (
                        t.submitting
                      ) : (
                        <>
                          {t.submit}
                          <Send size={17} />
                        </>
                      )}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </section>

        {/* MINISTRY SUPPORT */}
        <section className="prayer-support-section">
          <div className="prayer-container">
            <div className="prayer-support-heading">
              <div className="prayer-support-icon">
                <HandHeart size={30} />
              </div>

              <span className="prayer-section-eyebrow">{t.supportEyebrow}</span>

              <h2>{t.supportTitle}</h2>
              <p>{t.supportText}</p>
              <strong>{t.supportThankYou}</strong>
            </div>

            <div className="prayer-bank-section">
              <div className="prayer-bank-section-heading">
                <Landmark size={23} />
                <h3>{t.bankTitle}</h3>
              </div>

              <div className="prayer-bank-grid">
                {bankAccounts.map((account) => (
                  <article className="prayer-bank-card" key={account.id}>
                    <h4>{account.name}</h4>

                    <dl>
                      <div>
                        <dt>{t.accountHolder}</dt>
                        <dd>{account.name}</dd>
                      </div>
                      <div>
                        <dt>{t.accountNumber}</dt>
                        <dd>{account.account}</dd>
                      </div>
                      <div>
                        <dt>{t.ifsc}</dt>
                        <dd>{account.ifsc}</dd>
                      </div>
                      <div>
                        <dt>{t.swift}</dt>
                        <dd>{account.swift}</dd>
                      </div>
                      <div>
                        <dt>{t.branchCode}</dt>
                        <dd>{account.branchCode}</dd>
                      </div>
                      <div>
                        <dt>{t.micr}</dt>
                        <dd>{account.micr}</dd>
                      </div>
                      <div>
                        <dt>{t.cif}</dt>
                        <dd>{account.cif}</dd>
                      </div>
                      <div>
                        <dt>{t.branch}</dt>
                        <dd>{account.branch}</dd>
                      </div>
                      <div>
                        <dt>{t.mobileLabel}</dt>
                        <dd>
                          <a href={`tel:${account.mobile}`}>{account.mobile}</a>
                        </dd>
                      </div>
                    </dl>
                  </article>
                ))}
              </div>
            </div>

            <div className="prayer-bank-section prayer-western-section">
              <div className="prayer-bank-section-heading">
                <Globe2 size={23} />
                <h3>{t.westernTitle}</h3>
              </div>

              <div className="prayer-bank-grid">
                {moneyTransfer.map((person) => (
                  <article className="prayer-bank-card" key={person.id}>
                    <h4>{person.name}</h4>

                    {person.relation && (
                      <p className="prayer-transfer-relation">
                        {person.relation}
                      </p>
                    )}

                    <div className="prayer-transfer-detail">
                      <MapPin size={17} />
                      <div>
                        <strong>{t.addressLabel}</strong>
                        {person.address.map((line) => (
                          <p key={line}>{line}</p>
                        ))}
                      </div>
                    </div>

                    <div className="prayer-transfer-detail">
                      <Phone size={17} />
                      <div>
                        <strong>{t.mobileLabel}</strong>
                        <a href={`tel:${person.mobile}`}>{person.mobile}</a>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* URGENT PRAYER CONTACT */}
        <section className="prayer-contact-section">
          <div className="prayer-container">
            <div className="prayer-contact-content">
              <div className="prayer-contact-icon">
                <Phone size={27} />
              </div>

              <div className="prayer-contact-text">
                <h2>{t.urgentTitle}</h2>
                <p>{t.urgentText}</p>
              </div>

              <a href="tel:+918754054789" className="prayer-contact-button">
                <Phone size={17} />
                {t.callUs}
              </a>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
