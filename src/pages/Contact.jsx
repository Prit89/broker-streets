import React from "react";
import "./Contact.css";

import ContactHero from "../components/Contact/ContactHero";
import ContactDetails from "../components/Contact/ContactDetails";
import ContactInfoCards from "../components/Contact/ContactInfoCards";
import Footer from "../components/Footer";

const Contact = () => {
  return (
    <main className="bs-contact">
      <ContactHero />

      <section className="bs-contact-details" id="contact-details">
        <div className="bs-contact-container">
          <ContactDetails />
          <ContactInfoCards />
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default Contact;