
import React from "react";
import "./CustomProcess.css";

const steps = [
  {
    number: "01",
    title: "Understand",
    text: "We start by learning about your business, your goals and your specific requirements."
  },
  {
    number: "02",
    title: "Explore",
    text: "Together, we explore possible solutions that align with your business needs."
  },
  {
    number: "03",
    title: "Move Forward",
    text: "Get guidance on the next steps towards a solution that works for your business."
  }
];

function CustomProcess() {
  return (
    <section className="custom-process">

      <div className="process-heading">

        <h2>
          From your requirements
          <span> to the right direction.</span>
        </h2>

        <p>
          A straightforward approach to understanding your
          business and exploring suitable solutions.
        </p>

      </div>

      <div className="process-grid">

        {steps.map((step, index) => (
          <article className="process-item" key={step.number}>

            <div className="process-number">
              {step.number}
            </div>

            {index !== steps.length - 1 && (
              <div className="process-connector"></div>
            )}

            <h3>{step.title}</h3>
            <p>{step.text}</p>

          </article>
        ))}

      </div>

    </section>
  );
}

export default CustomProcess;
