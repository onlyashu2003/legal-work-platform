import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Gavel } from "lucide-react";
import { FloatingCard } from "@/components/hero/FloatingCard";

describe("FloatingCard", () => {
  it("renders label and applies color variant", () => {
    render(
      <FloatingCard
        color="orange"
        rotation={12}
        icon={Gavel}
        label="Matters"
      />,
    );

    expect(screen.getByTestId("floating-card-matters")).toBeInTheDocument();
    expect(screen.getByText("Matters")).toBeInTheDocument();
  });

  it("accepts custom positioning via style prop", () => {
    render(
      <FloatingCard
        color="blue"
        rotation={-8}
        icon={Gavel}
        label="Billing"
        style={{ top: "10%", left: "5%" }}
      />,
    );

    const card = screen.getByTestId("floating-card-billing");
    expect(card).toHaveStyle({ top: "10%", left: "5%" });
  });
});
