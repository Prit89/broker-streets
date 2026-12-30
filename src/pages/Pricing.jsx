import React from "react";

import PricingPlans from "../components/pricing/PricingPlans";
import ConnectedCompanies from "../components/pricing/ConnectedCompanies";
import FAQ from "../components/pricing/FAQ";

import "./Pricing.css";

function Pricing() {
  return (
    <main className="pricing-page">

      <PricingPlans />
      <ConnectedCompanies />
      <FAQ />

    </main>
  );
}

export default Pricing;
