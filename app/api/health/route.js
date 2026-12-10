import { getSql } from "../../../lib/db";

export const dynamic = "force-dynamic";

export async function GET() {
  const headers = { "Cache-Control": "no-store" };
  try {
    await getSql()`SELECT 1`;
    return Response.json(
      { status: "ok", database: "connected", time: new Date().toISOString() },
      { status: 200, headers }
    );
  } catch (error) {
    // Detail galat hanya dicatat di log, tidak dikirim ke publik
    console.error("Health check gagal:", error.message);
    return Response.json(
      { status: "error", database: "disconnected", time: new Date().toISOString() },
      { status: 503, headers }
    );
  }
}
