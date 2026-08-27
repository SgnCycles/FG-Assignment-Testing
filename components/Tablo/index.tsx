import Timer from "@/components/Timer";
import FinalScore from "@/components/FinalScore";
import type { GameResult } from "@/types";

type TabloProps = {
  startGame: boolean;
  gameFinish: boolean;
  gameFinishFunction: () => void;
  results: GameResult[];
};

export default function Tablo({ startGame, gameFinish, gameFinishFunction, results }: TabloProps) {
  return (
    <div
      data-testid="tablo"
      className="corner-shape flex w-full max-w-md flex-col items-center gap-3 border border-panel-border bg-panel-bg p-4"
    >
      <h2 className="text-lg text-heading uppercase font-audiowide">Scoreboard</h2>
      {startGame && !gameFinish && <Timer gameFinishFunction={gameFinishFunction} />}
      {gameFinish && <FinalScore results={results} />}
    </div>
  );
}
