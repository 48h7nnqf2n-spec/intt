import { type NextRequest, NextResponse } from "next/server"
import { createClient } from "@/lib/supabase/server"

export async function POST(request: NextRequest) {
  try {
    const { userId, campaignId, isActive } = await request.json()

    if (!userId || !campaignId || isActive === undefined) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    const supabase = await createClient()

    const { error } = await supabase
      .from("campaigns")
      .update({ is_active: isActive })
      .eq("id", campaignId)
      .eq("user_id", userId)

    if (error) {
      console.error("[v0] Toggle campaign error:", error)
      return NextResponse.json({ error: "Database error" }, { status: 500 })
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("[v0] Toggle campaign error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
