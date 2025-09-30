import SubcategoryButton from '../SubcategoryButton';

export default function SubcategoryButtonExample() {
  return (
    <div className="flex flex-col gap-3 p-4 bg-background">
      <SubcategoryButton name="Heavy Metal (Classic)" />
      <SubcategoryButton 
        name="New Wave British Heavy Metal" 
        description="NWOBHM movement"
      />
      <SubcategoryButton name="Speed Metal" />
    </div>
  );
}
