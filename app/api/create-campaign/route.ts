import { type NextRequest, NextResponse } from "next/server"
import { createClient } from "@/lib/supabase/server"

export async function POST(request: NextRequest) {
  try {
    const { userId, campaignName, discountPercent, categoryFilter, startDate, endDate } = await request.json()

    if (!userId || !campaignName || !discountPercent) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    const supabase = await createClient()

    const { error } = await supabase.from("campaigns").insert({
      user_id: userId,
      campaign_name: campaignName,
      discount_percentage: discountPercent,
      category_filter: categoryFilter,
      start_date: startDate,
      end_date: endDate,
      is_active: false,
    })

    if (error) {
      console.error("[v0] Create campaign error:", error)
      return NextResponse.json({ error: "Database error" }, { status: 500 })
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("[v0] Create campaign error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
