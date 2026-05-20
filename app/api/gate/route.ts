import { NextRequest, NextResponse } from "next/server";
import { google } from "googleapis";

const BLOCKED_DOMAINS = ["gmail.com", "yahoo.com", "hotmail.com", "outlook.com", "yahoo.co.uk", "googlemail.com"];

function isWorkEmail(email: string): boolean {
  const domain = email.split("@")[1]?.toLowerCase();
  if (!domain) return false;
  return !BLOCKED_DOMAINS.includes(domain);
}

async function appendToSheet(email: string, timestamp: string) {
  const credentials = JSON.parse(process.env.GOOGLE_SERVICE_ACCOUNT_JSON || "{}");

  const auth = new google.auth.GoogleAuth({
    credentials,
    scopes: ["https://www.googleapis.com/auth/spreadsheets"],
  });

  const sheets = google.sheets({ version: "v4", auth });
  const spreadsheetId = process.env.GOOGLE_SHEET_ID;

  await sheets.spreadsheets.values.append({
    spreadsheetId,
    range: "Sheet1!A:B",
    valueInputOption: "RAW",
    requestBody: {
      values: [[email, timestamp]],
    },
  });
}

export async function POST(request: NextRequest) {
  const body = await request.json();
  const { email } = body;

  if (!email || typeof email !== "string") {
    return NextResponse.json({ error: "Invalid email" }, { status: 400 });
  }

  const trimmed = email.trim().toLowerCase();

  if (!trimmed.includes("@") || !trimmed.includes(".")) {
    return NextResponse.json({ error: "Invalid email format" }, { status: 400 });
  }

  if (!isWorkEmail(trimmed)) {
    return NextResponse.json({ error: "Please use your work email address" }, { status: 400 });
  }

  try {
    const timestamp = new Date().toISOString();
    await appendToSheet(trimmed, timestamp);
  } catch (err) {
    console.error("Google Sheets write failed:", err);
    // Don't block the user — still let them through
  }

  return NextResponse.json({ success: true });
}
