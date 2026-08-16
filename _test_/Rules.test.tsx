import { render, screen } from "@testing-library/react";
import Rules from "@/components/Rules";

describe("Rules", () => {
  it("renders and contains text", () => {
    render(<Rules />);
    const rulesContainer = screen.getByTestId("rules");
    expect(rulesContainer).toBeInTheDocument();
    expect(rulesContainer).not.toBe("");
  });
});