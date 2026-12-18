import { Trophy, Skull, RotateCcw } from "lucide-react";
import { Button } from "../components/Button";
import { PokemonSprite } from "../components/PokemonSprite";

export function ResultScreen({ phase, boss, round, aliveCount, onRestart }) {
  const isVictory = phase === "victory";
  const bossName = boss.name.replace(/-/g, " ");

  return (
    <div className="page-shell max-w-md items-center justify-center px-5 py-8 text-center sm:max-w-lg sm:py-10 lg:max-w-xl lg:py-12">
      <div className="solid-card flex w-full flex-col items-center p-6 sm:p-8 lg:p-10">
        <div
          className={`mb-4 flex h-16 w-16 items-center justify-center rounded-full sm:mb-5 sm:h-20 sm:w-20 lg:h-24 lg:w-24 ${
            isVictory ? "result-icon-victory" : "result-icon-defeat"
          }`}
        >
          {isVictory ? (
            <Trophy className="h-8 w-8 sm:h-10 sm:w-10 lg:h-12 lg:w-12" />
          ) : (
            <Skull className="h-8 w-8 sm:h-10 sm:w-10 lg:h-12 lg:w-12" />
          )}
        </div>

        <h1 className="font-display text-3xl font-black uppercase tracking-tight text-text-primary sm:text-4xl lg:text-5xl">
          {isVictory ? "Vitória!" : "Derrota"}
        </h1>

        <p className="mt-2 text-sm text-text-secondary sm:text-base lg:mt-3 lg:text-lg">
          {isVictory
            ? `Você derrotou ${bossName}!`
            : `${bossName} venceu a Raid.`}
        </p>

        {/* Sprite 3D do Boss (sem pixelated) */}
        <div className="my-5 flex h-36 w-36 items-center justify-center sm:my-7 sm:h-44 sm:w-44 lg:my-8 lg:h-52 lg:w-52">
          <PokemonSprite
            pokemon={boss}
            pixelated={false}
            className={`max-h-full max-w-full ${
              isVictory ? "opacity-40 grayscale" : ""
            }`}
          />
        </div>

        <div className="grid w-full grid-cols-2 gap-4 border-t border-border-subtle pt-5 text-center sm:pt-6">
          <div>
            <span className="block text-[10px] uppercase tracking-wider text-text-muted sm:text-xs">
              Rodadas
            </span>
            <span className="mt-0.5 block text-lg font-bold tabular-nums text-text-primary sm:text-xl lg:text-2xl">
              {round}
            </span>
          </div>
          <div>
            <span className="block text-[10px] uppercase tracking-wider text-text-muted sm:text-xs">
              Sobreviventes
            </span>
            <span className="mt-0.5 block text-lg font-bold tabular-nums text-text-primary sm:text-xl lg:text-2xl">
              {aliveCount}/5
            </span>
          </div>
        </div>

        <Button
          icon={RotateCcw}
          OnClick={onRestart}
          Class="solid-btn-danger mt-6 w-full py-3.5 text-sm sm:mt-8 sm:py-4 sm:text-base lg:text-lg"
          Text="JOGAR NOVAMENTE"
        />
      </div>
    </div>
  );
}
