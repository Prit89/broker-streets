import React from "react";
import "./ContactInfoCards.css";

const contactItems = [
  {
    icon: "✉",
    label: "EMAIL US",
    title: "Send us an Email",
    description:
      "For product information, support and general business enquiries, reach out to us.",
    link: "mailto:info@brokerstreets.com",
    linkText: "info@brokerstreets.com ↗",
    external: false,
  },
  {
    icon: "☏",
    label: "CHAT WITH US",
    title: "WhatsApp",
    description:
      "Have a quick question? Connect with our team directly through WhatsApp.",
    link: "https://wa.me/919512722011",
    linkText: "Chat on WhatsApp ↗",
    external: true,
  },
  {
    icon: "⌖",
    label: "FIND US",
    title: "Our Office",
    description:
      "Visit our office to discuss your business requirements and learn more about Broker Streets.",
    link: "https://maps.app.goo.gl/bfM26nnkDHdNK1Th8",
    linkText: "View on Google Maps ↗",
    external: true,
  },
];

const ContactInfoCards = () => {
  return (
    <div className="bs-contact-info-grid">
      {contactItems.map((item, index) => (
        <div
          className="bs-contact-info-card"
          key={item.title}
          style={{ animationDelay: `${index * 0.15}s` }}
        >
          <div className="bs-info-icon">{item.icon}</div>

          <span>{item.label}</span>

          <h3>{item.title}</h3>

          <p>{item.description}</p>

          <a
            href={item.link}
            target={item.external ? "_blank" : undefined}
            rel={item.external ? "noopener noreferrer" : undefined}
          >
            {item.linkText}
          </a>
        </div>
      ))}
    </div>
  );
};

export default ContactInfoCards;