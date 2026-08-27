import type { GameResult } from "@/types";

type FinalScoreProps = {
  results: GameResult[];
};

function formatSeconds(ms: number) {
  return `${(ms / 1000).toFixed(3)}s`;
}

export default function FinalScore({ results }: FinalScoreProps) {
  const clicksCount = results.length;
  const fastest = clicksCount > 0 ? Math.min(...results.map((r) => r.reactionTime)) : null;
  const average =
    clicksCount > 0
      ? results.reduce((sum, r) => sum + r.reactionTime, 0) / clicksCount
      : null;

  return (
    <div
      data-testid="final-score"
      className="corner-shape flex flex-col items-center gap-4 border border-panel-border bg-panel-bg p-4 text-text font-orbitron"
    >
      <h2 className="text-lg text-heading uppercase font-audiowide">Final Score</h2>
      <div data-testid="stats-container" className="grid w-full grid-cols-3 gap-4 text-center">
        <div>
          <p className="text-xs uppercase opacity-70">Clicks</p>
          <p data-testid="clicks-count" className="text-xl font-bold">
            {clicksCount}
          </p>
        </div>
        <div>
          <p className="text-xs uppercase opacity-70">Fastest Reaction</p>
          <p data-testid="fastest-reaction" className="text-xl font-bold">
            {fastest !== null ? formatSeconds(fastest) : "0"}
          </p>
        </div>
        <div>
          <p className="text-xs uppercase opacity-70">Average Reaction</p>
          <p data-testid="average-reaction" className="text-xl font-bold">
            {average !== null ? formatSeconds(average) : "0"}
          </p>
        </div>
      </div>
    </div>
  );
}
