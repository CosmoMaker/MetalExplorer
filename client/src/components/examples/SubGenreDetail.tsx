import SubGenreDetail from '../SubGenreDetail';

export default function SubGenreDetailExample() {
  return (
    <SubGenreDetail
      name="Heavy"
      description="Heavy metal is a genre of rock music that developed in the late 1960s and early 1970s. It is characterized by a thick, massive sound, distorted guitars, and aggressive vocals."
      characteristics={[
        "Powerful, distorted guitar riffs",
        "Strong, driving rhythm section",
        "Aggressive or operatic vocals",
        "Emphasis on guitar solos"
      ]}
      notableBands={["Black Sabbath", "Iron Maiden", "Judas Priest", "Deep Purple"]}
      onBack={() => console.log('Back clicked')}
    />
  );
}