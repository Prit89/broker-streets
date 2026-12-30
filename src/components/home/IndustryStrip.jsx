
import React from "react";
import "./IndustryStrip.css";

function IndustryStrip() {
  const industries = [
    "Diamond Traders",
    "Diamond Brokers",
    "Diamond Retailers",
  ];

  return (
    <section className="bs-industry-strip">
      <div className="bs-industry-heading">
        <span className="bs-industry-line" />
        <span>BUILT FOR THE DIAMOND INDUSTRY</span>
        <span className="bs-industry-line" />
      </div>

      <div className="bs-industry-marquee">
        <div className="bs-industry-track">
          {[1, 2].map((group) => (
            <div className="bs-industry-group" key={group}>
              {industries.map((industry) => (
                <React.Fragment key={industry}>
                  <span className="bs-industry-item">
                    ◇ {industry}
                  </span>
                  <span className="bs-industry-separator" />
                </React.Fragment>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default IndustryStrip;
