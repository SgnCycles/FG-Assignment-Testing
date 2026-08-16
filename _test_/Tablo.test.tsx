import { render, screen } from "@testing-library/react";
import Tablo from "@/components/Tablo";

describe("Tablo", () => {
  
  const mockTabloProps = {
    startGame: false,
    gameFinish: false,
    gameFinishFunction: jest.fn(),
    results: [],
  };

  it("renders and contains an h2 with a specific text", () => {
    render(<Tablo {...mockTabloProps} />);
    const tablo = screen.getByTestId("tablo");
    const tabloHeading = screen.getByRole("heading", {
      level: 2,
      name: /scoreboard/i,
    });
    expect(tablo).toBeInTheDocument();
    expect(tabloHeading).toBeInTheDocument();
  });

  it("does not show 'Timer' component before the game has started", () => {
    render(<Tablo {...mockTabloProps} />);
    const timer = screen.queryByTestId("timer-container");
    expect(timer).not.toBeInTheDocument();
  });

  it("shows 'Timer' once the the game has started", () => {
    render(<Tablo {...mockTabloProps} startGame={true} />);
    const timer = screen.getByTestId("timer");
    expect(timer).toBeInTheDocument();
  });

  it("does not show the 'Final Score' before the game has finished", () => {
    render(<Tablo {...mockTabloProps} startGame={true}/>);
    const finalScoreContainer = screen.queryByTestId("final-score");
    expect(finalScoreContainer).not.toBeInTheDocument();
  });

  it("shows the 'Final Score' once the game is finished", () => {
    render(<Tablo {...mockTabloProps} gameFinish={true} />);
    const finalScoreContainer = screen.getByTestId("final-score");
    expect(finalScoreContainer).toBeInTheDocument();
  });
});