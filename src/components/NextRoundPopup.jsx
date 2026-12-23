import { Hourglass } from "lucide-react";

export function NextRoundPopup({ round }) {
  return (
    <div className="next-round-overlay">
      <div className="next-round-popup">
        <div className="next-round-icon-outer">
          <div className="next-round-icon-inner">
            <Hourglass className="next-round-hourglass" />
          </div>
        </div>

        <p className="next-round-label">Próxima rodada</p>
        {round && <span className="next-round-sub">Rodada {round}</span>}
      </div>
    </div>
  );
}
