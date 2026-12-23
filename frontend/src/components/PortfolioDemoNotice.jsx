import React from 'react';
import '../css/PortfolioDemoNotice.css';

export default function PortfolioDemoNotice() {
  return (
    <div className="portfolio-demo-notice" role="note" aria-label="Portfolio demo notice">
      <span className="portfolio-demo-badge">
        <svg
          className="portfolio-demo-icon"
          viewBox="0 0 16 16"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <path
            d="M4.5 7V5.25C4.5 3.317 6.067 1.75 8 1.75C9.933 1.75 11.5 3.317 11.5 5.25V7"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <rect
            x="3"
            y="7"
            width="10"
            height="7"
            rx="2"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <circle cx="8" cy="10.5" r="1" fill="currentColor" />
        </svg>
        Portfolio Demo
      </span>
      <p className="portfolio-demo-text">
        This is a demo page for portfolio showcase purposes only. The real system is inaccessible to the public for security purposes.
      </p>
    </div>
  );
}
