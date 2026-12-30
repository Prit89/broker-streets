import React from "react";
import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Features from "./pages/Features";
import Pricing from "./pages/Pricing";
import About from "./pages/About";
import Contact from "./pages/Contact";
import HowItWorks from "./pages/HowItWorks";
import Industries from "./pages/Industries";
import BookDemo from "./pages/BookDemo/BookDemo";
import Security from "./pages/Security/Security";
import FAQ from "./pages/FAQ/FAQ";
import CustomSolutions from "./pages/CustomSolutions/CustomSolutions";
function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/features" element={<Features />} />
        <Route path="/pricing" element={<Pricing />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/how-it-works" element={<HowItWorks />} />
        <Route path="/industries" element={<Industries />} />
        <Route path="/security" element={<Security />} />
        <Route path="/faq" element={<FAQ />} />
        <Route path="/custom-solutions" element={<CustomSolutions />} />  
        {/* Book Demo Page */}
        <Route path="/demo" element={<BookDemo />} />
      </Routes>
    </>
  );
}

export default App;