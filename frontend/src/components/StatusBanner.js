import React from "react";

function StatusBanner({ variant = "info", message }) {
  return (
    <div className={`status-banner status-banner--${variant}`}>
      <p>{message}</p>
    </div>
  );
}

export default StatusBanner;
