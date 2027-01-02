
import React from "react";
import "./CustomSolutions.css";

import CustomHero from "../components/CustomSolutions/CustomHero";
import CustomSolutionsGrid from "../components/CustomSolutions/CustomSolutionsGrid";
import CustomProcess from "../components/CustomSolutions/CustomProcess";
import CustomExperience from "../components/CustomSolutions/CustomExperience";
import CustomCTA from "../components/CustomSolutions/CustomCTA";
import Footer from "../components/Footer";

function CustomSolutions() {
  return (
    <main className="custom-page">
      <CustomHero />
      <CustomSolutionsGrid />
      <CustomProcess />
      <CustomExperience />
      <CustomCTA />
      <Footer />
    </main>
  );
}

export default CustomSolutions;
