
import React, { useRef, useState } from "react";
import "./BookDemo.css";

// Import child components
import DemoHero from "../Components/DemoHero";
import DemoFrom from "../Components/DemoFrom";
import DemoBooking from "../Components/DemoBooking";
import DemoFeatures from "../Components/DemoFeatures";
import DemoProcess from "../Components/DemoProcess";
import DemoFAQ from "../Components/DemoFAQ";

function BookDemo() {
  // Store customer information from DemoFrom
  const [customerDetails, setCustomerDetails] = useState(null);

  // Reference to booking section
  const bookingRef = useRef(null);

  // Receive customer data from DemoFrom
  const handleContinueToBooking = (details) => {
    setCustomerDetails(details);

    // Scroll to booking section after form submission
    setTimeout(() => {
      bookingRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }, 150);
  };

  return (
    <main className="book-demo-page">

      {/* 1. Hero Section */}
      <DemoHero />

      {/* 2. Customer Information Form */}
      <DemoFrom
        onContinue={handleContinueToBooking}
      />

      {/* 3. Calendly Booking Section */}
      <div
        ref={bookingRef}
        id="booking-section"
      >
        <DemoBooking
          customerDetails={customerDetails}
        />
      </div>

      {/* 4. Features Section */}
      <DemoFeatures />

      {/* 5. Demo Process Section */}
      <DemoProcess />

      {/* 6. FAQ Section */}
      <DemoFAQ />

    </main>
  );
}

export default BookDemo;
