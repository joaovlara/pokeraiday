import { useState, useEffect, useCallback, useRef } from "react";
import { fetchRaidEncounter } from "../services/pokeApi";
import { calculateDamage, randomInt } from "../utils/battleMath";
import { GAME_CONFIG } from "../utils/constants";

function formatName(name) {
  return name.charAt(0).toUpperCase() + name.slice(1).replace(/-/g, " ");
}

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
  const [turn, setTurn] = useState("player"); // 'player' | 'boss'
  const [battleLog, setBattleLog] = useState([]);

  // Estados visuais rápidos para animações (screen shake / flash)
  const [bossHit, setBossHit] = useState(false);
  const [hitPokemonUid, setHitPokemonUid] = useState(null);
  const [attackingPokemonUid, setAttackingPokemonUid] = useState(null);

  // Evita que um setTimeout dispare após reiniciar a partida
  const bossTimeoutRef = useRef(null);
  const attackTimeoutRef = useRef(null);

  const clearBossTimer = () => {
    if (bossTimeoutRef.current) {
      clearTimeout(bossTimeoutRef.current);
      bossTimeoutRef.current = null;
    }
  };

  const clearAttackTimer = () => {
    if (attackTimeoutRef.current) {
      clearTimeout(attackTimeoutRef.current);
      attackTimeoutRef.current = null;
    }
  };

  const addLog = useCallback((message, type = "info") => {
    setBattleLog((prev) => [
      { id: `${Date.now()}-${Math.random()}`, message, type },
      ...prev.slice(0, 29), // mantém os últimos 30 registros
    ]);
  }, []);

  /**
   * Inicia ou reinicia uma nova Raid sorteando 1 Boss e 8 Pokémon.
   */
  const startNewRaid = useCallback(async () => {
    clearBossTimer();
    clearAttackTimer();
    setAttackingPokemonUid(null);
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
  }, []);

  useEffect(() => {
    startNewRaid();
    return () => {
      clearBossTimer();
      clearAttackTimer();
    };
  }, [startNewRaid]);

  /**
   * Avança da tela inicial (Home) para a tela de seleção (Draft).
   */
  const goToDraft = useCallback(() => {
    setPhase("draft");
  }, []);

  /**
   * Seleciona ou remove um Pokémon no Draft (máximo de 5).
   */
  const toggleDraftSelection = useCallback((uid) => {
    setSelectedUids((prev) => {
      if (prev.includes(uid)) {
        return prev.filter((id) => id !== uid);
      }
      if (prev.length >= GAME_CONFIG.TEAM_SIZE) {
        return prev;
      }
      return [...prev, uid];
    });
  }, []);

  /**
   * Confirma os 5 Pokémon escolhidos e inicia a batalha.
   */
  const confirmTeam = useCallback(() => {
    if (selectedUids.length !== GAME_CONFIG.TEAM_SIZE) return;

    const chosenTeam = pool
      .filter((p) => selectedUids.includes(p.uid))
      .map((p) => ({ ...p, hasActed: false }));

    setTeam(chosenTeam);
    setActivePokemonUid(chosenTeam[0].uid);
    setRound(1);
    setTurn("player");
    setPhase("battle");
    addLog(
      `A Raid começou! ${formatName(boss.name)} (Nv. ${boss.level}) apareceu!`,
      "boss"
    );
  }, [selectedUids, pool, boss, addLog]);

  /**
   * Executa o turno do Boss: ataca 1 Pokémon vivo aleatório e inicia a próxima rodada.
   */
  const executeBossTurn = useCallback(
    (currentTeam, currentBoss) => {
      setTurn("boss");
      const aliveTargets = currentTeam.filter((p) => p.currentHp > 0);
      if (aliveTargets.length === 0) {
        setPhase("defeat");
        return;
      }

      const target = aliveTargets[randomInt(0, aliveTargets.length - 1)];
      setActivePokemonUid(target.uid);
      bossTimeoutRef.current = setTimeout(() => {
        const bossMoves = Array.isArray(currentBoss.moves) ? currentBoss.moves : [];

        let appliedDamage = 0;
        if (bossMoves.length === 0) {
          addLog(`${formatName(currentBoss.name)} não possui golpe ofensivo!`, "miss");
        } else {
          const move = bossMoves[randomInt(0, bossMoves.length - 1)];
          const result = calculateDamage(currentBoss, target, move);

          if (!result.missed && !result.isStatus && result.multiplier !== 0) {
            setHitPokemonUid(target.uid);
            setTimeout(() => setHitPokemonUid(null), 700);
          }

          if (result.missed) {
            addLog(
              `${formatName(currentBoss.name)} usou ${formatName(move.name)}, mas errou!`,
              "miss"
            );
          } else if (result.multiplier === 0) {
            addLog(
              `${formatName(currentBoss.name)} usou ${formatName(move.name)}, mas não teve efeito!`,
              "miss"
            );
          } else if (result.isStatus) {
            addLog(
              `${formatName(currentBoss.name)} usou ${formatName(move.name)}, um golpe de status!`,
              "info"
            );
          } else {
            appliedDamage = Math.min(result.damage, target.currentHp);
            const critText = result.isCrit ? " Crítico!" : "";
            const effText = result.effectivenessText
              ? ` ${result.effectivenessText}`
              : "";
            addLog(
              `${formatName(currentBoss.name)} usou ${formatName(move.name)} em ${formatName(target.name)} (-${appliedDamage} HP).${critText}${effText}`,
              "boss"
            );
          }
        }

        const updatedTeam = currentTeam.map((p) => {
          if (p.uid !== target.uid) {
            return { ...p, hasActed: p.currentHp > 0 ? false : true };
          }
          const newHp = Math.max(0, p.currentHp - appliedDamage);
          if (newHp === 0 && p.currentHp > 0) {
            addLog(`${formatName(p.name)} foi derrotado!`, "faint");
          }
          return {
            ...p,
            currentHp: newHp,
            hasActed: newHp === 0,
          };
        });

        setTeam(updatedTeam);

        // Verifica derrota
        const remainingAlive = updatedTeam.filter((p) => p.currentHp > 0);
        if (remainingAlive.length === 0) {
          setPhase("defeat");
          addLog("Toda a sua equipe caiu! Derrota.", "faint");
          return;
        }

        // Prepara a próxima rodada
        setRound((prev) => prev + 1);
        setActivePokemonUid(remainingAlive[0].uid);
        setTurn("player");
        addLog(`--- Rodada ${round + 1} ---`, "round");
      }, 900);
    },
    [addLog, round]
  );

  /**
   * Executa o ataque de um Pokémon do jogador contra o Boss.
   */
  const attackBoss = useCallback(
    (pokemonUid, move) => {
      if (
        phase !== "battle" ||
        turn !== "player" ||
        !boss ||
        attackingPokemonUid
      ) {
        return;
      }

      const attacker = team.find((p) => p.uid === pokemonUid);
      if (!attacker || attacker.currentHp <= 0 || attacker.hasActed) return;

      setAttackingPokemonUid(pokemonUid);
      const result = calculateDamage(attacker, boss, move);
      const appliedDamage = Math.min(result.damage, boss.currentHp);
      const newBossHp = Math.max(0, boss.currentHp - appliedDamage);

      if (!result.missed && !result.isStatus && appliedDamage > 0) {
        setBossHit(true);
        setTimeout(() => setBossHit(false), 700);
      }

      if (result.missed) {
        addLog(
          `${formatName(attacker.name)} usou ${formatName(move.name)}, mas errou!`,
          "miss"
        );
      } else if (result.multiplier === 0) {
        addLog(
          `${formatName(attacker.name)} usou ${formatName(move.name)}, mas não teve efeito!`,
          "miss"
        );
      } else if (result.isStatus) {
        addLog(
          `${formatName(attacker.name)} usou ${formatName(move.name)}, um golpe de status!`,
          "info"
        );
      } else {
        const critText = result.isCrit ? " Crítico!" : "";
        const effText = result.effectivenessText
          ? ` ${result.effectivenessText}`
          : "";
        addLog(
          `${formatName(attacker.name)} usou ${formatName(move.name)} (-${appliedDamage} HP).${critText}${effText}`,
          "player"
        );
      }

      const updatedBoss = { ...boss, currentHp: newBossHp };
      setBoss(updatedBoss);

      const updatedTeam = team.map((p) =>
        p.uid === pokemonUid ? { ...p, hasActed: true } : p
      );
      setTeam(updatedTeam);

      // Verifica vitória imediata
      if (newBossHp === 0) {
        attackTimeoutRef.current = setTimeout(() => {
          attackTimeoutRef.current = null;
          setAttackingPokemonUid(null);
          setPhase("victory");
          addLog(`${formatName(boss.name)} foi derrotado! Vitória!`, "victory");
        }, 500);
        return;
      }

      // Verifica se ainda há Pokémon vivos que não atacaram nesta rodada
      const nextReady = updatedTeam.find((p) => p.currentHp > 0 && !p.hasActed);
      attackTimeoutRef.current = setTimeout(() => {
        attackTimeoutRef.current = null;
        setAttackingPokemonUid(null);
        if (nextReady) {
          setActivePokemonUid(nextReady.uid);
        } else {
          setActivePokemonUid(null);
          executeBossTurn(updatedTeam, updatedBoss);
        }
      }, 500);
    },
    [phase, turn, boss, team, addLog, executeBossTurn, attackingPokemonUid]
  );

  /**
   * Permite ao jogador escolher manualmente qual Pokémon vivo vai atacar agora.
   */
  const selectActivePokemon = useCallback(
    (uid) => {
      if (turn !== "player" || attackingPokemonUid) return;
      const target = team.find((p) => p.uid === uid);
      if (target && target.currentHp > 0 && !target.hasActed) {
        setActivePokemonUid(uid);
      }
    },
    [team, turn, attackingPokemonUid]
  );

  const activePokemon = team.find((p) => p.uid === activePokemonUid) || null;
  const aliveCount = team.filter((p) => p.currentHp > 0).length;

  return {
    phase,
    error,
    boss,
    pool,
    selectedUids,
    team,
    activePokemon,
    activePokemonUid,
    round,
    turn,
    battleLog,
    bossHit,
    hitPokemonUid,
    attackingPokemonUid,
    aliveCount,
    canConfirmTeam: selectedUids.length === GAME_CONFIG.TEAM_SIZE,
    startNewRaid,
    goToDraft,
    toggleDraftSelection,
    confirmTeam,
    selectActivePokemon,
    attackBoss,
  };
}