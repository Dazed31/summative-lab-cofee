import { test, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import App from "../App";

test("renders navigation bar title", () => {
    render(<App />);

    const navigationBarHeadingElement = screen.getByRole("heading", {
        level: 2,
        name: /Coffee R us/i,
    });

    expect(navigationBarHeadingElement).toBeInTheDocument();
});