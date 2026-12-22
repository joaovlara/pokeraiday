import { Loader2 } from "lucide-react";

export function LoadingScreen({ message = "Sorteando boss e equipe..." }) {
  return (
    <div>
      <Loader2 />
      <p>{message}</p>
    </div>
  );
}