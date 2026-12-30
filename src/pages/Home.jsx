
import React, { useEffect } from "react";
import "./Home.css";

import Hero from "../components/home/Hero";
import IndustryStrip from "../components/home/IndustryStrip";
import Introduction from "../components/home/Introduction";
import Modules from "../components/home/Modules";
import Showcase from "../components/home/Showcase";
import Process from "../components/home/Process";
import Benefits from "../components/home/Benefits";
import FinalCTA from "../components/home/FinalCTA";
import Footer from "../components/Footer";

function Home() {
  useEffect(() => {
    const elements = document.querySelectorAll(".bs-reveal");

    if (!("IntersectionObserver" in window)) {
      elements.forEach((element) =>
        element.classList.add("bs-visible")
      );
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("bs-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0,
        rootMargin: "0px 0px -40px 0px",
      }
    );

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  return (
    <main className="bs-home">
      <Hero />
      <IndustryStrip />
      <Introduction />
      <Modules />
      <Showcase />
      <Process />
      <Benefits />
      <FinalCTA />
      <Footer />
    </main>
  );
}

export default Home;
