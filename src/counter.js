import { google } from "googleapis";
import dotenv from "dotenv";
dotenv.config();

const SCOPES = ["https://www.googleapis.com/auth/spreadsheets.readonly"];
const KEYFILE = "key.json";   // Keep in .gitignore

// Load service account key
const auth = new google.auth.GoogleAuth({
  keyFile: KEYFILE,
  scopes: SCOPES,
});

// Google Sheets instance
const sheets = google.sheets({ version: "v4", auth });

// Spreadsheet details
const SPREADSHEET_ID = process.env.SPREADSHEET_ID;
const RANGE = "Sheet1!H:H";
// Categories
let categoryCounts = {
  COMPS: 0,
  IT: 0,
  CSEDS: 0,
  AIDS: 0,
  AIML: 0,
  IOT: 0,
  EXTC: 0,
  MECH: 0,
  Outsider: 0,
};

// Function to fetch and count
export async function fetchCategoryCounts() {
  try {
    const response = await sheets.spreadsheets.values.get({
      spreadsheetId: SPREADSHEET_ID,
      range: RANGE,
    });

    const rows = response.data.values || [];

    // Reset counts
    for (let key in categoryCounts) {
      categoryCounts[key] = 0;
    }

    // Count categories
    rows.flat().forEach((value) => {
      if (categoryCounts.hasOwnProperty(value)) {
        categoryCounts[value]++;
      } else {
        categoryCounts["Outsider"]++;
      }
    });

    return categoryCounts;
  } catch (err) {
    console.error("Error fetching data:", err.message);
    return categoryCounts;
  }
}

// Function to get latest counts (used in routes)
export function getCounts() {
  return categoryCounts;
}
