import { Trophy, Skull, RotateCcw } from "lucide-react";

export function ResultScreen({ phase, boss, round, aliveCount, onRestart }) {
  const isVictory = phase === "victory";

  return (
    <div className="mx-auto flex min-h-screen max-w-md flex-col items-center justify-center px-4 text-center">
      <div
        className={`flex h-20 w-20 items-center justify-center rounded-full ring-4 ${
          isVictory
            ? "bg-yellow-400/20 text-yellow-400 ring-yellow-400/40"
            : "bg-rose-500/20 text-rose-500 ring-rose-500/40"
        }`}
      >
        {isVictory ? (
          <Trophy className="h-10 w-10" />
        ) : (
          <Skull className="h-10 w-10" />
        )}
      </div>

      <h1
        className={`mt-5 text-3xl font-extrabold tracking-tight ${
          isVictory ? "text-yellow-400" : "text-rose-500"
        }`}
      >
        {isVictory ? "Vitória na Raid!" : "Derrota!"}
      </h1>

      <p className="mt-2 text-sm text-slate-300">
        {isVictory ? (
          <>
            Sua equipe derrotou{" "}
            <strong className="capitalize text-white">
              {boss.name.replace(/-/g, " ")}
            </strong>{" "}
            (Nv.{boss.level}).
          </>
        ) : (
          <>
            <strong className="capitalize text-white">
              {boss.name.replace(/-/g, " ")}
            </strong>{" "}
            (Nv.{boss.level}) resistiu com{" "}
            <strong className="font-mono text-rose-400">{boss.currentHp}</strong>{" "}
            HP restante.
          </>
        )}
      </p>

      <div className="mt-6 grid w-full grid-cols-2 gap-3">
        <div className="rounded-xl border border-slate-700 bg-slate-800/80 p-3">
          <span className="block text-[11px] uppercase tracking-wider text-slate-400">
            Rodadas
          </span>
          <span className="mt-1 block font-mono text-2xl font-bold tabular-nums text-white">
            {round}
          </span>
        </div>

        <div className="rounded-xl border border-slate-700 bg-slate-800/80 p-3">
          <span className="block text-[11px] uppercase tracking-wider text-slate-400">
            Sobreviventes
          </span>
          <span className="mt-1 block font-mono text-2xl font-bold tabular-nums text-white">
            {aliveCount}/5
          </span>
        </div>
      </div>

      <button
        type="button"
        onClick={onRestart}
        className="mt-6 flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-yellow-400 px-6 text-sm font-bold text-slate-950 shadow-lg transition hover:bg-yellow-300 active:scale-95"
      >
        <RotateCcw className="h-4 w-4" />
        Jogar Nova Raid
      </button>
    </div>
  );
}