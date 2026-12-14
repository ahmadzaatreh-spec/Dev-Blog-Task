"use client";

import aboutDetailsToggleStyles from "./AboutDetailsToggle.module.css";
import Button from "@/components/shared/Button/Button";

import { lazy, Suspense, useState } from "react";

const AboutDetails = lazy(() => import("../AboutDetails/AboutDetails"));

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
    <div className={aboutDetailsToggleStyles["about-details-toggle"]}>
      <div id="about-extra-details" hidden={!isOpen}>
        {isOpen && (
          <Suspense fallback={<p role="status">Loading details...</p>}>
            <AboutDetails {...props} />
          </Suspense>
        )}
      </div>

      <Button
        type="button"
        className={[aboutDetailsToggleStyles["details-toggle-button"], isOpen ? aboutDetailsToggleStyles["expanded"] : ""].join(" ")}
        aria-expanded={isOpen}
        aria-controls="about-extra-details"
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? "▴ Hide details" : "▾ View more details"}
      </Button>
    </div>
  );
}