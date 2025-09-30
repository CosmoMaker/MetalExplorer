interface SubcategoryButtonProps {
  name: string;
  description?: string;
}

export default function SubcategoryButton({ name, description }: SubcategoryButtonProps) {
  const handleClick = () => {
    console.log(`${name} subcategory clicked`);
  };

  return (
    <button
      onClick={handleClick}
      className="bg-card text-card-foreground rounded-lg p-4 text-center hover-elevate active-elevate-2 transition-all w-full"
      data-testid={`button-subcategory-${name.toLowerCase().replace(/\s+/g, '-')}`}
    >
      <span className="text-base font-medium block">{name}</span>
      {description && (
        <span className="text-sm text-muted-foreground block mt-1">{description}</span>
      )}
    </button>
  );
}
