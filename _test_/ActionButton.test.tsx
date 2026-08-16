import { render, screen, fireEvent } from "@testing-library/react";
import ActionButton from "@/components/ActionButton";

describe("Action button", () => {

  const mockFinalScoreProps = {
      name: "Start",
      onClickFunction: jest.fn()
  }

  it("renders a specific button that has a specific text", () => {
    render(<ActionButton {...mockFinalScoreProps} />);
    const button = screen.getByRole("button");
    expect(button).toBeInTheDocument();
    expect(button).toHaveTextContent(mockFinalScoreProps.name);
  });

  it("calls a function when a button is clicked", () => {
    render(<ActionButton {...mockFinalScoreProps} />);
    const button = screen.getByRole("button");
    fireEvent.click(button);
    expect(mockFinalScoreProps.onClickFunction).toHaveBeenCalled();
  });
});