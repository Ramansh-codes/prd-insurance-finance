import { DatabaseSync as Database } from "node:sqlite";
import { mkdir } from "fs/promises";
import path from "path";
import { NextResponse } from "next/server";

export const runtime = "nodejs";

type ContactPayload = {
  name?: string;
  email?: string;
  phone?: string;
  service?: string;
  message?: string;
};

const allowedServices = new Set([
  "Health Insurance",
  "Life Insurance",
  "Motor Insurance",
  "Investment Planning",
  "Retirement Planning",
  "Tax Saving",
  "General Consultation",
]);

function cleanText(value: unknown) {
  if (typeof value !== "string") {
    return "";
  }

  return value.trim().replace(/\s+/g, " ");
}

export async function POST(request: Request) {
  let payload: ContactPayload;

  try {
    payload = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json(
      { message: "Please submit valid contact details." },
      { status: 400 },
    );
  }

  if (!payload || typeof payload !== "object")
    return NextResponse.json({ message: "Invalid request." }, { status: 400 });
  const name = cleanText(payload.name);
  const email = cleanText(payload.email);
  const phone = cleanText(payload.phone);
  const service = cleanText(payload.service);
  const message = cleanText(payload.message);

  if (!name || (!phone && !email) || !service) {
    return NextResponse.json(
      {
        message: "Enter your name, service and either a phone number or email.",
      },
      { status: 400 },
    );
  }

  if (
    name.length > 120 ||
    email.length > 254 ||
    message.length > 1500 ||
    phone.length > 20 ||
    (phone &&
      (!/^\+?[0-9 ()-]+$/.test(phone) ||
        !/^\d{7,15}$/.test(phone.replace(/\D/g, ""))))
  ) {
    return NextResponse.json(
      { message: "Check your phone number and field lengths." },
      { status: 400 },
    );
  }
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json(
      { message: "Please enter a valid email address." },
      { status: 400 },
    );
  }

  if (!allowedServices.has(service)) {
    return NextResponse.json(
      { message: "Please choose a valid service." },
      { status: 400 },
    );
  }

  try {
    const dir =
      process.env.CONTACT_DATA_DIR || path.join(process.cwd(), "data");
    await mkdir(dir, { recursive: true, mode: 0o700 });
    const db = new Database(path.join(dir, "contacts.sqlite"));
    try {
      db.exec(
        "CREATE TABLE IF NOT EXISTS contacts (id INTEGER PRIMARY KEY, submitted_at TEXT DEFAULT CURRENT_TIMESTAMP, name TEXT, email TEXT, phone TEXT, service TEXT, message TEXT)",
      );
      db.prepare(
        "INSERT INTO contacts(name,email,phone,service,message) VALUES (?,?,?,?,?)",
      ).run(name, email, phone, service, message);
    } finally {
      db.close();
    }
  } catch {
    return NextResponse.json(
      { message: "We couldn’t save your enquiry. Please try again later." },
      { status: 503 },
    );
  }
  return NextResponse.json({
    message: "Thanks. We received your request and will contact you shortly.",
  });
}
