import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';

interface SubGenreDetailProps {
  name: string;
  description: string;
  characteristics: string[];
  notableBands: string[];
  onBack?: () => void;
}

export default function SubGenreDetail({ 
  name, 
  description, 
  characteristics, 
  notableBands, 
  onBack 
}: SubGenreDetailProps) {
  return (
    <div className="bg-background text-foreground min-h-screen">
      <div className="p-4">
        <Button 
          variant="ghost" 
          onClick={onBack}
          className="mb-4 p-2"
          data-testid="button-back"
        >
          <ArrowLeft size={20} className="mr-2" />
          Back
        </Button>
        
        <h1 className="text-3xl font-bold mb-6 text-center" data-testid={`text-genre-title-${name.toLowerCase()}`}>
          {name} Metal
        </h1>
        
        <div className="space-y-6">
          <section>
            <h2 className="text-xl font-semibold mb-3 text-muted-foreground">Description</h2>
            <p className="text-foreground leading-relaxed" data-testid="text-description">
              {description}
            </p>
          </section>
          
          <section>
            <h2 className="text-xl font-semibold mb-3 text-muted-foreground">Key Characteristics</h2>
            <ul className="space-y-2">
              {characteristics.map((char, index) => (
                <li key={index} className="text-foreground flex items-start" data-testid={`text-characteristic-${index}`}>
                  <span className="text-primary mr-2">•</span>
                  {char}
                </li>
              ))}
            </ul>
          </section>
          
          <section>
            <h2 className="text-xl font-semibold mb-3 text-muted-foreground">Notable Bands</h2>
            <div className="flex flex-wrap gap-2">
              {notableBands.map((band, index) => (
                <span 
                  key={index} 
                  className="bg-card text-card-foreground px-3 py-1 rounded-md text-sm"
                  data-testid={`text-band-${index}`}
                >
                  {band}
                </span>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}