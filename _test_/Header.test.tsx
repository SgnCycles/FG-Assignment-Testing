import { render, screen } from "@testing-library/react";
import Header from "@/components/Header";

describe("Header", () => {
  it("renders with an h1 tag and has a specific text", () => {
    render(<Header />);
    const pageTitleRole = screen.getByRole("heading", { level: 1 });
    expect(pageTitleRole).toBeInTheDocument();
    expect(pageTitleRole).toHaveTextContent(/catch rob/i);
  });
});