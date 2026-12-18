import { Trophy, Skull, RotateCcw } from "lucide-react";

export function ResultScreen({ phase, boss, round, aliveCount, onRestart }) {
  const isVictory = phase === "victory";
  const bossName = boss.name.replace(/-/g, " ");

  return (
    <div className="page-shell max-w-md items-center justify-center px-5 py-8 text-center">
      <div className="solid-card flex w-full flex-col items-center p-6">
        <div
          className={`mb-4 flex h-16 w-16 items-center justify-center rounded-full ${
            isVictory ? "result-icon-victory" : "result-icon-defeat"
          }`}
        >
          {isVictory ? (
            <Trophy className="h-8 w-8" />
          ) : (
            <Skull className="h-8 w-8" />
          )}
        </div>

        <h1 className="font-display text-3xl font-black uppercase tracking-tight text-white">
          {isVictory ? "Vitória!" : "Derrota"}
        </h1>

        <p className="mt-2 text-sm text-neutral-400">
          {isVictory
            ? `Você derrotou ${bossName}!`
            : `${bossName} venceu a Raid.`}
        </p>

        {/* Sprite 3D do Boss (sem pixelated) */}
        <div className="my-5 flex h-36 w-36 items-center justify-center">
          <img
            src={boss.sprite || boss.officialArtwork}
            alt={boss.name}
            className={`max-h-full max-w-full object-contain ${
              isVictory ? "opacity-40 grayscale" : ""
            }`}
          />
        </div>

        <div className="grid w-full grid-cols-2 gap-3 border-t border-[var(--border-subtle)] pt-4 text-center">
          <div>
            <span className="block text-[10px] uppercase tracking-wider text-neutral-500">
              Rodadas
            </span>
            <span className="text-base font-bold tabular-nums text-white">
              {round}
            </span>
          </div>
          <div>
            <span className="block text-[10px] uppercase tracking-wider text-neutral-500">
              Sobreviventes
            </span>
            <span className="text-base font-bold tabular-nums text-white">
              {aliveCount}/5
            </span>
          </div>
        </div>

        <button
          type="button"
          onClick={onRestart}
          className="solid-btn solid-btn-danger mt-6 flex w-full items-center justify-center gap-2 py-3.5 text-sm"
        >
          <RotateCcw className="h-4 w-4" />
          JOGAR NOVAMENTE
        </button>
      </div>
    </div>
  );
}
