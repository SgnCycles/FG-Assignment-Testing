import Target from "@/components/Target";

type GamePlayProps = {
  addResult: (reactionTime: number) => void;
  startGame: boolean;
  gameWidth: number;
  gameHeight: number;
};

export default function GamePlay({ addResult, gameWidth, gameHeight }: GamePlayProps) {
  return (
    <div data-testid="game-play" className="relative h-full w-full">
      <Target gameWidth={gameWidth} gameHeight={gameHeight} addResult={addResult} />
    </div>
  );
}
