import React, { useEffect } from "react";
import "./Security.css";
import Footer from "../components/Footer";
import SecurityHero from "../components/Security/SecurityHero";
import SecurityIntro from "../components/Security/SecurityIntro";
import SecurityFeatures from "../components/Security/SecurityFeatures";
import SecurityProcess from "../components/Security/SecurityProcess";
import SecurityPrivacy from "../components/Security/SecurityPrivacy";
import SecurityFAQ from "../components/Security/SecurityFAQ";
import SecurityCTA from "../components/Security/SecurityCTA";

function Security() {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  return (
    <main className="security-page">
      <SecurityHero />
      <SecurityIntro />
      <SecurityFeatures />
      <SecurityProcess />
      <SecurityPrivacy />
      <SecurityFAQ />
      <SecurityCTA />
      <Footer />
    </main>
  );
}

export default Security;
