const gradients = [
  "linear-gradient(120deg, #6366f1, #06b6d4)",
  "linear-gradient(120deg, #10b981, #3b82f6)",
  "linear-gradient(120deg, #f97316, #facc15)",
  "linear-gradient(120deg, #0ea5e9, #14b8a6)",
  "linear-gradient(120deg, #8b5cf6, #ec4899)",
  "linear-gradient(120deg, #f59e0b, #ef4444)"
];

export function formatDate(date: string): string {
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC"
  }).format(new Date(date));
}

export function getPostGradient(id: number): string {
  return gradients[(id - 1) % gradients.length];
}