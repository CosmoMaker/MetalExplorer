import { Triangle, BookOpen, Settings } from "lucide-react";

export default function MetalFooter() {
  return (
    <footer className="bg-primary text-primary-foreground py-4 px-4 flex items-center justify-around">
      <button 
        className="flex flex-col items-center gap-1 hover-elevate active-elevate-2 p-2 rounded-lg"
        data-testid="button-footer-pick"
      >
        <Triangle className="w-6 h-6" />
      </button>
      <button 
        className="flex flex-col items-center gap-1 hover-elevate active-elevate-2 p-2 rounded-lg"
        data-testid="button-footer-book"
      >
        <BookOpen className="w-6 h-6" />
      </button>
      <button 
        className="flex flex-col items-center gap-1 hover-elevate active-elevate-2 p-2 rounded-lg"
        data-testid="button-footer-settings"
      >
        <Settings className="w-6 h-6" />
      </button>
    </footer>
  );
}
