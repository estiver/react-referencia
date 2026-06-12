interface ConceptCardProps {
  area: string;
  title: string;
  description: string;
}

export function ConceptCard({ area, title, description }: ConceptCardProps) {
  return (
    <article className="concept-card">
      <span>{area}</span>
      <h3>{title}</h3>
      <p>{description}</p>
    </article>
  );
}
