import { NextResponse } from "next/server"
import { runQuickRegistryLookup } from "@/lib/identity-check"

export const runtime = "nodejs"
export const maxDuration = 20

export async function POST(req: Request) {
  let name = ""
  let country = ""
  try {
    const body = await req.json()
    name = String(body?.name || "").slice(0, 80)
    country = String(body?.country || "").slice(0, 80)
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 })
  }

  if (!name.trim()) {
    return NextResponse.json({ error: "Please enter a name." }, { status: 400 })
  }

  const lookup = await runQuickRegistryLookup(name, country || null)
  return NextResponse.json(lookup)
}
