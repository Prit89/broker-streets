
import React from "react";

function DemoFrom() {
  return (
    <section className="demo-form" id="demo-form">
      <h2>Book Your Free Demo</h2>

      <form onSubmit={(e) => e.preventDefault()}>
        <input
          type="text"
          placeholder="Your Name"
          required
        />

        <input
          type="text"
          placeholder="Business Name"
          required
        />

        <input
          type="email"
          placeholder="Email Address"
          required
        />

        <input
          type="tel"
          placeholder="Phone Number"
          required
        />

        <select defaultValue="" required>
          <option value="" disabled>
            Select Your Business Type
          </option>
          <option value="broker">Diamond Broker</option>
          <option value="trader">Diamond Trader</option>
          <option value="retailer">Diamond Retailer</option>
        </select>

        <button type="submit">Request Demo</button>
      </form>
    </section>
  );
}

export default DemoFrom;
