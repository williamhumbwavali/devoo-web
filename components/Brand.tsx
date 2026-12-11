export function BrandMark({ className = "" }: { className?: string }) {
  return (
    <img src="/devoo-mark.png" alt="" className={`brand-mark ${className}`} />
  );
}

export default function Brand({ className = "" }: { className?: string }) {
  return <img src="/devoo-logo.png" alt="Devoo" className={`brand-logo ${className}`} />;
}
