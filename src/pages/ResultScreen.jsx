import { Trophy, Skull, RotateCcw } from "lucide-react";
import { Button } from "../components/Button";
import { PokemonSprite } from "../components/PokemonSprite";

export function ResultScreen({ phase, boss, round, aliveCount, onRestart }) {
  const isVictory = phase === "victory";
  const bossName = boss.name.replace(/-/g, " ");

  return (
    <div>
      <div>
        <div>
          {isVictory ? (
            <Trophy />
          ) : (
            <Skull />
          )}
        </div>

        <h1>
          {isVictory ? "Vitória!" : "Derrota"}
        </h1>

        <p>
          {isVictory
            ? `Você derrotou ${bossName}!`
            : `${bossName} venceu a Raid.`}
        </p>

        {/* Sprite 3D do Boss (sem pixelated) */}
        <div>
          <PokemonSprite
            pokemon={boss}
            pixelated={false}
          />
        </div>

        <div>
          <div>
            <span>
              Rodadas
            </span>
            <span>
              {round}
            </span>
          </div>
          <div>
            <span>
              Sobreviventes
            </span>
            <span>
              {aliveCount}/5
            </span>
          </div>
        </div>

        <Button
          icon={RotateCcw}
          OnClick={onRestart}
          Text="JOGAR NOVAMENTE"
        />
      </div>
    </div>
  );
}
