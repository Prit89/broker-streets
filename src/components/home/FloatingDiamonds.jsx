
import React from "react";
import "./FloatingDiamonds.css";

function FloatingDiamonds() {
  return (
    <div className="bs-diamond-background" aria-hidden="true">
      <span className="bs-floating-diamond diamond-one" />
      <span className="bs-floating-diamond diamond-two" />
      <span className="bs-floating-diamond diamond-three" />
      <span className="bs-floating-diamond diamond-four" />
      <span className="bs-floating-diamond diamond-five" />
      <span className="bs-floating-diamond diamond-six" />

      <span className="bs-diamond-sparkle sparkle-one">✦</span>
      <span className="bs-diamond-sparkle sparkle-two">✧</span>
      <span className="bs-diamond-sparkle sparkle-three">✦</span>
      <span className="bs-diamond-sparkle sparkle-four">✧</span>
    </div>
  );
}

export default FloatingDiamonds;
