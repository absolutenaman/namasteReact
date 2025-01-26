import React from "react";
import "../components/shimmerUI.css";
const ShimmerUi = () => {
  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        gap: "1em",
        justifyContent: "space-between",
        marginTop:20,
      }}
    >
      <div className="card">
        <div className="card__image"></div>
        <div className="card__content">
          <h2></h2>
          <p></p>
        </div>
      </div>
      <div className="card">
        <div className="card__image"></div>
        <div className="card__content">
          <h2></h2>
          <p></p>
        </div>
      </div>
      <div className="card">
        <div className="card__image"></div>
        <div className="card__content">
          <h2></h2>
          <p></p>
        </div>
      </div>
      <div className="card">
        <div className="card__image"></div>
        <div className="card__content">
          <h2></h2>
          <p></p>
        </div>
      </div>
    </div>
  );
};

export default ShimmerUi;
