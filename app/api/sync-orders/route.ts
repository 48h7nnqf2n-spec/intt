import { type NextRequest, NextResponse } from "next/server"
import { createClient } from "@/lib/supabase/server"
import { TrendyolAPI } from "@/lib/trendyol/api"

export async function POST(request: NextRequest) {
  try {
    const { userId, apiKey, apiSecret, supplierId } = await request.json()

    if (!userId || !apiKey || !apiSecret || !supplierId) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    // Initialize Trendyol API
    const trendyolAPI = new TrendyolAPI(apiKey, apiSecret, supplierId)

    // Fetch orders from Trendyol (last 30 days)
    const endDate = new Date().getTime()
    const startDate = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).getTime()

    const trendyolOrders = await trendyolAPI.getOrders(startDate.toString(), endDate.toString())

    if (!trendyolOrders || !trendyolOrders.content) {
      return NextResponse.json({
        success: true,
        count: 0,
      })
    }

    const supabase = await createClient()

    // Insert or update orders in database
    const ordersToInsert = trendyolOrders.content.map((order: any) => ({
      user_id: userId,
      trendyol_order_id: order.orderNumber || order.id,
      order_number: order.orderNumber,
      customer_name: order.customerFirstName ? `${order.customerFirstName} ${order.customerLastName}` : null,
      order_date: order.orderDate ? new Date(order.orderDate).toISOString() : null,
      total_amount: order.totalPrice || 0,
      commission_amount: order.totalPrice ? order.totalPrice * 0.15 : 0, // Estimate 15% commission
      status: order.status,
      cargo_tracking_number: order.cargoTrackingNumber || null,
      synced_at: new Date().toISOString(),
    }))

    const { error } = await supabase.from("orders").upsert(ordersToInsert, {
      onConflict: "trendyol_order_id",
      ignoreDuplicates: false,
    })

    if (error) {
      console.error("[v0] Database error:", error)
      return NextResponse.json({ error: "Database error" }, { status: 500 })
    }

    return NextResponse.json({
      success: true,
      count: ordersToInsert.length,
    })
  } catch (error) {
    console.error("[v0] Sync orders error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
