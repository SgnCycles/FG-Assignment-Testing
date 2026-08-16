import { render, screen, fireEvent } from "@testing-library/react";
import GameEnd from "@/components/GameEnd";

describe("Game End", () => {
  
  const mockGameEndProps = {
    goHomeClick: jest.fn(),
    restartGameClick: jest.fn(),
  };

  it("renders with an h2 with a specific text", () => {
    render(<GameEnd {...mockGameEndProps} />);
    const gameEndArea = screen.getByTestId("game-end");
    const gameEndHeading = screen.getByRole("heading", {
      level: 2,
      name: /time's out/i,
    });
    expect(gameEndArea).toBeInTheDocument();
    expect(gameEndHeading).toBeInTheDocument();
  });

  it("renders 'Play Again' and 'Go Home' buttons", () => {
    render(<GameEnd {...mockGameEndProps} />);
    const homeButton = screen.getByRole("button", { name: /home/i });
    const replayButton = screen.getByRole("button", { name: /play again/i });
    expect(homeButton).toBeInTheDocument();
    expect(replayButton).toBeInTheDocument();
  });
});