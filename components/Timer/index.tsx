"use client";

import { useEffect, useState } from "react";
import { GAME_DURATION_SECONDS } from "@/data/gameConfig";

type TimerProps = {
  gameFinishFunction: () => void;
};

export default function Timer({ gameFinishFunction }: TimerProps) {
  const [secondsLeft, setSecondsLeft] = useState(GAME_DURATION_SECONDS);

  useEffect(() => {
    const intervalId = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          clearInterval(intervalId);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(intervalId);
  }, []);

  useEffect(() => {
    if (secondsLeft === 0) {
      gameFinishFunction();
    }
  }, [secondsLeft, gameFinishFunction]);

  return (
    <div data-testid="timer-container" className="flex items-baseline gap-2 text-text font-orbitron">
      <span className="text-xs uppercase opacity-70">Time</span>
      <span data-testid="timer" className="text-2xl font-bold">
        {secondsLeft}
      </span>
    </div>
  );
}
