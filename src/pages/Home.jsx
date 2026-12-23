import Hero from "../components/home/Hero";
import WelcomeSection from "../components/home/WelcomeSection";
import MinistriesSection from "../components/home/MinistriesSection";
import PrayerTowerSection from "../components/home/PrayerTowerSection";
import FounderSection from "../components/home/FounderSection";
import BibleVerseSection from "../components/home/BibleVerseSection";
import DonationSection from "../components/home/DonationSection";
import HeartfeltMessageSection from "../components/home/HeartfeltMessageSection";
import MinistryIntroductionSection from "../components/home/MinistryIntroductionSection";
import PrayerTowerIntroductionSection from "../components/home/PrayerTowerIntroductionSection";
import PrayerSupportContact from "../components/home/PrayerSupportContact";
import OnlinePrayerTowerSection from "../components/home/OnlinePrayerTowerSection";
import FamilyInvitationSection from "../components/home/FamilyInvitationSection";
import BibleVersesListSection from "../components/home/BibleVersesListSection";
import DonationInvitationSection from "../components/home/DonationInvitationSection";
import HomeImageSlider from "../components/HomeImageSlider";
import FounderTestimonials from "../components/home/FounderTestimonials";
import SEO from "../components/common/SEO";
import MinistryFormsSection from "../components/home/MinistryFormsSection";
import CombinedMinistryImages from "./Gallery/CombinedMinistryImages";
import "../styles/home.css";

function Home() {
  return (
    <>
      <SEO
        title="GOD'S FAMILY INDIA - Online Prayer Tower"
        description="Welcome to GOD'S FAMILY INDIA. Join our online prayer tower for prayer support, healing, blessings, spiritual guidance and Christian ministry."
        path="/"
      />
      <Hero />
      <WelcomeSection />
      <HeartfeltMessageSection />
      <MinistryIntroductionSection />
      <PrayerTowerIntroductionSection />
      <MinistriesSection />
      <PrayerTowerSection />
      <PrayerSupportContact />
      <OnlinePrayerTowerSection />
      <FamilyInvitationSection />
      {/* <PrayerTowerLocationSection /> */}
      <FounderSection />
      <BibleVerseSection />
      <BibleVersesListSection />
      <HomeImageSlider />
      <DonationInvitationSection />
      <div className="home-section-images">
      <h2>LOVE AND COMPASSION TO THE DESTITUTE</h2>
      <CombinedMinistryImages />
      <p>Your Kindness Can Change a Life. Join Us in Bringing Hope to The Hopeless and Comfort to The Suffering.</p>
      </div>
      <FounderTestimonials />
      <DonationSection />
      <MinistryFormsSection />
    </>
  );
}

export default Home;
