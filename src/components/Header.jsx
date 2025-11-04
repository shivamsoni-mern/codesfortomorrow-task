import React from "react";
import { useApp } from "../context/AppContext";

export default function Header() {
  const { toggleView, viewStyle } = useApp();

  return (
    <header className="bg-light py-3 border-bottom">
      <div className="container d-flex align-items-center justify-content-between">
        <div>
          <h2 className="mb-0">React / Angular Website (Demo)</h2>
          <small className="text-muted">Posts showcase — pagination & feedback</small>
        </div>

        <div className="d-flex align-items-center gap-2">
          <button
            className="btn btn-outline-primary me-2"
            onClick={toggleView}
            title="Toggle view"
          >
            View: {viewStyle === "card" ? "Card" : "Compact"}
          </button>

          {/* "We are Listening" opens modal via Bootstrap data attributes */}
          <button
            className="btn btn-danger"
            data-bs-toggle="modal"
            data-bs-target="#feedbackModal"
          >
            We are Listening
          </button>
        </div>
      </div>
    </header>
  );
}
