import { render, screen, fireEvent } from "@testing-library/react";
import Target from "@/components/Target";

describe("Target", () => {
  
  const mockTargetProps = {
    gameWidth: 100,
    gameHeight: 200,
    addResult: jest.fn(),
  };

  it("renders", () => {
    render(<Target {...mockTargetProps} />);
    const targetImage = screen.getByTestId("target");
    expect(targetImage).toBeInTheDocument();
  });

  it("renders the 'Target's image and with the correct source", () => {
    render(<Target {...mockTargetProps} />);
    const targetImage = screen.getByRole("img");
    expect(targetImage).toBeInTheDocument();
    expect(targetImage.getAttribute("src")).toBe("/rob.png");
  });

  it("renders the 'Target' image with the correct alt", () => {
    render(<Target {...mockTargetProps} />);
    const targetImage = screen.getByRole("img");
    expect(targetImage.getAttribute("alt")).toBe("Rob");
  });

  it("adds to the result only when the 'Target' is clicked and is receiving a number value", () => {
    render(<Target {...mockTargetProps} />);
    const target = screen.getByTestId("target");
    expect(mockTargetProps.addResult).not.toHaveBeenCalled();
    fireEvent.click(target);
    expect(mockTargetProps.addResult).toHaveBeenCalledWith(expect.any(Number));
  });

  it("changes its coordinates after it being clicked", () => {
    jest
      .spyOn(Math, "random")
      .mockReturnValueOnce(0.2)
      .mockReturnValueOnce(0.3)
      .mockReturnValueOnce(0.4)
      .mockReturnValueOnce(0.5);

    render(<Target {...mockTargetProps} />);
    const target = screen.getByTestId("target");
    const firstRenderTopCoordinates = target.style.top;
    const firstRenderLeftCoordinates = target.style.left;
    fireEvent.click(target);
    const nextRenderTopCoordinates = target.style.top;
    const nextRenderLeftCoordinates = target.style.left;
    expect(nextRenderTopCoordinates).not.toBe(firstRenderTopCoordinates);
    expect(nextRenderLeftCoordinates).not.toBe(firstRenderLeftCoordinates);
  });
});