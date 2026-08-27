"use client";

import { useState } from "react";
import Tablo from "@/components/Tablo";
import GameArea from "@/components/GameArea";
import type { GameResult } from "@/types";

export default function Game() {
  const [startGame, setStartGame] = useState(false);
  const [showRules, setShowRules] = useState(false);
  const [gameFinish, setGameFinish] = useState(false);
  const [results, setResults] = useState<GameResult[]>([]);

  function handleStartGameClick() {
    setResults([]);
    setGameFinish(false);
    setShowRules(false);
    setStartGame(true);
  }

  function handleShowRulesClick() {
    setShowRules(true);
  }

  function handleAddResult(reactionTime: number) {
    setResults((prev) => [...prev, { id: prev.length + 1, reactionTime }]);
  }

  function handleGameFinish() {
    setGameFinish(true);
  }

  function handleRestartGameClick() {
    setResults([]);
    setGameFinish(false);
    setStartGame(true);
  }

  function handleGoHomeClick() {
    setStartGame(false);
    setGameFinish(false);
    setShowRules(false);
    setResults([]);
  }

  return (
    <main className="flex flex-1 flex-col items-center gap-4 px-4 pb-8">
      <Tablo
        startGame={startGame}
        gameFinish={gameFinish}
        gameFinishFunction={handleGameFinish}
        results={results}
      />
      <GameArea
        startGameClick={handleStartGameClick}
        showGameRulesClick={handleShowRulesClick}
        goHomeClick={handleGoHomeClick}
        restartGameClick={handleRestartGameClick}
        addResult={handleAddResult}
        startGame={startGame}
        showRules={showRules}
        gameFinish={gameFinish}
      />
    </main>
  );
}
