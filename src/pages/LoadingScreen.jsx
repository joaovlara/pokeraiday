import { Loader2 } from "lucide-react";

export function LoadingScreen({ message = "Sorteando boss e equipe..." }) {
  return (
    <div className="page-shell max-w-md items-center justify-center gap-3 px-4 text-center">
      <Loader2 className="h-10 w-10 animate-spin text-hp-warn" />
      <p className="font-display text-xs font-bold uppercase tracking-widest text-text-secondary">
        {message}
      </p>
    </div>
  );
}