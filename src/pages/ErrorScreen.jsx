import { AlertTriangle, RotateCcw } from "lucide-react";
import { Button } from "../components/Button";

export function ErrorScreen({ message, onRetry }) {
  return (
    <div
      className="relative flex items-center justify-center w-full min-h-dvh px-5 py-8 overflow-hidden bg-preto-950"
      style={{
        background:
          "radial-gradient(circle at 50% 0%, color-mix(in srgb, var(--color-vermelho-500) 14%, transparent) 0%, transparent 45%), var(--color-preto-950)",
      }}
    >
      <div className="flex flex-col items-center w-full max-w-sm p-6 sm:p-8 rounded-2xl text-center border border-vermelho-500/25 bg-preto-900/90 shadow-[0_8px_32px_color-mix(in_srgb,var(--color-black)_50%,transparent)]">
        <div
          className="flex items-center justify-center w-20 h-20 sm:w-24 sm:h-24 rounded-full mb-5 border border-vermelho-500/30"
          style={{
            background:
              "radial-gradient(circle, color-mix(in srgb, var(--color-vermelho-500) 12%, transparent) 0%, transparent 72%)",
          }}
        >
          <div className="flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16 rounded-full border-[1.5px] border-vermelho-500/60 bg-vermelho-500/10 text-vermelho-500 shadow-[0_0_24px_color-mix(in_srgb,var(--color-vermelho-500)_22%,transparent)]">
            <AlertTriangle className="w-7 h-7 sm:w-8 sm:h-8" />
          </div>
        </div>

        <p className="text-sm sm:text-base text-cinza-100 leading-relaxed mb-6">
          {message}
        </p>

        <Button
          icon={RotateCcw}
          onClick={onRetry}
          Text="TENTAR NOVAMENTE"
          Class="button-default button-primary"
        />
      </div>
    </div>
  );
}
