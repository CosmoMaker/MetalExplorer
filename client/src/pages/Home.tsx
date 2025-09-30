import MetalHeader from "@/components/MetalHeader";
import MetalFooter from "@/components/MetalFooter";
import GenreCard from "@/components/GenreCard";
import { genres } from "@/data/genres";

export default function Home() {
  return (
    <div className="flex flex-col h-screen bg-background">
      <MetalHeader title="METAL" />
      
      <main className="flex-1 overflow-y-auto p-4">
        <div className="grid grid-cols-2 gap-4 max-w-md mx-auto">
          {genres.map((genre) => (
            <GenreCard key={genre.slug} name={genre.name} slug={genre.slug} />
          ))}
        </div>
      </main>

      <MetalFooter />
    </div>
  );
}
