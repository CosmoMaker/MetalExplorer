import MetalHeader from '../MetalHeader';

export default function MetalHeaderExample() {
  return (
    <div className="space-y-4">
      <MetalHeader title="METAL" />
      <MetalHeader title="Heavy Metal" showBack={true} />
    </div>
  );
}
