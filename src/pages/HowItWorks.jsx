
import React, { useEffect } from "react";
import "./HowItWorks.css";

import HowHero from "../components/HowItWorks/HowHero";
import HowIntro from "../components/HowItWorks/HowIntro";
import HowWorkflow from "../components/HowItWorks/HowWorkflow";
import HowPlatform from "../components/HowItWorks/HowPlatform";
import HowCTA from "../components/HowItWorks/HowCTA";
import Footer from "../components/Footer";

const HowItWorks = () => {
  useEffect(() => {
    window.scrollTo(0, 0);

    const elements = document.querySelectorAll(".how-reveal");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("how-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
      }
    );

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  return (
    <main className="bs-how">
      <HowHero />
      <HowIntro />
      <HowWorkflow />
      <HowPlatform />
      <HowCTA />
      <Footer />
    </main>
  );
};

export default HowItWorks;
