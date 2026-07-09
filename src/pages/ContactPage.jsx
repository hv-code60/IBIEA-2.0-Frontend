import React, { useEffect } from "react";
import Navbar from "../components/Navbar";
import ContactHero from "../components/ContactHero";
import ContactForm from "../components/ContactForm";
import FindUsHere from "../components/FindUsHere";
import LetsConnectCta from "../components/LetsConnectCta";
import Footer from "../components/Footer";

const ContactPage = () => {
  // start at the top when navigating to this page
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <Navbar />
      <ContactHero />
      <ContactForm />
      <FindUsHere />
      <LetsConnectCta />
      <Footer />
    </>
  );
};

export default ContactPage;
