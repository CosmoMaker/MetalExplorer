import GenreCard from '../GenreCard';

export default function GenreCardExample() {
  return (
    <div className="grid grid-cols-2 gap-4 p-4 bg-background">
      <GenreCard name="Heavy" slug="heavy" />
      <GenreCard name="Death" slug="death" />
      <GenreCard name="Thrash" slug="thrash" />
      <GenreCard name="Doom" slug="doom" />
    </div>
  );
}
