import Link from "next/link";

export default function HomePage() {
  return (
    <section>
      <h1>Welcome to devblog</h1>

      <p>Written by developers, for developers.</p>

      <Link href="/posts">Explore posts</Link>
    </section>
  );
}