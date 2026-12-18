import { Info, CheckCircle2 } from "lucide-react";
import { organizationStatus } from "@/data/organization";

export function StatusBanner() {
  if (organizationStatus.isVerified) {
    return (
      <div className="bg-brand-green text-white text-xs py-2 px-4 border-b border-white/10">
        <div className="max-w-7xl mx-auto flex items-center justify-center gap-2 text-center">
          <CheckCircle2 className="w-3.5 h-3.5 text-brand-gold shrink-0" />
          <span>{organizationStatus.label}</span>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-brand-navy text-white/90 text-xs py-2 px-4 border-b border-white/10">
      <div className="max-w-7xl mx-auto flex items-center justify-center gap-2 text-center">
        <Info className="w-3.5 h-3.5 text-brand-gold shrink-0" />
        <span>
          <strong className="font-semibold text-brand-gold">Status:</strong>{" "}
          {organizationStatus.label}
        </span>
      </div>
    </div>
  );
}
