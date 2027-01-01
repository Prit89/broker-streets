
import React from "react";
import { Link } from "react-router-dom";
import "./Modules.css";

const modules = [
  {
    number: "01",
    icon: "◇",
    title: "Deals Management",
    description:
      "Organize diamond deals, track transactions and maintain a clear record of every business agreement.",
    items: ["Deal records", "Transaction details", "Deal tracking"],
  },
  {
    number: "02",
    icon: "◎",
    title: "Dealer Management",
    description:
      "Keep dealer information, business relationships and contact details organized in one place.",
    items: ["Dealer directory", "Contact information", "Business records"],
  },
  {
    number: "03",
    icon: "⇄",
    title: "Payments Management",
    description:
      "Monitor payment records, outstanding amounts and payment activities across your business.",
    items: ["Payment records", "Payment status", "Outstanding balances"],
  },
  {
    number: "04",
    icon: "▤",
    title: "Daily Finance",
    description:
      "Maintain organized financial records and keep track of everyday business transactions.",
    items: ["Daily entries", "Financial records", "Expense tracking"],
  },
  {
    number: "05",
    icon: "⌁",
    title: "Analytics & Reports",
    description:
      "Understand business performance through organized financial information and reports.",
    items: ["Financial overview", "Business reports", "Activity insights"],
  },
];

function Modules() {
  return (
    <section className="bs-modules">

      <div className="bs-section-top">
        <div>
          <span className="bs-eyebrow">ONE CONNECTED WORKSPACE</span>

          <h2>
            Everything your
            <br />
            business needs. <span>Connected.</span>
          </h2>
        </div>

        <p>
          From managing business deals to monitoring
          financial activities, access your essential
          business management tools in one platform.
        </p>
      </div>

      <div className="bs-module-grid">
        {modules.map((module, index) => (
          <article
            className="bs-module-card"
            key={module.number}
            style={{ "--reveal-delay": `${index * 100}ms` }}
          >
            <div className="bs-module-top">
              <span>{module.number}</span>
              <span className="bs-module-icon">{module.icon}</span>
            </div>

            <h3>{module.title}</h3>
            <p>{module.description}</p>

            <ul>
              {module.items.map((item) => (
                <li key={item}>
                  <span>✓</span> {item}
                </li>
              ))}
            </ul>

            <Link to="/features" className="bs-module-link">
              Explore Module <span>↗</span>
            </Link>
          </article>
        ))}
      </div>

      <div className="bs-modules-footer">
        <span>ONE PLATFORM. MULTIPLE BUSINESS ACTIVITIES.</span>
        <Link to="/features">Explore All Features →</Link>
      </div>

    </section>
  );
}

export default Modules;
