import ActionButton from "@/components/ActionButton";

type GameEndProps = {
  goHomeClick: () => void;
  restartGameClick: () => void;
};

export default function GameEnd({ goHomeClick, restartGameClick }: GameEndProps) {
  return (
    <div
      data-testid="game-end"
      className="corner-shape flex flex-col items-center gap-6 border border-panel-border bg-panel-bg p-6 text-center"
    >
      <h2 className="text-2xl text-heading uppercase font-audiowide">Time&apos;s Out!</h2>
      <div className="flex flex-wrap justify-center gap-4">
        <ActionButton name="Play Again" onClickFunction={restartGameClick} />
        <ActionButton name="Go Home" onClickFunction={goHomeClick} />
      </div>
    </div>
  );
}
