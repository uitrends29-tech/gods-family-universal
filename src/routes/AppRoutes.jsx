import { Routes, Route } from "react-router-dom";

import MainLayout from "../components/layout/MainLayout";
import PlaceholderPage from "../components/common/PlaceholderPage";

import Home from "../pages/Home";
import AboutUs from "../pages/About/AboutUs";
import OurActivities from "../pages/About/OurActivities";
import MissionVision from "../pages/About/MissionVision";
import MissionStatement from "../pages/About/MissionStatement";
import FaithAndBelief from "../pages/About/FaithAndBelief";
import OurGoal from "../pages/About/OurGoal";
import Founder from "../pages/Founder/Founder";
import navigation from "../data/navigation";
import FounderTestimony from "../pages/Founder/FounderTestimony";
import FounderNewLife from "../pages/Founder/FounderNewLife";
import FounderWifeTestimony from "../pages/Founder/FounderWifeTestimony";
import PrayerTower from "../pages/PrayerTower/PrayerTower";
import OnlinePrayerTower from "../pages/PrayerTower/OnlinePrayerTower";
import PrayerCounseling from "../pages/PrayerTower/PrayerCounseling";
import OnlinePrayerMeeting from "../pages/PrayerTower/OnlinePrayerMeeting";
import FastingPrayerMeeting from "../pages/PrayerTower/FastingPrayerMeeting";
import Evangelism from "../pages/Evangelism/Evangelism";
import FollowUp from "../pages/Evangelism/FollowUp";
import Baptism from "../pages/Evangelism/Baptism";
import SoulWinning from "../pages/Evangelism/SoulWinning";
import Discipleship from "../pages/Evangelism/Discipleship";
import ChurchPlanting from "../pages/Evangelism/ChurchPlanting";
import Blessings from "../pages/Blessings/Blessings";
import BabyBlessing from "../pages/Blessings/BabyBlessing";
import ChildrenBlessing from "../pages/Blessings/ChildrenBlessing";
import FamilyBlessing from "../pages/Blessings/FamilyBlessing";
import MultipleMinistries from "../pages/MultipleMinistries/MultipleMinistries";
import VillageMinistry from "../pages/MultipleMinistries/VillageMinistry";
import GospelLiterature from "../pages/MultipleMinistries/GospelLiterature";
import SocialMediaMinistry from "../pages/MultipleMinistries/SocialMediaMinistry";
import WhatsAppMinistry from "../pages/MultipleMinistries/WhatsAppMinistry";
import LoveAndCompassion from "../pages/CompassionMinistries/CompassionMinistries";
import BlindAndDisabled from "../pages/CompassionMinistries/BlindAndDisabled";
import OrphansAndWidows from "../pages/CompassionMinistries/OrphansAndWidows";
import VisitingTheSick from "../pages/CompassionMinistries/VisitingTheSick";
import CMC from "../pages/CompassionMinistries/CMC";
import EventsAndPrograms from "../pages/EventsAndPrograms/EventsAndPrograms";
import EventsAndCamps from "../pages/EventsAndPrograms/EventsAndCamps";
import SundaySchools from "../pages/EventsAndPrograms/SundaySchools";
import ChristmasPrograms from "../pages/EventsAndPrograms/ChristmasPrograms";
import Donations from "../pages/Donations/Donations";
import GeneralDonation from "../pages/Donations/GeneralDonation";
import OnlineDonation from "../pages/Donations/OnlineDonation";
import Membership from "../pages/Donations/Membership";
import DonationForm from "../pages/Donations/DonationForm";
import ContactUs from "../pages/Contact/ContactUs";
import Gallery from "../pages/Gallery/Gallery";
import PhotoGallery from "../pages/Gallery/PhotoGallery";
import VideoGallery from "../pages/Gallery/VideoGallery";
import PrayerRequest from "../pages/PrayerRequest";

function AppRoutes() {
  const implementedRoutes = {
    "/": <Home />,
    "/about-us": <AboutUs />,
    "/about-us/our-activities": <OurActivities />,
    "/about-us/mission-vision": <MissionVision />,
    "/about-us/mission-statement": <MissionStatement />,
    "/about-us/faith-and-belief": <FaithAndBelief />,
    "/about-us/our-goal": <OurGoal />,
    "/founder": <Founder />,
    "/founder/testimony": <FounderTestimony />,
    "/founder/new-life": <FounderNewLife />,
    "/founder/wife-testimony": <FounderWifeTestimony />,
    "/prayer-tower": <PrayerTower />,
    "/prayer-tower/online-prayer-tower": <OnlinePrayerTower />,
    "/prayer-tower/prayer-counseling": <PrayerCounseling />,
    "/prayer-tower/online-prayer-meeting": <OnlinePrayerMeeting />,
    "/prayer-tower/fasting-prayer-meeting": <FastingPrayerMeeting />,
    "/evangelism": <Evangelism />,
    "/evangelism/follow-up-ministry": <FollowUp />,
    "/evangelism/baptism": <Baptism />,
    "/evangelism/soul-winning": <SoulWinning />,
    "/evangelism/discipleship": <Discipleship />,
    "/evangelism/church-planting": <ChurchPlanting />,
    "/blessings": <Blessings />,
    "/blessings/baby-blessing": <BabyBlessing />,
    "/blessings/children-blessing": <ChildrenBlessing />,
    "/blessings/family-blessing": <FamilyBlessing />,
    "/multiple-ministries": <MultipleMinistries />,
    "/multiple-ministries/village-ministry": <VillageMinistry />,
    "/multiple-ministries/gospel-literature": <GospelLiterature />,
    "/multiple-ministries/social-media-ministry": <SocialMediaMinistry />,
    "/multiple-ministries/whatsapp-ministry": <WhatsAppMinistry />,
    "/compassion-ministries": <LoveAndCompassion />,
    "/compassion-ministries/blind-and-disabled": <BlindAndDisabled />,
    "/compassion-ministries/orphans-and-widows": <OrphansAndWidows />,
    "/compassion-ministries/visiting-the-sick": <VisitingTheSick />,
    "/compassion-ministries/cmc": <CMC />,
    "/events-and-programs": <EventsAndPrograms />,
    "/events-and-programs/events-and-camps": <EventsAndCamps />,
    "/events-and-programs/sunday-schools": <SundaySchools />,
    "/events-and-programs/christmas-programs": <ChristmasPrograms />,
    "/donations": <Donations />,
    "/donations/general-donation": <GeneralDonation />,
    "/donations/online-donation": <OnlineDonation />,
    "/donations/membership-form": <Membership />,
    "/donations/donation-form": <DonationForm />,
    "/contact-us": <ContactUs />,
    "/gallery" : <Gallery />,
    "/gallery/photo-gallery": <PhotoGallery />,
    "/gallery/video-gallery": <VideoGallery />,
    // "/prayer-request": <PrayerRequest />
  };

  return (
    <Routes>
      <Route element={<MainLayout />}>
        {navigation.map((item) => (
          <Route
            key={item.path}
            path={item.path.replace(/^\//, "")}
            element={
              implementedRoutes[item.path] || (
                <PlaceholderPage title={item.title} />
              )
            }
          />
        ))}

        {navigation
          .filter((item) => item.children)
          .flatMap((item) =>
            item.children.map((child) => (
              <Route
                key={child.path}
                path={child.path.replace(/^\//, "")}
                element={
                  implementedRoutes[child.path] || (
                    <PlaceholderPage title={child.title} />
                  )
                }
              />
            )),
          )}
          <Route path="/prayer-request" element={<PrayerRequest />} />
        <Route path="*" element={<PlaceholderPage title="Page Not Found" />} />
      </Route>
    </Routes>
  );
}

export default AppRoutes;
