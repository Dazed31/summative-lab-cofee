import { render, screen } from "@testing-library/react";
import { test, expect, vi } from "vitest";
import Products from "../pages/Products";

// Mock custom hook to avoid real API calls
vi.mock("../hooks/useProducts", () => ({
    default: () => ({
        products: [
            { id: 1, name: "Coffee", price: 10 },
            { id: 2, name: "Latte", price: 12 },
        ],
        setProducts: vi.fn(),
    }),
}));

test("renders products page with product names", () => {
    render(<Products />);

    const coffeeProductElement = screen.getByText(/Coffee/i);
    const latteProductElement = screen.getByText(/Latte/i);

    expect(coffeeProductElement).toBeInTheDocument();
    expect(latteProductElement).toBeInTheDocument();
});