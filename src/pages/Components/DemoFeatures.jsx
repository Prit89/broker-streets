
import React from "react";
import "./DemoFeatures.css";
function DemoFeatures() {
  return (
    <section className="demo-features">
      <h2>What You Will Explore</h2>

      <div className="feature-list">
        <div>
          <h3>Business Management</h3>
          <p>Organize your daily business activities.</p>
        </div>

        <div>
          <h3>Deal Tracking</h3>
          <p>Track deals and their current status.</p>
        </div>

        <div>
          <h3>Payment Management</h3>
          <p>Get better visibility into payment records.</p>
        </div>
      </div>
    </section>
  );
}

export default DemoFeatures;
