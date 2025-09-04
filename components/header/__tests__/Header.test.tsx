import { render } from "@testing-library/react";
import Header from "../Header";

describe("Header component", () => {
  it("Title is Demo App ", () => {
    const { getByText } = render(<Header />);
    expect(getByText("Demo App")).toBeInTheDocument();
  });
});
