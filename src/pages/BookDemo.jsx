
import React from "react";

import "./BookDemo.css";

import DemoHero from "../components/Demo/DemoHero";
import Footer from "../components/Footer";
import WhatYouWillSee from "../components/Demo/WhatYouWillSee";

function BookDemo() {
  return (
    <main className="book-demo-page">
      <DemoHero />
      <WhatYouWillSee />
      <Footer />
    </main>
  );
}

export default BookDemo;
