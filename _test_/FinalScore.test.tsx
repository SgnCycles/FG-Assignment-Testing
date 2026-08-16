import { render, screen } from "@testing-library/react";
import FinalScore from "@/components/FinalScore";

describe("Final Score", () => {

  const mockFinalScoreProps = {
    results: [
      {
        id: 1,
        reactionTime: 500,
      },
      {
        id: 2,
        reactionTime: 200,
      },
      {
        id: 3,
        reactionTime: 350,
      },
    ],
  };

  it("renders and contains an h2 that has a specific text", () => {
    render(<FinalScore {...mockFinalScoreProps} />);
    const finalScoreContainer = screen.getByTestId("final-score");
    const finalScoreHeading = screen.getByRole("heading", {
      level: 2,
      name: /final score/i,
    });
    expect(finalScoreContainer).toBeInTheDocument();
    expect(finalScoreHeading).toBeInTheDocument();
  });

  it("renders a container for the 'Final Score'", () => {
    render(<FinalScore {...mockFinalScoreProps} />);
    const scoreContainer = screen.getByTestId("stats-container");
    expect(scoreContainer).toBeInTheDocument();
  });

  it("renders 'Final Score' section with 'Clicks', 'Fastest Reaction' and 'Average Reaction'", () => {
    render(<FinalScore {...mockFinalScoreProps} />);
    const clicksCount = screen.getByTestId("clicks-count");
    const fastestReaction = screen.getByTestId("fastest-reaction");
    const averageReaction = screen.getByTestId("average-reaction");
    expect(clicksCount).toBeInTheDocument();
    expect(fastestReaction).toBeInTheDocument();
    expect(averageReaction).toBeInTheDocument();
  });

  it("calculates correctly the 'Click' count", () => {
    render(<FinalScore {...mockFinalScoreProps} />);
    const clickCount = screen.getByTestId("clicks-count");
    expect(clickCount).toHaveTextContent("3");
  });

  it("calculates and shows the average time and fastest time score in the correct format", () => {
    render(<FinalScore {...mockFinalScoreProps} />);
    const fastestReactionFormat = screen.getByTestId("fastest-reaction");
    const averageReactionFormat = screen.getByTestId("average-reaction");
    expect(fastestReactionFormat).toHaveTextContent("0.200s");
    expect(averageReactionFormat).toHaveTextContent("0.350s");
  });

  it("shows '0' in 'Clicks', 'Fastest reaction', 'Average reaction' if there are no clicks made during the game time", () => {
    render(<FinalScore {...mockFinalScoreProps} results={[]} />);
    const clicksCount = screen.getByTestId("clicks-count");
    const fastestReaction = screen.getByTestId("fastest-reaction");
    const averageReaction = screen.getByTestId("average-reaction");
    expect(clicksCount).toHaveTextContent("0");
    expect(fastestReaction).toHaveTextContent("0");
    expect(averageReaction).toHaveTextContent("0");
  });
});