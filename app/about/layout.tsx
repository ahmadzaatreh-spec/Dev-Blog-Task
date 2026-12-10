import type { ReactNode } from "react";

type AboutLayoutProps = {
  children: ReactNode;
};

export default function AboutLayout({
  children
}: AboutLayoutProps) {
  return (
    <section className="about-page">
      <header className="about-banner">
        <h1>About devblog</h1>
        <p>Written by developers, for developers.</p>
      </header>

      <div className="about-container">
        {children}
      </div>
    </section>
  );
}