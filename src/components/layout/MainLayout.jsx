import { Outlet } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";
import WhatsAppButton from "../common/WhatsAppButton";
import PrayerRequestBanner from "../common/PrayerRequestBanner";

function MainLayout() {
  return (
    <>
      <Header />

      <main className="main-content">
        <Outlet />
      </main>
      <PrayerRequestBanner />
      <Footer />

      <WhatsAppButton />
    </>
  );
}

export default MainLayout;
