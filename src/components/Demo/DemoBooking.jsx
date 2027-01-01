
import React, { useEffect, useRef, useState } from "react";
import "./DemoBooking.css";

const CALENDLY_URL =
  "https://calendly.com/ranpriyahari/new-meeting-1";

const CALENDLY_SCRIPT =
  "https://assets.calendly.com/assets/external/widget.js";

// Load Calendly script only once
let calendlyScriptPromise = null;

function loadCalendlyScript() {
  if (window.Calendly) {
    return Promise.resolve(window.Calendly);
  }

  if (calendlyScriptPromise) {
    return calendlyScriptPromise;
  }

  calendlyScriptPromise = new Promise((resolve, reject) => {
    let script = document.querySelector(
      `script[src="${CALENDLY_SCRIPT}"]`
    );

    const handleLoad = () => {
      if (window.Calendly) {
        resolve(window.Calendly);
      } else {
        calendlyScriptPromise = null;
        reject(new Error("Calendly could not initialize."));
      }
    };

    const handleError = () => {
      calendlyScriptPromise = null;
      script?.remove();
      reject(new Error("Unable to load Calendly script."));
    };

    if (!script) {
      script = document.createElement("script");
      script.src = CALENDLY_SCRIPT;
      script.async = true;
    }

    script.addEventListener("load", handleLoad, { once: true });
    script.addEventListener("error", handleError, { once: true });

    if (!script.isConnected) {
      document.head.appendChild(script);
    }
  });

  return calendlyScriptPromise;
}

function DemoBooking({ customerDetails }) {
  const calendlyRef = useRef(null);

  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);
  const [isBooked, setIsBooked] = useState(false);
  const [retryCount, setRetryCount] = useState(0);

  const customerName = customerDetails?.name?.trim();
  const customerEmail = customerDetails?.email?.trim();

  const hasValidDetails = Boolean(
    customerName &&
    customerEmail &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customerEmail)
  );

  useEffect(() => {
    if (!hasValidDetails || !calendlyRef.current) {
      return;
    }

    let isCancelled = false;

    const initializeCalendly = async () => {
      setIsLoading(true);
      setHasError(false);
      setIsBooked(false);

      try {
        const calendly = await loadCalendlyScript();

        if (isCancelled || !calendlyRef.current) {
          return;
        }

        calendlyRef.current.innerHTML = "";

        calendly.initInlineWidget({
          url: CALENDLY_URL,
          parentElement: calendlyRef.current,
          prefill: {
            name: customerName,
            email: customerEmail,
          },
        });

        if (!isCancelled) {
          setIsLoading(false);
        }
      } catch (error) {
        console.error("Calendly loading error:", error);

        if (!isCancelled) {
          setHasError(true);
          setIsLoading(false);
        }
      }
    };

    initializeCalendly();

    // Listen for successful Calendly bookings
    const handleCalendlyMessage = (event) => {
      if (
        event.origin !== "https://calendly.com" ||
        event.data?.event !== "calendly.event_scheduled"
      ) {
        return;
      }

      setIsBooked(true);
    };

    window.addEventListener("message", handleCalendlyMessage);

    return () => {
      isCancelled = true;
      window.removeEventListener(
        "message",
        handleCalendlyMessage
      );

      if (calendlyRef.current) {
        calendlyRef.current.innerHTML = "";
      }
    };
  }, [hasValidDetails, customerName, customerEmail, retryCount]);

  const handleRetry = () => {
    setHasError(false);
    setRetryCount((count) => count + 1);
  };

  if (!hasValidDetails) {
    return (
      <section className="demo-booking" id="demo-booking">
        <div className="demo-booking-empty">
          <span className="demo-booking-label">
            NEXT STEP
          </span>

          <h2>Your Booking Is One Step Away</h2>

          <p>
            Complete the customer information form above
            with a valid name and email address to choose
            your demo time.
          </p>

          <a href="#demo-form" className="demo-booking-back">
            Go to Customer Form
          </a>
        </div>
      </section>
    );
  }

  return (
    <section className="demo-booking" id="demo-booking">
      <div className="demo-booking-container">

        <div className="demo-booking-header">
          <span className="demo-booking-label">
            SCHEDULE A MEETING
          </span>

          <h2>Choose Your Demo Time</h2>

          <p>
            Welcome, {customerName}. Select a convenient
            date and time for your personalized
            Broker Streets demonstration.
          </p>
        </div>

        <div className="demo-booking-summary">
          <div className="demo-summary-heading">
            <div>
              <span className="demo-summary-label">
                BOOKING FOR
              </span>
              <h3>{customerName}</h3>
            </div>

            <span className="demo-summary-status">
              Details Received
            </span>
          </div>

          <div className="demo-summary-details">
            <div>
              <span>Email Address</span>
              <p>{customerEmail}</p>
            </div>

            {customerDetails.businessName && (
              <div>
                <span>Business Name</span>
                <p>{customerDetails.businessName}</p>
              </div>
            )}

            {customerDetails.phone && (
              <div>
                <span>Phone Number</span>
                <p>{customerDetails.phone}</p>
              </div>
            )}

            {customerDetails.businessType && (
              <div>
                <span>Business Type</span>
                <p>{customerDetails.businessType}</p>
              </div>
            )}
          </div>
        </div>

        {isBooked && (
          <div className="demo-booking-success" role="status">
            <strong>Booking confirmed!</strong>
            <p>
              Calendly has reported that your meeting
              was successfully scheduled. Check your
              email for the booking confirmation.
            </p>
          </div>
        )}

        <div className="demo-calendar-card">
          <div className="demo-calendar-heading">
            <div>
              <h3>Available Demo Slots</h3>
              <p>Select your preferred date and time below.</p>
            </div>
          </div>

          {isLoading && !hasError && (
            <div className="demo-calendar-loading" role="status">
              <div className="demo-loader" />
              <p>Loading available booking times...</p>
            </div>
          )}

          {hasError && (
            <div className="demo-calendar-error" role="alert">
              <h3>Calendar Could Not Load</h3>
              <p>
                Please check your internet connection
                or open the Calendly booking page directly.
              </p>

              <div className="demo-calendar-actions">
                <button type="button" onClick={handleRetry}>
                  Try Again
                </button>

                <a
                  href={CALENDLY_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Open Calendly
                </a>
              </div>
            </div>
          )}

          <div
            ref={calendlyRef}
            className="demo-calendly-widget"
            aria-label="Calendly booking calendar"
          />
        </div>

        <p className="demo-booking-note">
          Your booking is managed securely through Calendly.
          You will receive a confirmation after scheduling.
        </p>

      </div>
    </section>
  );
}

export default DemoBooking;
