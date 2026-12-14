import badgeStyles from "./Badge.module.css";
import type { ReactNode } from 'react';
export default function Badge({ children }: { children: ReactNode }) { return <span className={badgeStyles["category-badge"]}>{children}</span>; }
