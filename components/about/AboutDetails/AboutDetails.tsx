import aboutDetailsStyles from "./AboutDetails.module.css";
type AboutDetailsProps = {
  postsCount: number;
  authorsCount: number;
  categoriesCount: number;
};

export default function AboutDetails({
  postsCount,
  authorsCount,
  categoriesCount
}: AboutDetailsProps) {
  const statistics = [
    { value: postsCount, label: "posts published" },
    { value: authorsCount, label: "authors" },
    { value: categoriesCount, label: "topics" },
    { value: 2024, label: "founded" }
  ];

  return (
    <section className={aboutDetailsStyles["about-details"]}>
      <h2>More about us</h2>

      <div className={aboutDetailsStyles["statistics-grid"]}>
        {statistics.map(statistic => (
          <div
            key={statistic.label}
            className={aboutDetailsStyles["statistic-card"]}
          >
            <strong>{statistic.value}</strong>
            <span>{statistic.label}</span>
          </div>
        ))}
      </div>

      <p>
        Every post is reviewed by another team member
        before it goes live, and code samples are tested.
      </p>
    </section>
  );
}