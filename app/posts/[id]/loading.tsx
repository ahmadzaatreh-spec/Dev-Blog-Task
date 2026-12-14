import detailsStyles from "./Details.module.css";
import feedbackStyles from "@/components/shared/RouteError/Feedback.module.css";
export default function Loading() { return <section className={detailsStyles["post-details-page"]} aria-busy="true"><p role="status">Loading post…</p><div className={[detailsStyles["post-details-cover"], feedbackStyles["skeleton"]].join(" ")}/><div className={[feedbackStyles["skeleton"], feedbackStyles["skeleton-line"]].join(" ")}/></section>; }
