
import React, { useEffect } from "react";
import "./Industries.css";

import IndustriesHero from "../components/Industries/IndustriesHero";
import IndustriesIntro from "../components/Industries/IndustriesIntro";
import IndustriesList from "../components/Industries/IndustriesList";
import IndustriesChallenges from "../components/Industries/IndustriesChallenges";
import IndustriesCTA from "../components/Industries/IndustriesCTA";
import Footer from "../components/Footer";

function Industries() {
  useEffect(() => {
    window.scrollTo(0, 0);

    const elements = document.querySelectorAll(".industry-reveal");

    if (!("IntersectionObserver" in window)) {
      elements.forEach((element) => {
        element.classList.add("industry-visible");
      });
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("industry-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  return (
    <main className="industries-page">
      <IndustriesHero />
      <IndustriesIntro />
      <IndustriesList />
      <IndustriesChallenges />
      <IndustriesCTA />
      <Footer />
    </main>
  );
}

export default Industries;
