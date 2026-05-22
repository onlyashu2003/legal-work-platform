import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { HeroSection } from "@/components/hero/HeroSection";
import { ThemeProvider } from "@/components/providers/ThemeProvider";

vi.mock("framer-motion", () => ({
  motion: {
    div: ({ children, ...props }: React.PropsWithChildren<Record<string, unknown>>) => (
      <div {...props}>{children}</div>
    ),
    h1: ({ children, ...props }: React.PropsWithChildren<Record<string, unknown>>) => (
      <h1 {...props}>{children}</h1>
    ),
    p: ({ children, ...props }: React.PropsWithChildren<Record<string, unknown>>) => (
      <p {...props}>{children}</p>
    ),
  },
}));

describe("HeroSection", () => {
  it("renders headline, subtext, and floating visualization", () => {
    render(
      <ThemeProvider>
        <HeroSection />
      </ThemeProvider>,
    );

    expect(screen.getByTestId("hero-section")).toBeInTheDocument();
    expect(screen.getByTestId("hero-headline")).toHaveTextContent(
      "A single platform to manage every part of your legal work",
    );
    expect(screen.getByTestId("hero-subtext")).toHaveTextContent(
      "Track matters, coordinate schedules, manage clients, centralize documents, and handle communication - all in one system.",
    );
    expect(screen.getByTestId("floating-visualization")).toBeInTheDocument();
  });
});
