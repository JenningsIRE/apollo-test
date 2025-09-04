import { render } from "@testing-library/react";
import fireEvent from "@testing-library/user-event";
import { DropDown } from "../Dropdown";

describe("DropDown component", () => {
  it("shows all options when focused", () => {
    const { getByPlaceholderText, queryByText, getByText } = render(
      <DropDown />
    );
    const input = getByPlaceholderText("Search...");

    expect(queryByText("one")).toBeNull();

    fireEvent.click(input).then(() => {
      expect(getByText("one")).toBeInTheDocument();
      expect(getByText("two")).toBeInTheDocument();
      expect(getByText("three")).toBeInTheDocument();
      expect(getByText("four")).toBeInTheDocument();
      expect(getByText("five")).toBeInTheDocument();
    });
  });

  it("filters options based on input value", () => {
    const { getByPlaceholderText, getByText, queryByText } = render(
      <DropDown />
    );
    const input = getByPlaceholderText("Search...");

    fireEvent
      .click(input)
      .then(() => {
        fireEvent.type(input, "t");
      })
      .then(() => {
        expect(getByText("two")).toBeInTheDocument();
        expect(getByText("three")).toBeInTheDocument();
        expect(queryByText("one")).toBeNull();
        expect(queryByText("four")).toBeNull();
        expect(queryByText("five")).toBeNull();
      });
  });

  it("selects an option when clicked", () => {
    const { getByPlaceholderText, getByText } = render(<DropDown />);
    const input = getByPlaceholderText("Search...");

    fireEvent
      .click(input)
      .then(() => {
        fireEvent.click(getByText("three"));
      })
      .then(() => {
        expect(input).toHaveValue("three");
      });
  });
});
