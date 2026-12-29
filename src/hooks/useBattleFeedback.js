import { useState, useCallback } from "react";

export function useBattleFeedback(scheduleTimer, clearTimer) {
  const [bossHit, setBossHit] = useState(false);
  const [hitPokemonUid, setHitPokemonUid] = useState(null);
  const [attackingPokemonUid, setAttackingPokemonUid] = useState(null);

  const triggerBossHit = useCallback(
    (duration = 700) => {
      setBossHit(true);
      scheduleTimer("bossHit", () => setBossHit(false), duration);
    },
    [scheduleTimer],
  );

  const startPlayerAttackAnimation = useCallback((uid) => {
    setAttackingPokemonUid(uid);
  }, []);

  const stopPlayerAttackAnimation = useCallback(() => {
    setAttackingPokemonUid(null);
  }, []);

  // Marca o Pokémon atacado no round (persiste até o próximo round)
  const markPokemonHit = useCallback((uid) => {
    setHitPokemonUid(uid);
  }, []);

  const clearRoundHit = useCallback(() => {
    setHitPokemonUid(null);
  }, []);

  const resetFeedback = useCallback(() => {
    clearTimer("bossHit");
    setBossHit(false);
    setHitPokemonUid(null);
    setAttackingPokemonUid(null);
  }, [clearTimer]);

  return {
    bossHit,
    hitPokemonUid,
    attackingPokemonUid,
    triggerBossHit,
    startPlayerAttackAnimation,
    stopPlayerAttackAnimation,
    markPokemonHit,
    clearRoundHit,
    resetFeedback,
  };
}
