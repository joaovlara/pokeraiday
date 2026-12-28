import { ArrowLeft } from "lucide-react";
import { TYPE_CHART } from "@utils/typeChart";
import { typeMap } from "@utils/typeMap";
import { TypeIcon } from "@components/TypeIcon";
import { TypeBadge } from "@components/TypeBadge";

const TYPE_LABELS = {
  steel: "Aço",
  water: "Água",
  dragon: "Dragão",
  electric: "Elétrico",
  fairy: "Fada",
  ghost: "Fantasma",
  fire: "Fogo",
  ice: "Gelo",
  bug: "Inseto",
  fighting: "Lutador",
  normal: "Normal",
  rock: "Pedra",
  grass: "Planta",
  psychic: "Psíquico",
  dark: "Sombrio",
  ground: "Terra",
  poison: "Venenoso",
  flying: "Voador",
};

const sortByPtLabel = (a, b) =>
  TYPE_LABELS[a].localeCompare(TYPE_LABELS[b], "pt-BR");

const TYPE_KEYS = Object.keys(TYPE_CHART).sort(sortByPtLabel);

const TYPE_ROWS = TYPE_KEYS.map((type) => {
  const advantages = Object.entries(TYPE_CHART[type] || {})
    .filter(([, multiplier]) => multiplier === 2)
    .map(([defender]) => defender)
    .sort(sortByPtLabel);

  const disadvantages = TYPE_KEYS.filter(
    (attacker) => TYPE_CHART[attacker]?.[type] === 2,
  );

  return {
    type,
    color: typeMap[type]?.color,
    advantages,
    disadvantages,
  };
});

export const TypeChartScreen = ({ onBack }) => {
  return (
    <section className="type-chart-screen">
      <div className="type-chart-top">
        <button type="button" onClick={onBack} className="type-chart-back-btn">
          <ArrowLeft className="w-5 h-5" aria-hidden="true" />
          <span>Voltar</span>
        </button>

        <header className="type-chart-intro">
          <span className="type-chart-eyebrow">Guia de Batalha</span>
          <h1 className="type-chart-title">Tabela de Tipos</h1>
          <p className="type-chart-subtitle">
            <span>Vantagem: causa 2x</span>
            <span aria-hidden="true">•</span>
            <span>Desvantagem: recebe 2x</span>
          </p>
        </header>
      </div>

      <div
        className="type-chart-card"
        role="table"
        aria-label="Tabela de tipos Pokémon"
      >
        {/* Cabeçalho fixo ao rolar */}
        <div className="type-chart-header" role="row">
          <div className="type-chart-col-heading" role="columnheader">
            Tipo
          </div>
          <div className="type-chart-col-heading" role="columnheader">
            Vantagem
          </div>
          <div className="type-chart-col-heading" role="columnheader">
            Desvantagem
          </div>
        </div>

        {/* Linhas */}
        <div className="type-chart-body" role="rowgroup">
          {TYPE_ROWS.map(({ type, color, advantages, disadvantages }) => (
            <div
              key={type}
              className="type-chart-row"
              role="row"
              style={{ "--row-type-color": color }}
            >
              {/* Coluna: Tipo */}
              <div
                className="type-chart-cell type-chart-cell--type"
                role="cell"
              >
                <TypeBadge type={type} size="lg" />
              </div>

              {/* Coluna: Vantagem (causa 2x) */}
              <div className="type-chart-cell type-chart-icons" role="cell">
                {advantages.length > 0 ? (
                  advantages.map((targetType) => (
                    <span key={targetType} title={TYPE_LABELS[targetType]}>
                      <TypeIcon type={targetType} size="md" />
                    </span>
                  ))
                ) : (
                  <span
                    className="type-chart-empty"
                    aria-label="Nenhuma vantagem"
                  >
                    —
                  </span>
                )}
              </div>

              {/* Coluna: Desvantagem (recebe 2x) */}
              <div className="type-chart-cell type-chart-icons" role="cell">
                {disadvantages.map((attackerType) => (
                  <span key={attackerType} title={TYPE_LABELS[attackerType]}>
                    <TypeIcon type={attackerType} size="md" />
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
