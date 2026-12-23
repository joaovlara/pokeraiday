import { Loader2 } from "lucide-react";

export function LoadingScreen({ message = "Sorteando boss e equipe..." }) {
  return (
    <div className="loading-screen">
      <div className="loading-icon-outer">
        <div className="loading-icon-inner">
          <Loader2 className="loading-spinner" />
        </div>
      </div>

      <p className="loading-message">{message}</p>
    </div>
  );
}