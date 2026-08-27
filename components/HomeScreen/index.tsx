import ActionButton from "@/components/ActionButton";
import Rules from "@/components/Rules";

type HomeScreenProps = {
  startGameClick: () => void;
  showGameRulesClick: () => void;
  startGame: boolean;
  showRules: boolean;
  gameFinish: boolean;
};

export default function HomeScreen({
  startGameClick,
  showGameRulesClick,
  startGame,
  showRules,
}: HomeScreenProps) {
  return (
    <div data-testid="home-screen-area" className="flex flex-col items-center gap-4 text-center">
      {!startGame && (
        <>
          <div className="flex flex-wrap justify-center gap-4">
            <ActionButton name="Start" onClickFunction={startGameClick} />
            {!showRules && <ActionButton name="Rules" onClickFunction={showGameRulesClick} />}
          </div>
          {showRules && <Rules />}
        </>
      )}
    </div>
  );
}
