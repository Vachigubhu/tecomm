import nodemailer from "nodemailer";

const response = (status, body) => new Response(JSON.stringify(body), {
  status,
  headers: {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
  },
});

export default async function handler(request) {
  if (request.method !== "POST") {
    return response(405, { message: "Only POST requests are accepted." });
  }

  if (!request.headers.get("content-type")?.includes("application/json")) {
    return response(415, { message: "Send the enquiry as JSON." });
  }

  let payload;
  try {
    payload = await request.json();
  } catch {
    return response(400, { message: "The enquiry request is not valid JSON." });
  }

  if (!payload || typeof payload !== "object" || Array.isArray(payload)) {
    return response(400, { message: "Check the form fields and try again." });
  }

  const name = typeof payload.name === "string" ? payload.name.trim().replace(/[\r\n]/g, " ") : "";
  const email = typeof payload.email === "string" ? payload.email.trim() : "";
  const company = typeof payload.company === "string" ? payload.company.trim().replace(/[\r\n]/g, " ") : "";
  const service = typeof payload.service === "string" ? payload.service.trim().replace(/[\r\n]/g, " ") : "";
  const budget = typeof payload.budget === "string" ? payload.budget.trim().replace(/[\r\n]/g, " ") : "";
  const message = typeof payload.message === "string" ? payload.message.trim() : "";
  const website = typeof payload.website === "string" ? payload.website.trim() : "";

  if (website) {
    return response(400, { message: "The enquiry could not be accepted." });
  }

  if (
    !name ||
    name.length > 120 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    email.length > 254 ||
    company.length > 160 ||
    service.length > 120 ||
    budget.length > 80 ||
    message.length < 10 ||
    message.length > 5000
  ) {
    return response(400, { message: "Check the form fields and try again." });
  }

  const gmailUser = process.env.GMAIL_USER;
  const appPassword = process.env.GMAIL_APP_PASSWORD?.replace(/\s/g, "");
  if (!gmailUser || !appPassword) {
    console.error("Contact form delivery is not configured: Gmail environment variables are missing.");
    return response(503, { message: "Email delivery is not configured yet. Please contact us by WhatsApp." });
  }

  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: { user: gmailUser, pass: appPassword },
    connectionTimeout: 10000,
    greetingTimeout: 10000,
    socketTimeout: 15000,
  });

  try {
    await transporter.sendMail({
      from: { name: "TEComm Website", address: gmailUser },
      to: process.env.CONTACT_TO_EMAIL || "tecommarchitects@gmail.com",
      replyTo: { name, address: email },
      subject: "New TEComm website enquiry",
      text: [
        `Name: ${name}`,
        `Email: ${email}`,
        company ? `Organisation: ${company}` : "",
        service ? `Service of interest: ${service}` : "",
        budget ? `Budget: ${budget}` : "",
        "",
        "Message:",
        message,
      ].filter((line) => line !== "").join("\n"),
    });
  } catch (error) {
    console.error("Contact form email delivery failed:", error instanceof Error ? error.message : "Unknown email error.");
    return response(502, { message: "We couldn't send your enquiry. Please contact us by WhatsApp or email." });
  }

  return response(200, { message: "Your enquiry has been sent." });
}
