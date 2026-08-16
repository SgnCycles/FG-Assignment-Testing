import { render, screen, fireEvent, act } from "@testing-library/react";
import Game from "@/components/Game";

describe("Game", () => {

  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it("starts the game once the 'Start' button is clicked", () => {
    render(<Game />);
    const startButton = screen.getByRole("button", { name: /start/i });
    const gamePlayArea = screen.queryByTestId("game-play");
    expect(gamePlayArea).not.toBeInTheDocument();
    fireEvent.click(startButton);
    expect(screen.getByTestId("game-play")).toBeInTheDocument();
  });

  it("shows Rules once the 'Rules' button is clicked", () => {
    render(<Game />);
    const rules = screen.queryByTestId("rules");
    expect(rules).not.toBeInTheDocument();
    const rulesButton = screen.getByRole("button", {
      name: /rules/i,
    });
    fireEvent.click(rulesButton);
    expect(screen.getByTestId("rules")).toBeInTheDocument();
  });

  it("shows the 'Game End' screen when the game is finished", () => {
    render(<Game />);
    const startButton = screen.getByRole("button", { name: /start/i });
    fireEvent.click(startButton);
    act(() => {
      jest.advanceTimersByTime(30000);
    });
    const gameEnd = screen.getByTestId("game-end");
    expect(gameEnd).toBeInTheDocument();
  });

  it("plays a new game once the 'Play Again' button on the 'Game End' screen is clicked", () => {
    render(<Game />);
    const startButton = screen.getByRole("button", { name: /start/i });
    fireEvent.click(startButton);
    act(() => {
      jest.advanceTimersByTime(30000);
    });
    const gameEnd = screen.getByTestId("game-end");
    const playAgainButton = screen.getByRole("button", { name: /play again/i });
    expect(gameEnd).toBeInTheDocument();
    fireEvent.click(playAgainButton);
    expect(screen.queryByTestId("game-end")).not.toBeInTheDocument();
    const gamePlay = screen.getByTestId("game-play");
    expect(gamePlay).toBeInTheDocument();
  });

  it("goes to 'HomeScreen' once the 'Go Home' button on 'GameEnd' is clicked", () => {
    render(<Game />);
    const startButton = screen.getByRole("button", { name: /start/i });
    fireEvent.click(startButton);
    act(() => {
      jest.advanceTimersByTime(30000);
    });
    const gameEnd = screen.getByTestId("game-end");
    const homeButton = screen.getByRole("button", { name: /home/i });
    expect(gameEnd).toBeInTheDocument();
    fireEvent.click(homeButton);
    expect(screen.queryByTestId("game-end")).not.toBeInTheDocument();
    const homeScreen = screen.getByTestId("home-screen-area");
    expect(homeScreen).toBeInTheDocument();
  });
});