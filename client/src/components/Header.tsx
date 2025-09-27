interface HeaderProps {
  title?: string;
}

export default function Header({ title = "METAL" }: HeaderProps) {
  return (
    <header className="bg-primary text-primary-foreground p-4 text-center">
      <h1 className="text-2xl font-bold tracking-wider" data-testid="text-app-title">
        {title}
      </h1>
    </header>
  );
}