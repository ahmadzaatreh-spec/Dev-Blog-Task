import emptyStateStyles from "./EmptyState.module.css";
export default function EmptyState({ message }: { message: string }) { return <p className={emptyStateStyles["empty-posts"]} role="status">{message}</p>; }
