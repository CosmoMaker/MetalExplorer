import { useLocation } from "wouter";

interface GenreCardProps {
  name: string;
  slug: string;
}

export default function GenreCard({ name, slug }: GenreCardProps) {
  const [, setLocation] = useLocation();

  return (
    <button
      onClick={() => setLocation(`/genre/${slug}`)}
      className="bg-card text-card-foreground rounded-lg p-6 text-center hover-elevate active-elevate-2 transition-all"
      data-testid={`button-genre-${slug}`}
    >
      <span className="text-lg font-medium">{name}</span>
    </button>
  );
}
