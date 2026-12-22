import { AlertTriangle, RotateCcw } from "lucide-react";
import { Button } from "../components/Button";

export function ErrorScreen({ message, onRetry }) {
  return (
    <div className="page-shell max-w-md items-center justify-center gap-4 px-4 text-center">
      <div className="solid-card flex w-full flex-col items-center gap-4 p-6">
        <div className="result-icon-defeat flex h-14 w-14 items-center justify-center rounded-full">
          <AlertTriangle className="h-7 w-7" />
        </div>
        <p className="max-w-sm text-sm text-text-secondary">{message}</p>
        <Button
          icon={RotateCcw}
          OnClick={onRetry}
          Class="solid-btn-danger px-6 py-3 text-sm"
          Text="TENTAR NOVAMENTE"
        />
      </div>
    </div>
  );
}
