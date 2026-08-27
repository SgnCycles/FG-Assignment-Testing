"use client";

import { useEffect, useRef, useState } from "react";
import HomeScreen from "@/components/HomeScreen";
import GamePlay from "@/components/GamePlay";
import GameEnd from "@/components/GameEnd";

type GameAreaProps = {
  startGameClick: () => void;
  showGameRulesClick: () => void;
  goHomeClick: () => void;
  restartGameClick: () => void;
  addResult: (reactionTime: number) => void;
  startGame: boolean;
  showRules: boolean;
  gameFinish: boolean;
};

export default function GameArea({
  startGameClick,
  showGameRulesClick,
  goHomeClick,
  restartGameClick,
  addResult,
  startGame,
  showRules,
  gameFinish,
}: GameAreaProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });

  useEffect(() => {
    function updateDimensions() {
      if (containerRef.current) {
        setDimensions({
          width: containerRef.current.offsetWidth,
          height: containerRef.current.offsetHeight,
        });
      }
    }
    updateDimensions();
    window.addEventListener("resize", updateDimensions);
    return () => window.removeEventListener("resize", updateDimensions);
  }, [startGame]);

  return (
    <div
      data-testid="main-game-area"
      ref={containerRef}
      className="corner-shape relative flex min-h-[320px] w-full max-w-3xl flex-1 items-center justify-center overflow-hidden border border-panel-border bg-panel-bg"
    >
      {gameFinish ? (
        <GameEnd goHomeClick={goHomeClick} restartGameClick={restartGameClick} />
      ) : startGame ? (
        <GamePlay
          addResult={addResult}
          startGame={startGame}
          gameWidth={dimensions.width}
          gameHeight={dimensions.height}
        />
      ) : (
        <HomeScreen
          startGameClick={startGameClick}
          showGameRulesClick={showGameRulesClick}
          startGame={startGame}
          showRules={showRules}
          gameFinish={gameFinish}
        />
      )}
    </div>
  );
}
