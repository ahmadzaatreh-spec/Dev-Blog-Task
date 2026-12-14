import aboutStyles from "./About.module.css";
import type { ReactNode } from "react";

type AboutLayoutProps = {
  children: ReactNode;
};

export default function AboutLayout({
  children
}: AboutLayoutProps) {
  return (
    <section className={aboutStyles["about-page"]}>
      <header className={aboutStyles["about-banner"]}>
        <h1>About devblog</h1>
        <p>Written by developers, for developers.</p>
      </header>

      <div className={aboutStyles["about-container"]}>
        {children}
      </div>
    </section>
  );
}