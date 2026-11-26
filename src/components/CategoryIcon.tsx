import { Building2 } from 'lucide-react';

export function CategoryIcon({ svg }: { svg?: string | null }) {
  if (svg && svg.trim().startsWith('<svg')) {
    return (
      <span
        className="w-10 h-10 rounded-full bg-[#222222] text-[#ffce00] inline-flex items-center justify-center shrink-0 [&>svg]:w-5 [&>svg]:h-5"
        dangerouslySetInnerHTML={{ __html: svg }}
      />
    );
  }
  return (
    <span className="w-10 h-10 rounded-full bg-[#222222] text-[#ffce00] inline-flex items-center justify-center shrink-0">
      <Building2 size={20} />
    </span>
  );
}
