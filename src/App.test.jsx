
import { describe, test, expect, afterEach } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import "@testing-library/jest-dom/vitest";
import App from "./App";

afterEach(() => {
  cleanup();
});

describe("App Component Tests", () => {

  test("renders App component successfully", () => {
    render(<App />);
    expect(screen.getByText("Hello World")).toBeInTheDocument();
  });

  test("renders correct heading", () => {
    render(<App />);
    expect(
      screen.getByRole("heading", { name: "Hello World" })
    ).toBeInTheDocument();
  });

  test("renders paragraph text", () => {
    render(<App />);
    expect(
      screen.getByText("This is a simple React app.")
    ).toBeInTheDocument();
  });

  test("renders only one heading", () => {
    render(<App />);
    expect(screen.getAllByRole("heading")).toHaveLength(1);
  });

});
