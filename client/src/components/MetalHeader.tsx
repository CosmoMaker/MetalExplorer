import { ArrowLeft } from "lucide-react";
import { useLocation } from "wouter";

interface MetalHeaderProps {
  title: string;
  showBack?: boolean;
}

export default function MetalHeader({ title, showBack = false }: MetalHeaderProps) {
  const [, setLocation] = useLocation();

  return (
    <header className="bg-primary text-primary-foreground py-4 px-4 flex items-center justify-center relative">
      {showBack && (
        <button
          onClick={() => setLocation("/")}
          className="absolute left-2 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-card text-card-foreground flex items-center justify-center hover-elevate active-elevate-2"
          data-testid="button-back"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
      )}
      <h1 className="text-3xl font-bold tracking-wide text-center" style={{ fontFamily: 'serif' }}>
        {title}
      </h1>
    </header>
  );
}
