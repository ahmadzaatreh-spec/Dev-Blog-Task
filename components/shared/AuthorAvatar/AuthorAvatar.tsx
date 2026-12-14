import authorAvatarStyles from "./AuthorAvatar.module.css";
import type { Author } from "@/lib/types";

type AuthorAvatarProps = {
  author: Author;
};

const authorColors: Record<number, string> = {
  1: "#4f46e5",
  2: "#0ea5e9",
  3: "#f59e0b",
  4: "#10b981"
};

export default function AuthorAvatar({
  author
}: AuthorAvatarProps) {
  const initials = author.name
    .split(" ")
    .map(name => name[0])
    .join("")
    .toUpperCase();

  return (
    <span data-avatar
      className={authorAvatarStyles["author-avatar"]}
      style={{
        backgroundColor: authorColors[author.id] ?? "#64748b"
      }}
      aria-hidden="true"
    >
      {initials}
    </span>
  );
}