import React from "react";
import "./SecurityIntro.css";

function SecurityIntro() {
  return (
    <section className="security-intro">
      <div className="security-intro-left">
        <h2>Confidence starts with <span>protecting what matters.</span></h2>
      </div>
      <div className="security-intro-right">
        <p>
          Business information is important. Broker Streets incorporates
          security-focused features to help protect information and manage
          access responsibly.
        </p>
        <div className="security-intro-accent"><span /></div>
      </div>
    </section>
  );
}

export default SecurityIntro;
