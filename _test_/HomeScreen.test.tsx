import { render, screen } from "@testing-library/react";
import HomeScreen from "@/components/HomeScreen";

describe("Home screen", () => {

  const mockHomeScreenProps = {
    startGameClick: jest.fn(),
    showGameRulesClick: jest.fn(),
    startGame: false,
    showRules: false,
    gameFinish: false,
  };

  it("renders", () => {
    render(<HomeScreen {...mockHomeScreenProps} />);
    const homeScreenArea = screen.getByTestId("home-screen-area");
    expect(homeScreenArea).toBeInTheDocument();
  });

  it("shows the 'Start' and 'Rules' buttons on the Home screen", () => {
    render(<HomeScreen {...mockHomeScreenProps} />);
    const startButton = screen.getByRole("button", { name: /start/i });
    const rulesButton = screen.getByRole("button", { name: /rules/i });
    expect(startButton).toBeInTheDocument();
    expect(rulesButton).toBeInTheDocument();
  });

  it("does not show the 'Start' and 'Rules' buttons once the game has started", () => {
    render(<HomeScreen {...mockHomeScreenProps} startGame={true} />);
    const startButton = screen.queryByRole("button", {
      name: /start/i,
    });
    const rulesButton = screen.queryByRole("button", {
      name: /rules/i,
    });
    expect(startButton).not.toBeInTheDocument();
    expect(rulesButton).not.toBeInTheDocument();
  });

  it("does not show 'Rules' once the game has started", () => {
    render(<HomeScreen {...mockHomeScreenProps} startGame={true} />);
    const rules = screen.queryByTestId("rules");
    expect(rules).not.toBeInTheDocument();
  });

  it("does not show the 'Rules' button once the rules shows", () => {
    render(<HomeScreen {...mockHomeScreenProps} showRules={true} />);
    const rulesButton = screen.queryByRole("button", {
      name: /rules/i,
    });
    expect(rulesButton).not.toBeInTheDocument();
  });

  it("shows the 'Start' button together with the Rules", () => {
    render(<HomeScreen {...mockHomeScreenProps} showRules={true} />);
    const startButton = screen.getByRole("button", { name: /start/i });
    const rules = screen.getByTestId("rules");
    expect(rules).toBeInTheDocument();
    expect(startButton).toBeInTheDocument();
  });
});