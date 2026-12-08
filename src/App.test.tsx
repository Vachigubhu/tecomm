import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import App from "./App";

function renderAt(path: string) {
  return render(<MemoryRouter initialEntries={[path]} future={{ v7_startTransition: true, v7_relativeSplatPath: true }}><App /></MemoryRouter>);
}

describe("TEComm site routes", () => {
  it("renders the home page and navigation", () => {
    renderAt("/");
    expect(screen.getByRole("heading", { name: /engineering technology/i })).toBeInTheDocument();
    expect(screen.getByRole("navigation", { name: /main navigation/i })).toBeInTheDocument();
  });

  it("renders service detail pages from reusable route data", () => {
    renderAt("/services/cloud-platforms");
    expect(screen.getByRole("heading", { name: /cloud platforms/i, level: 1 })).toBeInTheDocument();
    expect(screen.getByText(/cloud architecture and migration/i)).toBeInTheDocument();
  });

  it("shows the founder profile and professional links on the about page", () => {
    renderAt("/about");
    expect(screen.getByRole("heading", { name: /trinity chigubhu/i })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /linkedin/i })).toHaveAttribute("href", "https://www.linkedin.com/in/trinity-chigubhu-94a2bb2ab/");
    expect(screen.getByRole("link", { name: /github/i })).toHaveAttribute("href", "https://github.com/Vachigubhu");
  });

  it("does not invent product listings when the catalogue is empty", () => {
    renderAt("/products");
    expect(screen.getByText(/we don't have products to share just yet/i)).toBeInTheDocument();
  });

  it("shows a real not-found page for unknown service slugs", () => {
    renderAt("/services/unknown-service");
    expect(screen.getByRole("heading", { name: /lost in the layers/i })).toBeInTheDocument();
  });

  it("validates contact details without claiming a message was sent", async () => {
    const user = userEvent.setup();
    renderAt("/contact");
    const emailLinks = screen.getAllByRole("link", { name: /tecommarchitects@gmail.com/i });
    expect(emailLinks).toHaveLength(2);
    expect(emailLinks[0]).toHaveAttribute("href", "mailto:tecommarchitects@gmail.com");
    expect(screen.getByRole("link", { name: /\+91 9133515619/i })).toHaveAttribute("href", "tel:+919133515619");
    await user.click(screen.getByRole("button", { name: /continue to your email app/i }));
    expect(screen.getByRole("alert")).toHaveTextContent(/review the highlighted fields/i);
    expect(screen.getByLabelText(/your name/i)).toHaveAttribute("aria-invalid", "true");
    expect(screen.queryByText(/message sent/i)).not.toBeInTheDocument();
  });

  it("supports keyboard dismissal of the mobile navigation", async () => {
    const user = userEvent.setup();
    renderAt("/");
    const menuButton = screen.getByRole("button", { name: /open navigation menu/i });
    await user.click(menuButton);
    expect(menuButton).toHaveAttribute("aria-expanded", "true");
    await user.keyboard("{Escape}");
    expect(screen.getByRole("button", { name: /open navigation menu/i })).toHaveAttribute("aria-expanded", "false");
  });
});
