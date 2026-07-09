import Navbar from "../components/Navbar";
import Banner from "../components/Banner";
import AboutEvent from "../components/AboutEvent";
import WhyDubai from "../components/WhyDubai";
import MeetDevelopers from "../components/MeetDevelopers";
import Itinerary from "../components/Itinerary";
import RegisterCta from "../components/RegisterCta";
import Faq from "../components/Faq";
import ContactUs from "../components/ContactUs";
import Footer from "../components/Footer";

const Home = () => {
  return (
    <>
      <Navbar />
      <Banner />
      <AboutEvent />
      <WhyDubai />
      <MeetDevelopers />
      <Itinerary />
      <RegisterCta />
      <Faq />
      <ContactUs />
      <Footer />
    </>
  );
};

export default Home;
