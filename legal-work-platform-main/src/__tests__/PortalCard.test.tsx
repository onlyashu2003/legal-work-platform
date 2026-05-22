import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { PortalCard } from "@/components/hero/PortalCard";

describe("PortalCard", () => {
  it("renders portal notification content", () => {
    render(
      <PortalCard
        name="John Doe - Portal"
        message="Hey! Could you please review a document for me?"
        matterId="MAT-2233"
        timeAgo="2 h ago"
      />,
    );

    expect(screen.getByTestId("portal-card")).toBeInTheDocument();
    expect(screen.getByText("John Doe - Portal")).toBeInTheDocument();
    expect(
      screen.getByText("Hey! Could you please review a document for me?"),
    ).toBeInTheDocument();
    expect(screen.getByText(/MAT-2233/)).toBeInTheDocument();
    expect(screen.getByText(/2 h ago/)).toBeInTheDocument();
  });
});
