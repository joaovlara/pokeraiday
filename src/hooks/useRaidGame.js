import { useState, useEffect, useCallback } from "react";
import { fetchRaidEncounter } from "../services/pokeApi";
import { GAME_CONFIG } from "../utils/constants";
import { useBattleTimers } from "./useBattleTimers";
import { useBattleFeedback } from "./useBattleFeedback";
import { createLogEntry, formatName } from "@utils/battleLog";
import { resolvePlayerAttack, pickBossTarget, resolveBossAttack } from "@/utils/battleEngine";

export function useRaidGame() {
  
  // Fases: 'loading' | 'home' | 'draft' | 'battle' | 'victory' | 'defeat' | 'error'
  const [phase, setPhase] = useState("loading");
  const [error, setError] = useState(null);

  const [boss, setBoss] = useState(null);
  const [pool, setPool] = useState([]);
  const [selectedUids, setSelectedUids] = useState([]);

  const [team, setTeam] = useState([]);
  const [activePokemonUid, setActivePokemonUid] = useState(null);

  const [round, setRound] = useState(1);
  const [turn, setTurn] = useState("player");
  const [battleLog, setBattleLog] = useState([]);

  const { scheduleTimer, clearTimer, clearAllTimers } = useBattleTimers();
  const feedback = useBattleFeedback(scheduleTimer, clearTimer);

  const addLog = useCallback((message, type = "info") => {
    setBattleLog((prev) => [
      createLogEntry(message, type),
      ...prev.slice(0, 29),
    ]);
  }, []);

  const addLogs = useCallback(
    (entries) => {
      entries.forEach((entry) => addLog(entry.message, entry.type));
    },
    [addLog],
  );

  const startNewRaid = useCallback(async () => {
    clearAllTimers();
    feedback.resetFeedback();
    setPhase("loading");
    setError(null);
    setSelectedUids([]);
    setTeam([]);
    setActivePokemonUid(null);
    setRound(1);
    setTurn("player");
    setBattleLog([]);

    try {
      const encounter = await fetchRaidEncounter();
      setBoss(encounter.boss);
      setPool(encounter.pool);
      setPhase("home");
    } catch (err) {
      setError(err.message || "Falha ao carregar os dados da PokéAPI.");
      setPhase("error");
    }
  }, [clearAllTimers, feedback.resetFeedback]);

  useEffect(() => {
    startNewRaid();
  }, [startNewRaid]);

  const goToDraft = useCallback(() => setPhase("draft"), []);

  const toggleDraftSelection = useCallback((uid) => {
    setSelectedUids((prev) => {
      if (prev.includes(uid)) return prev.filter((id) => id !== uid);
      if (prev.length >= GAME_CONFIG.TEAM_SIZE) return prev;
      return [...prev, uid];
    });
  }, []);

  const confirmTeam = useCallback(() => {
    if (selectedUids.length !== GAME_CONFIG.TEAM_SIZE || !boss) return;

    const chosenTeam = pool
      .filter((p) => selectedUids.includes(p.uid))
      .map((p) => ({ ...p, hasActed: false }));

    feedback.clearRoundHit();
    setTeam(chosenTeam);
    setActivePokemonUid(chosenTeam[0].uid);
    setRound(1);
    setTurn("player");
    setPhase("battle");
    addLog(
      `A Raid começou! ${formatName(boss.name)} (Nv. ${boss.level}) apareceu!`,
      "boss",
    );
  }, [selectedUids, pool, boss, addLog, feedback.clearRoundHit]);

  const executeBossTurn = useCallback(
    (currentTeam, currentBoss, currentRound) => {
      setTurn("boss");
      feedback.clearRoundHit();

      const target = pickBossTarget(currentTeam);
      if (!target) {
        setPhase("defeat");
        return;
      }

      setActivePokemonUid(target.uid);

      scheduleTimer(
        "boss",
        () => {
          const outcome = resolveBossAttack(currentBoss, target, currentTeam);

          if (outcome.didHit) {
            feedback.markPokemonHit(target.uid);
          }

          addLogs(outcome.logs);
          setTeam(outcome.updatedTeam);

          if (outcome.isDefeat) {
            setPhase("defeat");
            addLog("Toda a sua equipe caiu! Derrota.", "faint");
            return;
          }

          const nextRound = currentRound + 1;
          setRound(nextRound);
          setActivePokemonUid(outcome.remainingAlive[0].uid);
          setTurn("player");
          addLog(`--- Rodada ${nextRound} ---`, "round");
        },
        900,
      );
    },
    [
      addLog,
      addLogs,
      scheduleTimer,
      feedback.markPokemonHit,
      feedback.clearRoundHit,
    ],
  );

  const attackBoss = useCallback(
    (pokemonUid, move) => {
      if (
        phase !== "battle" ||
        turn !== "player" ||
        !boss ||
        feedback.attackingPokemonUid
      ) {
        return;
      }

      const attacker = team.find((p) => p.uid === pokemonUid);
      if (!attacker || attacker.currentHp <= 0 || attacker.hasActed) return;

      feedback.startPlayerAttackAnimation(pokemonUid);

      const outcome = resolvePlayerAttack(attacker, boss, team, move);
      if (outcome.didHit) {
        feedback.triggerBossHit(700);
      }

      addLogs(outcome.logs);
      setBoss(outcome.updatedBoss);
      setTeam(outcome.updatedTeam);

      if (outcome.isVictory) {
        scheduleTimer(
          "attack",
          () => {
            feedback.stopPlayerAttackAnimation();
            setPhase("victory");
            addLog(
              `${formatName(boss.name)} foi derrotado! Vitória!`,
              "victory",
            );
          },
          500,
        );
        return;
      }

      scheduleTimer(
        "attack",
        () => {
          feedback.stopPlayerAttackAnimation();
          if (outcome.nextReady) {
            setActivePokemonUid(outcome.nextReady.uid);
          } else {
            setActivePokemonUid(null);
            executeBossTurn(outcome.updatedTeam, outcome.updatedBoss, round);
          }
        },
        500,
      );
    },
    [
      phase,
      turn,
      boss,
      team,
      round,
      addLog,
      addLogs,
      executeBossTurn,
      scheduleTimer,
      feedback,
    ],
  );

  const selectActivePokemon = useCallback(
    (uid) => {
      if (turn !== "player" || feedback.attackingPokemonUid) return;
      const target = team.find((p) => p.uid === uid);
      if (target && target.currentHp > 0 && !target.hasActed) {
        setActivePokemonUid(uid);
      }
    },
    [team, turn, feedback.attackingPokemonUid],
  );

  return {
    phase,
    error,
    boss,
    pool,
    selectedUids,
    team,
    activePokemon: team.find((p) => p.uid === activePokemonUid) || null,
    activePokemonUid,
    round,
    turn,
    battleLog,
    bossHit: feedback.bossHit,
    hitPokemonUid: feedback.hitPokemonUid,
    attackingPokemonUid: feedback.attackingPokemonUid,
    aliveCount: team.filter((p) => p.currentHp > 0).length,
    canConfirmTeam: selectedUids.length === GAME_CONFIG.TEAM_SIZE,
    startNewRaid,
    goToDraft,
    toggleDraftSelection,
    confirmTeam,
    selectActivePokemon,
    attackBoss,
  };
}
