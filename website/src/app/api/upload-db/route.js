import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";
import Database from "better-sqlite3";
import { replaceDbFromBuffer } from "@/lib/db.js";

export async function POST(req) {
  try {
    const form = await req.formData();
    const file = form.get("file");
    if (!file || typeof file.arrayBuffer !== "function") {
      return NextResponse.json({ ok: false, error: "No file uploaded" }, { status: 400 });
    }

    const buffer = Buffer.from(await file.arrayBuffer());
    const tmpPath = path.join(process.cwd(), "data", "upload-temp.db");

    // write temp and try to open for basic validation
    fs.mkdirSync(path.dirname(tmpPath), { recursive: true });
    fs.writeFileSync(tmpPath, buffer);

    let testDb = null;
    try {
      testDb = new Database(tmpPath, { readonly: true });
      testDb.prepare("SELECT name FROM sqlite_master WHERE type='table' LIMIT 1").get();
    } catch (err) {
      if (testDb) try { testDb.close(); } catch (_) {}
      fs.unlinkSync(tmpPath);
      return NextResponse.json({ ok: false, error: "Uploaded file is not a valid SQLite DB: " + err.message }, { status: 400 });
    } finally {
      if (testDb) try { testDb.close(); } catch (_) {}
    }

    // Replace live DB (this closes and reopens connection in lib/db)
    replaceDbFromBuffer(buffer);

    // cleanup
    try { fs.unlinkSync(tmpPath); } catch (_) {}

    return NextResponse.json({ ok: true, message: "Database replaced" });
  } catch (err) {
    return NextResponse.json({ ok: false, error: err.message }, { status: 500 });
  }
}
