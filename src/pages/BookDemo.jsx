
import React from "react";
import "./BookDemo.css";

import DemoHero from "./Components/DemoHero";
import DemoFeatures from "./Components/DemoFeatures";
import DemoProcess from "./Components/DemoProcess";

function BookDemo() {
  return (
    <main className="book-demo-page">
      <DemoHero />
      <DemoFeatures />
      <DemoProcess />
    </main>
  );
}

export default BookDemo;
