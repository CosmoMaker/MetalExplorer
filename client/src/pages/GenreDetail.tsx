import { useRoute } from "wouter";
import MetalHeader from "@/components/MetalHeader";
import MetalFooter from "@/components/MetalFooter";
import SubcategoryButton from "@/components/SubcategoryButton";
import { genres } from "@/data/genres";

export default function GenreDetail() {
  const [, params] = useRoute("/genre/:slug");
  const genre = genres.find((g) => g.slug === params?.slug);

  if (!genre) {
    return (
      <div className="flex flex-col h-screen bg-background">
        <MetalHeader title="Not Found" showBack />
        <main className="flex-1 flex items-center justify-center">
          <p className="text-muted-foreground">Genre not found</p>
        </main>
        <MetalFooter />
      </div>
    );
  }

  return (
    <div className="flex flex-col h-screen bg-background">
      <MetalHeader title={`${genre.name} Metal`} showBack />
      
      <main className="flex-1 overflow-y-auto p-4">
        <div className="max-w-md mx-auto space-y-6">
          {/* Description */}
          <section>
            <p className="text-foreground leading-relaxed">
              {genre.description}
            </p>
          </section>

          {/* Characteristics */}
          <section>
            <h2 className="text-xl font-semibold text-foreground mb-3">
              Key Characteristics
            </h2>
            <ul className="space-y-2">
              {genre.characteristics.map((char, index) => (
                <li
                  key={index}
                  className="text-foreground flex items-start gap-2"
                >
                  <span className="text-primary mt-1">•</span>
                  <span>{char}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Subcategories if available */}
          {genre.subcategories && genre.subcategories.length > 0 && (
            <section>
              <h2 className="text-xl font-semibold text-foreground mb-3">
                Sub-Categories
              </h2>
              <div className="space-y-3">
                {genre.subcategories.map((subcategory) => (
                  <SubcategoryButton
                    key={subcategory.name}
                    name={subcategory.name}
                    description={subcategory.description}
                  />
                ))}
              </div>
            </section>
          )}

          {/* Notable Bands */}
          <section className="pb-4">
            <h2 className="text-xl font-semibold text-foreground mb-3">
              Notable Bands
            </h2>
            <div className="flex flex-wrap gap-2">
              {genre.notableBands.map((band) => (
                <span
                  key={band}
                  className="bg-card text-card-foreground px-3 py-1 rounded-full text-sm"
                  data-testid={`badge-band-${band.toLowerCase().replace(/\s+/g, '-')}`}
                >
                  {band}
                </span>
              ))}
            </div>
          </section>
        </div>
      </main>

      <MetalFooter />
    </div>
  );
}
