import { type NextRequest, NextResponse } from "next/server"
import { createClient } from "@/lib/supabase/server"
import { TrendyolAPI } from "@/lib/trendyol/api"

export async function POST(request: NextRequest) {
  try {
    const { userId, items } = await request.json()

    if (!userId || !items || items.length === 0) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    const supabase = await createClient()

    // Get user credentials
    const { data: credentials } = await supabase
      .from("trendyol_credentials")
      .select("*")
      .eq("user_id", userId)
      .eq("is_active", true)
      .single()

    if (!credentials) {
      return NextResponse.json({ error: "Credentials not found" }, { status: 404 })
    }

    // Initialize Trendyol API
    const trendyolAPI = new TrendyolAPI(credentials.api_key, credentials.api_secret, credentials.supplier_id)

    // Update prices on Trendyol
    await trendyolAPI.batchUpdatePrices(items)

    // Update prices in database
    for (const item of items) {
      await supabase
        .from("products")
        .update({
          list_price: item.listPrice,
          sale_price: item.salePrice,
        })
        .eq("user_id", userId)
        .eq("barcode", item.barcode)
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("[v0] Update prices error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
