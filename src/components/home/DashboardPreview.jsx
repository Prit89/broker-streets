
import React from "react";
import "./DashboardPreview.css";

const chartBars = [
  42, 65, 48, 78, 55, 88,
  68, 95, 72, 85, 62, 100,
];

const modules = [
  "Deals",
  "Dealers",
  "Payments",
  "Daily Finance",
  "Analytics",
];

function DashboardPreview() {
  return (
    <div className="bs-hero-visual">
      <div className="bs-dashboard-window">

        <div className="bs-dashboard-topbar">
          <div className="bs-window-dots">
            <i />
            <i />
            <i />
          </div>

          <span>BUSINESS OVERVIEW</span>

          <span className="bs-dashboard-live">
            <i /> Dashboard
          </span>
        </div>

        <div className="bs-dashboard-body">

          <div className="bs-dashboard-heading">
            <div>
              <span>OVERVIEW</span>
              <h3>Welcome to your workspace</h3>
              <p>Manage your business activities in one place.</p>
            </div>

            <span className="bs-dashboard-avatar">BS</span>
          </div>

          <div className="bs-dashboard-stat-grid">
            {[
              ["Total Deals", "--", "Deal records"],
              ["Dealers", "--", "Business contacts"],
              ["Payments", "--", "Payment records"],
            ].map(([title, value, description]) => (
              <div className="bs-dashboard-stat" key={title}>
                <span>{title}</span>
                <strong>{value}</strong>
                <small>{description}</small>
              </div>
            ))}
          </div>

          <div className="bs-dashboard-lower">

            <div className="bs-dashboard-chart">
              <div className="bs-chart-heading">
                <div>
                  <strong>Financial Overview</strong>
                  <small>Business activity overview</small>
                </div>
                <span>Overview</span>
              </div>

              <div className="bs-chart-area">
                {chartBars.map((height, index) => (
                  <div
                    key={index}
                    className="bs-chart-column"
                    style={{
                      "--bar-height": `${height}%`,
                      "--bar-delay": `${index * 80}ms`,
                    }}
                  />
                ))}
              </div>

              <div className="bs-chart-months">
                {["Jan", "Mar", "May", "Jul", "Sep", "Dec"].map(
                  (month) => <span key={month}>{month}</span>
                )}
              </div>
            </div>

            <div className="bs-dashboard-activity">
              <strong>Platform Modules</strong>

              {modules.map((item) => (
                <div className="bs-activity-row" key={item}>
                  <span className="bs-activity-dot" />
                  <span>{item}</span>
                  <span>→</span>
                </div>
              ))}
            </div>

          </div>

          <div className="bs-dashboard-bottom">
            <span>◇</span>
            Your business information, organized.
          </div>

        </div>
      </div>

      <div className="bs-hero-decoration bs-decoration-one" />
      <div className="bs-hero-decoration bs-decoration-two" />

      <div className="bs-floating-label">
        <span>◇</span>
        One Connected Workspace
      </div>
    </div>
  );
}

export default DashboardPreview;
