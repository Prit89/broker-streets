import React, { useEffect } from "react";
import "./Features.css";

import FeaturesHero from "../components/features/FeaturesHero";
import CoreFeatures from "../components/features/CoreFeatures";
import Advantages from "../components/features/Advantages";
import FeaturesCTA from "../components/features/FeaturesCTA";
import Footer from "../components/Footer";

function Features() {
  useEffect(() => {
    const elements = document.querySelectorAll(".feature-reveal");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -40px 0px",
      }
    );

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  return (
    <main className="features-page">
      <FeaturesHero />
      <CoreFeatures />
      <Advantages />
      <FeaturesCTA />
      <Footer />
    </main>
  );
}

export default Features;