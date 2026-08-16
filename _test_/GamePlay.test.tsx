import { render, screen, fireEvent } from "@testing-library/react";
import GamePlay from "@/components/GamePlay";

describe("GamePlay", () => {

  const mockGamePlayProps = {
    addResult: jest.fn(),
    startGame: true,
    gameHeight: 900,
    gameWidth: 1440,
  };

  it("renders once the game has started", () => {
    render(<GamePlay {...mockGamePlayProps} />);
    const gamePlayArea = screen.getByTestId("game-play");
    expect(gamePlayArea).toBeInTheDocument();
  });

  it("renders 'Target' component in the game when the game has started", () => {
    render(<GamePlay {...mockGamePlayProps} />);
    const target = screen.getByTestId("target");
    expect(target).toBeInTheDocument();
  });
});