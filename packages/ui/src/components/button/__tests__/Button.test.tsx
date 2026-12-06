import { describe, expect, it, vi } from "vitest";
import { render } from "vitest-browser-react";

import { Button } from "../Button";

describe("Button", () => {
  it("shows its label", async () => {
    const screen = await render(<Button label="Save" />);

    await expect.element(screen.getByRole("button", { name: "Save" })).toBeVisible();
  });

  it("calls onClick when clicked", async () => {
    const onClick = vi.fn();
    const screen = await render(<Button label="Save" onClick={onClick} />);

    await screen.getByRole("button").click();

    expect(onClick).toHaveBeenCalledOnce();
  });

  it("is disabled and ignores clicks when disabled", async () => {
    const onClick = vi.fn();
    const screen = await render(<Button label="Save" disabled onClick={onClick} />);
    const button = screen.getByRole("button");

    await expect.element(button).toBeDisabled();
    // force: skip Playwright's "wait until enabled" check and try to click anyway
    await button.click({ force: true });

    expect(onClick).not.toHaveBeenCalled();
  });

  it("applies the classes for the chosen variant", async () => {
    const screen = await render(<Button label="Save" variant="secondary" />);
    const button = screen.getByRole("button");

    await expect.element(button).toHaveClass("bg-transparent");
    await expect.element(button).not.toHaveClass("bg-blue-600");
  });

  it("applies the classes for the chosen size", async () => {
    const screen = await render(<Button label="Save" size="large" />);

    await expect.element(screen.getByRole("button")).toHaveClass("px-6", "py-3", "text-lg");
  });

  it("lets className override a conflicting variant class", async () => {
    const screen = await render(<Button label="Save" size="large" className="px-8" />);
    const button = screen.getByRole("button");

    await expect.element(button).toHaveClass("px-8");
    await expect.element(button).not.toHaveClass("px-6");
  });
});
