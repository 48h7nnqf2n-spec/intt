import { type NextRequest, NextResponse } from "next/server"
import { createClient } from "@/lib/supabase/server"

export async function POST(request: NextRequest) {
  try {
    const { userId, campaignName, amount, date, notes } = await request.json()

    if (!userId || !campaignName || !amount || !date) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    const supabase = await createClient()

    const { error } = await supabase.from("ad_expenses").insert({
      user_id: userId,
      campaign_name: campaignName,
      expense_amount: amount,
      expense_date: date,
      notes: notes || null,
    })

    if (error) {
      console.error("[v0] Add expense error:", error)
      return NextResponse.json({ error: "Database error" }, { status: 500 })
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("[v0] Add expense error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
