"use client";

import { lazy, Suspense, useState } from "react";

const AboutDetails = lazy(() => import("./AboutDetails"));

type AboutDetailsToggleProps = {
  postsCount: number;
  authorsCount: number;
  categoriesCount: number;
};

export default function AboutDetailsToggle(
  props: AboutDetailsToggleProps
) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="about-details-toggle">
      <div id="about-extra-details" hidden={!isOpen}>
        {isOpen && (
          <Suspense fallback={<p role="status">Loading details...</p>}>
            <AboutDetails {...props} />
          </Suspense>
        )}
      </div>

      <button
        type="button"
        className={`details-toggle-button ${isOpen ? "expanded" : ""}`}
        aria-expanded={isOpen}
        aria-controls="about-extra-details"
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? "▴ Hide details" : "▾ View more details"}
      </button>
    </div>
  );
}