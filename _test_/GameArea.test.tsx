import { render, screen } from "@testing-library/react";
import GameArea from "@/components/GameArea";

describe("Game area", () => {
  
  const mockGameAreaProps = {
    startGameClick: jest.fn(),
    showGameRulesClick: jest.fn(),
    goHomeClick: jest.fn(),
    restartGameClick: jest.fn(),
    addResult: jest.fn(),
    startGame: false,
    showRules: false,
    gameFinish: false,
  };

  it("renders", () => {
    render(<GameArea {...mockGameAreaProps} />);
    const gameArea = screen.getByTestId("main-game-area");
    expect(gameArea).toBeInTheDocument();
  });

  it("renders the 'Home Screen' if the game has not started", () => {
    render(<GameArea {...mockGameAreaProps} />);
    const homeScreenContainer = screen.getByTestId("home-screen-area");
    expect(homeScreenContainer).toBeInTheDocument();
  });

  it("renders the 'GamePlay' if the game has started", () => {
    render(<GameArea {...mockGameAreaProps} startGame={true} />);
    const gameplayScreenContainer = screen.queryByTestId("game-play");
    expect(gameplayScreenContainer).toBeInTheDocument();
  });

  it("renders the 'GameEnd' if the game is been finished", () => {
    render(<GameArea {...mockGameAreaProps} gameFinish={true} />);
    const gameEndScreenContainer = screen.getByTestId("game-end");
    expect(gameEndScreenContainer).toBeInTheDocument();
  });

  it("does not render the 'Home Screen' if the game is finished", () => {
    render(<GameArea {...mockGameAreaProps} gameFinish={true} />);
    const homeScreenContainer = screen.queryByTestId("home-screen-area");
    expect(homeScreenContainer).not.toBeInTheDocument();
  });
});