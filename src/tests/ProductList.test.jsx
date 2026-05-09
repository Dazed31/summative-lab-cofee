import { render, screen, fireEvent } from "@testing-library/react";
import { test, expect, vi } from "vitest";
import ProductList from "../components/ProductList";

test("calls delete function when delete button clicked", () => {
  const mockDelete = vi.fn();

  render(
    <ProductList
      products={[{ id: 1, name: "Coffee" }]}
      onDeleteProduct={mockDelete}
      onEditPrice={() => {}}
    />
  );

  const deleteBtn = screen.getByText(/delete/i);
  fireEvent.click(deleteBtn);

  expect(mockDelete).toHaveBeenCalledTimes(1);
});