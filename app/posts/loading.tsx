import postsStyles from "./Posts.module.css";
import postGridStyles from "@/components/posts/PostGrid/PostGrid.module.css";
import postCardStyles from "@/components/posts/PostCard/PostCard.module.css";
import feedbackStyles from "@/components/shared/RouteError/Feedback.module.css";
export default function Loading() { return <section className={postsStyles["posts-page"]} aria-busy="true"><h1 className={postsStyles["page-title"]}>Posts</h1><p role="status">Loading posts…</p><div className={postGridStyles["post-grid"]} aria-hidden="true">{Array.from({length:6}, (_, i) => <div key={i} className={postCardStyles["post-card"]}><div className={[postCardStyles["post-cover"], feedbackStyles["skeleton"]].join(" ")}/><div className={postCardStyles["post-content"]}><div className={[feedbackStyles["skeleton"], feedbackStyles["skeleton-line"]].join(" ")}/><div className={[feedbackStyles["skeleton"], feedbackStyles["skeleton-line"]].join(" ")}/></div></div>)}</div></section>; }
