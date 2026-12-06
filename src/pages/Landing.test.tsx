import { render, screen } from "@testing-library/react";
import { Landing } from "./Landing";

describe("Landing", () => {
  it("shows the title and greeting", () => {
    render(<Landing />);
    expect(screen.getByRole("heading", { name: "MojaLiga" })).toBeTruthy();
    expect(screen.getByText("mamy to")).toBeTruthy();
  });
});
