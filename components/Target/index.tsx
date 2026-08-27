"use client";

import { useState } from "react";
import { TARGET_SIZE_PX } from "@/data/gameConfig";

type TargetProps = {
  gameWidth: number;
  gameHeight: number;
  addResult: (reactionTime: number) => void;
};

function getRandomPosition(gameWidth: number, gameHeight: number) {
  const maxTop = Math.max(gameHeight - TARGET_SIZE_PX, 0);
  const maxLeft = Math.max(gameWidth - TARGET_SIZE_PX, 0);
  return {
    top: Math.random() * maxTop,
    left: Math.random() * maxLeft,
  };
}

export default function Target({ gameWidth, gameHeight, addResult }: TargetProps) {
  const [position, setPosition] = useState(() => getRandomPosition(gameWidth, gameHeight));
  const [spawnTime, setSpawnTime] = useState(() => Date.now());

  function handleClick() {
    addResult(Date.now() - spawnTime);
    setPosition(getRandomPosition(gameWidth, gameHeight));
    setSpawnTime(Date.now());
  }

  return (
    <div
      data-testid="target"
      onClick={handleClick}
      style={{
        top: `${position.top}px`,
        left: `${position.left}px`,
        width: TARGET_SIZE_PX,
        height: TARGET_SIZE_PX,
      }}
      className="absolute cursor-pointer transition-transform hover:scale-110 active:scale-90"
    >
      <img src="/rob.png" alt="Rob" draggable={false} className="h-full w-full object-contain select-none" />
    </div>
  );
}
