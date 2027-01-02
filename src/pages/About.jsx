import React from "react";
import "./About.css";

import AboutHero from "../components/AboutUs/AboutHero";
import AboutIntro from "../components/AboutUs/AboutIntro";
import AboutPurpose from "../components/AboutUs/AboutPurpose";
import AboutValues from "../components/AboutUs/AboutValues";
import AboutIndustry from "../components/AboutUs/AboutIndustry";
import AboutCTA from "../components/AboutUs/AboutCTA";
import Footer from "../components/Footer";

function About() {
  return (
    <main className="about-page">
      <AboutHero />
      <AboutIntro />
      <AboutPurpose />
      <AboutValues />
      <AboutIndustry />
      <AboutCTA />
      <Footer />
    </main>
  );
}

export default About;