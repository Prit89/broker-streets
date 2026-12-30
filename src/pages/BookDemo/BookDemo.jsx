
import React from "react";
import "./BookDemo.css";

import DemoHero from "../Components/DemoHero";
import DemoFrom from "../Components/DemoFrom";
import DemoFeatures from "../Components/DemoFeatures";
import DemoProcess from "../Components/DemoProcess";
import DemoFAQ from "../Components/DemoFAQ";

function BookDemo() {
  return (
    <main className="book-demo-page">
      <DemoHero />
      <DemoFrom />
      <DemoFeatures />
      <DemoProcess />
      <DemoFAQ />
    </main>
  );
}

export default BookDemo;
