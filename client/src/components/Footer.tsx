import { Shield, BookOpen, Settings } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground p-4">
      <div className="flex justify-center items-center space-x-8">
        <button 
          className="p-2 hover-elevate active-elevate-2 rounded-md" 
          data-testid="button-shield"
          onClick={() => console.log('Shield clicked')}
        >
          <Shield size={24} />
        </button>
        <button 
          className="p-2 hover-elevate active-elevate-2 rounded-md" 
          data-testid="button-book"
          onClick={() => console.log('Book clicked')}
        >
          <BookOpen size={24} />
        </button>
        <button 
          className="p-2 hover-elevate active-elevate-2 rounded-md" 
          data-testid="button-settings"
          onClick={() => console.log('Settings clicked')}
        >
          <Settings size={24} />
        </button>
      </div>
    </footer>
  );
}