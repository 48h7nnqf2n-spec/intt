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

    // Fetch products from Trendyol
    const trendyolProducts = await trendyolAPI.getProducts()

    if (!trendyolProducts || !trendyolProducts.content) {
      return NextResponse.json({ error: "No products found" }, { status: 404 })
    }

    const supabase = await createClient()

    // Insert or update products in database
    const productsToInsert = trendyolProducts.content.map((product: any) => ({
      user_id: userId,
      trendyol_product_id: product.productCode || product.id,
      barcode: product.barcode || product.productCode,
      title: product.title,
      brand: product.brand,
      category_name: product.categoryName,
      list_price: product.listPrice || 0,
      sale_price: product.salePrice || 0,
      stock_quantity: product.quantity || 0,
      image_url: product.images?.[0] || null,
      status: product.approved ? "active" : "pending",
      synced_at: new Date().toISOString(),
    }))

    const { error } = await supabase.from("products").upsert(productsToInsert, {
      onConflict: "trendyol_product_id",
      ignoreDuplicates: false,
    })

    if (error) {
      console.error("[v0] Database error:", error)
      return NextResponse.json({ error: "Database error" }, { status: 500 })
    }

    return NextResponse.json({
      success: true,
      count: productsToInsert.length,
    })
  } catch (error) {
    console.error("[v0] Sync products error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
