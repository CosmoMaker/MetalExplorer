import { Card } from '@/components/ui/card';

interface SubGenreCardProps {
  name: string;
  onClick?: () => void;
}

export default function SubGenreCard({ name, onClick }: SubGenreCardProps) {
  return (
    <Card 
      className="bg-card text-card-foreground p-6 cursor-pointer hover-elevate active-elevate-2 text-center min-h-[100px] flex items-center justify-center"
      onClick={onClick}
      data-testid={`card-genre-${name.toLowerCase().replace(' ', '-')}`}
    >
      <h3 className="text-lg font-medium">{name}</h3>
    </Card>
  );
}