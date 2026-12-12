import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { afterEach, describe, expect, it, vi } from "vitest";
import App from "./App";

function renderAt(path: string) {
  return render(<MemoryRouter initialEntries={[path]} future={{ v7_startTransition: true, v7_relativeSplatPath: true }}><App /></MemoryRouter>);
}

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("TEComm site routes", () => {
  it("renders the home page and navigation", () => {
    renderAt("/");
    expect(screen.getByRole("heading", { name: /engineering technology/i })).toBeInTheDocument();
    expect(screen.getByRole("navigation", { name: /main navigation/i })).toBeInTheDocument();
  });

  it("opens the Kubatana Primary School project from the homepage", async () => {
    const user = userEvent.setup();
    renderAt("/");
    await user.click(screen.getByRole("link", { name: /kubatana primary school/i }));
    expect(await screen.findByRole("heading", { name: /kubatana primary school/i, level: 1 })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: /admissions and enrolment/i })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /visit school website/i })).toHaveAttribute("href", "https://kubatana.netlify.app/");
  });

  it("renders service detail pages from reusable route data", () => {
    renderAt("/services/cloud-platforms");
    expect(screen.getByRole("heading", { name: /cloud platforms/i, level: 1 })).toBeInTheDocument();
    expect(screen.getByText(/cloud architecture and migration/i)).toBeInTheDocument();
  });

  it("renders the microservices architecture service", () => {
    renderAt("/services/microservices-architecture");
    expect(screen.getByRole("heading", { name: /microservices architecture/i, level: 1 })).toBeInTheDocument();
    expect(screen.getByText(/service decomposition and domain boundaries/i)).toBeInTheDocument();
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
    await user.click(screen.getByRole("button", { name: /send enquiry/i }));
    expect(screen.getByRole("alert")).toHaveTextContent(/review the highlighted fields/i);
    expect(screen.getByLabelText(/your name/i)).toHaveAttribute("aria-invalid", "true");
    expect(screen.queryByText(/message sent/i)).not.toBeInTheDocument();
  });

  it("sends a valid contact enquiry to the Netlify function", async () => {
    const user = userEvent.setup();
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ message: "Your enquiry has been sent." }),
    });
    vi.stubGlobal("fetch", fetchMock);
    renderAt("/contact");

    await user.type(screen.getByLabelText(/your name/i), "Taylor");
    await user.type(screen.getByLabelText(/work email/i), "taylor@example.com");
    await user.type(screen.getByLabelText(/what's on your mind/i), "I would like to discuss a software project.");
    await user.click(screen.getByRole("button", { name: /send enquiry/i }));

    expect(await screen.findByRole("status")).toHaveTextContent(/enquiry has been sent/i);
    expect(fetchMock).toHaveBeenCalledWith("/.netlify/functions/contact", expect.objectContaining({ method: "POST" }));
  });

  it("provides a WhatsApp contact link", () => {
    renderAt("/contact");
    expect(screen.getByRole("link", { name: /message me on whatsapp/i }).getAttribute("href")).toContain("https://wa.me/919133515619");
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
