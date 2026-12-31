
import React from "react";
import "./DemoFAQ.css";
function DemoFAQ() {
  return (
    <section className="demo-faq">
      <h2>Frequently Asked Questions</h2>

      <details>
        <summary>Who can use Broker Streets?</summary>
        <p>
          Broker Streets is designed for diamond brokers,
          traders and retailers.
        </p>
      </details>

      <details>
        <summary>What happens after booking a demo?</summary>
        <p>
          Our team will contact you to understand your
          business requirements.
        </p>
      </details>

      <details>
        <summary>Is the demo free?</summary>
        <p>
          Yes, you can request a free product demonstration.
        </p>
      </details>
    </section>
  );
}

export default DemoFAQ;
