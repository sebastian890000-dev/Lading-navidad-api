import { getChristmasInfo } from "@/services/countdown";

// GET /api/navidad?timezone=America/Bogota
export async function GET(request: Request) {
  const timezone = new URL(request.url).searchParams.get("timezone") || "UTC";
  try {
    return Response.json(await getChristmasInfo(timezone));
  } catch {
    return Response.json({ error: "No se pudo consultar la cuenta regresiva" }, { status: 502 });
  }
}
