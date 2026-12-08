import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const { createTransport, sendMail } = vi.hoisted(() => ({
  createTransport: vi.fn(),
  sendMail: vi.fn(),
}));

vi.mock("nodemailer", () => ({
  default: { createTransport },
}));

import handler from "../netlify/functions/contact.mjs";

const createRequest = (payload) => ({
  method: "POST",
  headers: { get: () => "application/json" },
  json: async () => payload,
});

describe("Netlify contact function", () => {
  const originalGmailUser = process.env.GMAIL_USER;
  const originalAppPassword = process.env.GMAIL_APP_PASSWORD;

  beforeEach(() => {
    process.env.GMAIL_USER = "tecommarchitects@gmail.com";
    process.env.GMAIL_APP_PASSWORD = "test-app-password";
    createTransport.mockReturnValue({ sendMail });
    sendMail.mockResolvedValue({});
  });

  afterEach(() => {
    if (originalGmailUser === undefined) delete process.env.GMAIL_USER;
    else process.env.GMAIL_USER = originalGmailUser;
    if (originalAppPassword === undefined) delete process.env.GMAIL_APP_PASSWORD;
    else process.env.GMAIL_APP_PASSWORD = originalAppPassword;
    vi.clearAllMocks();
  });

  it("sends a validated enquiry to the configured TEComm inbox", async () => {
    const result = await handler(createRequest({
      name: "Taylor",
      email: "taylor@example.com",
      company: "Example Co",
      service: "Microservices architecture",
      budget: "",
      message: "I would like to discuss a software project.",
      website: "",
    }));

    expect(result.status).toBe(200);
    expect(createTransport).toHaveBeenCalledWith(expect.objectContaining({
      service: "gmail",
      auth: { user: "tecommarchitects@gmail.com", pass: "test-app-password" },
    }));
    expect(sendMail).toHaveBeenCalledWith(expect.objectContaining({
      to: "tecommarchitects@gmail.com",
      replyTo: { name: "Taylor", address: "taylor@example.com" },
    }));
  });

  it("rejects malformed or incomplete enquiries without sending email", async () => {
    const result = await handler(createRequest({ name: "Taylor", email: "invalid" }));

    expect(result.status).toBe(400);
    expect(sendMail).not.toHaveBeenCalled();
  });
});
