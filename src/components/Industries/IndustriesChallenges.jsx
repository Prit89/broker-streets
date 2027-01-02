
import React from "react";
import { Link } from "react-router-dom";
import "./IndustriesChallenges.css";

function IndustriesChallenges() {
  const challenges = [
    {
      number: "01",
      title: "Traditional Record Keeping",
      description:
        "Business information spread across spreadsheets, notebooks and different records.",
    },
    {
      number: "02",
      title: "Disconnected Communication",
      description:
        "Deal updates and payment discussions scattered across multiple conversations.",
    },
    {
      number: "03",
      title: "Limited Financial Visibility",
      description:
        "Difficulty maintaining a clear overview of transactions, brokerage and outstanding payments.",
    },
  ];

  return (
    <section className="industries-challenges">

      <div className="industries-challenges-heading industry-reveal">
        <span className="industries-label">THE WAY FORWARD</span>

        <h2>
          Less scattered information.
          <br />
          <span>More organised business.</span>
        </h2>

        <p>
          Replace disconnected ways of managing financial
          activities with a more structured digital approach.
        </p>
      </div>

      <div className="industries-challenge-grid">
        {challenges.map((challenge) => (
          <div
            className="industry-challenge-card industry-reveal"
            key={challenge.number}
          >
            <span className="challenge-icon">
              {challenge.number}
            </span>

            <h3>{challenge.title}</h3>

            <p>{challenge.description}</p>
          </div>
        ))}
      </div>

      <div className="industries-solution industry-reveal">
        <div className="solution-mark">◇</div>

        <div className="solution-content">
          <span>THE BROKER STREETS APPROACH</span>

          <h3>
            Bring your business records into one organised workspace.
          </h3>
        </div>

        <Link to="/features" className="solution-link">
          Discover the Platform <span>↗</span>
        </Link>
      </div>

    </section>
  );
}

export default IndustriesChallenges;
