import React, { useEffect } from "react";
import Navbar from "../components/Navbar";
import AboutHero from "../components/AboutHero";
import AboutStory from "../components/AboutStory";
import OurMission from "../components/OurMission";
import UniquePropositions from "../components/UniquePropositions";
import Footer from "../components/Footer";

const AboutPage = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <Navbar />
      <AboutHero />
      <AboutStory />
      <OurMission />
      <UniquePropositions />
      <Footer />
    </>
  );
};

export default AboutPage;
