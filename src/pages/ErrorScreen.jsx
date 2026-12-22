import { AlertTriangle, RotateCcw } from "lucide-react";
import { Button } from "../components/Button";

export function ErrorScreen({ message, onRetry }) {
  return (
    <div>
      <div>
        <div>
          <AlertTriangle />
        </div>
        <p>{message}</p>
        <Button
          icon={RotateCcw}
          OnClick={onRetry}
          Text="TENTAR NOVAMENTE"
        />
      </div>
    </div>
  );
}
