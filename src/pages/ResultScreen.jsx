import { Trophy, Skull, RotateCcw } from "lucide-react";
import { Button } from "../components/Button";
import { PokemonSprite } from "../components/PokemonSprite";

export function ResultScreen({ phase, boss, round, aliveCount, onRestart }) {
  const isVictory = phase === "victory";
  const bossName = boss.name.replace(/-/g, " ");

  return (
    <div
      className={`result-screen ${
        isVictory ? "result-screen--victory" : "result-screen--defeat"
      }`}
    >
      <div className="result-card">
        <div className="result-icon-outer">
          <div className="result-icon-inner">
            {isVictory ? (
              <Trophy className="w-8 h-8 sm:w-9 sm:h-9" />
            ) : (
              <Skull className="w-8 h-8 sm:w-9 sm:h-9" />
            )}
          </div>
        </div>

        <h1 className="result-title">
          {isVictory ? "Vitória!" : "Derrota"}
        </h1>

        <p className="result-subtitle">
          {isVictory ? (
            <>
              Você derrotou <strong>{bossName}</strong>!
            </>
          ) : (
            <>
              <strong>{bossName}</strong> venceu a Raid.
            </>
          )}
        </p>

        {/* Sprite do Boss */}
        <div className="result-stage">
          <div className="result-stage-glow" />
          <div className="result-pedestal">
            <div className="result-pedestal-inner" />
          </div>
          <div className="result-sprite-wrap">
            <PokemonSprite
              pokemon={boss}
              pixelated={false}
              className={`result-sprite ${
                isVictory ? "result-sprite--defeated" : ""
              }`}
            />
          </div>
        </div>

        <div className="result-stats">
          <div className="result-stat">
            <span className="result-stat-label">Rodadas</span>
            <span className="result-stat-value">{round}</span>
          </div>
          <div className="result-stat">
            <span className="result-stat-label">Sobreviventes</span>
            <span className="result-stat-value">{aliveCount}/5</span>
          </div>
        </div>

        <Button
          icon={RotateCcw}
          onClick={onRestart}
          text="JOGAR NOVAMENTE"
          className="button-default button-primary"
        />
      </div>
    </div>
  );
}