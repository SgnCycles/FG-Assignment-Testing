import { render, screen, act } from "@testing-library/react";
import Timer from "@/components/Timer";

describe("Timer", () => {

  const mockTimerProps = {
    gameFinishFunction: jest.fn(),
  };

  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it("renders", () => {
    render(<Timer {...mockTimerProps} />);
    const timer = screen.getByTestId("timer-container");
    expect(timer).toBeInTheDocument();
  });

  it("shows the timer value of 30 seconds", () => {
    render(<Timer {...mockTimerProps} />);
    const timerValue = screen.getByTestId("timer");
    expect(timerValue).toHaveTextContent("30");
  });

  it("does not call the 'gameFinishFunction' before timer runs out", () => {
    render(<Timer {...mockTimerProps} />);
    act(() => {
      jest.advanceTimersByTime(20000);
    });
    expect(mockTimerProps.gameFinishFunction).not.toHaveBeenCalled();
  });

  it("calls the 'gameFinishFunction' when the timer runs out", () => {
    render(<Timer {...mockTimerProps} />);
    act(() => {
      jest.advanceTimersByTime(30000);
    });
    expect(mockTimerProps.gameFinishFunction).toHaveBeenCalled();
  });
});