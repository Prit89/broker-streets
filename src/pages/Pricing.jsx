import React from "react";

import PricingPlans from "../components/pricing/PricingPlans";
import ConnectedCompanies from "../components/pricing/ConnectedCompanies";
import FAQ from "../components/pricing/FAQ";
import Footer from "../components/Footer";

import "./Pricing.css";

function Pricing() {
  return (
    <main className="pricing-page">

      <PricingPlans />
      <ConnectedCompanies />
      <FAQ />
      <Footer />

    </main>
  );
}

export default Pricing;
