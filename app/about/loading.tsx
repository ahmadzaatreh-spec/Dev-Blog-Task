import feedbackStyles from "@/components/shared/RouteError/Feedback.module.css";
export default function Loading() { return <section className={feedbackStyles["route-state"]} aria-busy="true"><p role="status">Loading about page…</p><div className={[feedbackStyles["skeleton"], feedbackStyles["skeleton-line"]].join(" ")}/></section>; }
