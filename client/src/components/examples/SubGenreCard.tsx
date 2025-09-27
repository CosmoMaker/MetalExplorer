import SubGenreCard from '../SubGenreCard';

export default function SubGenreCardExample() {
  return (
    <div className="grid grid-cols-2 gap-4 p-4 bg-background">
      <SubGenreCard 
        name="Heavy" 
        onClick={() => console.log('Heavy metal clicked')} 
      />
      <SubGenreCard 
        name="Death" 
        onClick={() => console.log('Death metal clicked')} 
      />
    </div>
  );
}