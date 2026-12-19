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
        <Route path="*" element={<PlaceholderPage title="Page Not Found" />} />
      </Route>
    </Routes>
  );
}

export default AppRoutes;
