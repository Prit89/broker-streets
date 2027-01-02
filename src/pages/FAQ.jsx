import React, { useState } from "react";
import "./FAQ.css";

import Footer from "../components/Footer";
import {
  FAQNavigation,
  faqCategories,
} from "../components/FAQ/FAQNavigation";

import FAQHeading from "../components/FAQ/FAQHeading";
import FAQAccordion from "../components/FAQ/FAQAccordion";
import FAQSupport from "../components/FAQ/FAQSupport";

function FAQ() {
  const [activeCategory, setActiveCategory] = useState(0);
  const [activeQuestion, setActiveQuestion] = useState(null);

  const selectedCategory = faqCategories[activeCategory];

  const changeCategory = (index) => {
    setActiveCategory(index);
    setActiveQuestion(null);
  };

  return (
    <main className="faq-page">

      <FAQNavigation
        activeCategory={activeCategory}
        changeCategory={changeCategory}
      />

      <FAQHeading title={selectedCategory.title} />

      <FAQAccordion
        questions={selectedCategory.questions}
        activeQuestion={activeQuestion}
        setActiveQuestion={setActiveQuestion}
      />

      <FAQSupport />

      <Footer />

    </main>
  );
}

export default FAQ;