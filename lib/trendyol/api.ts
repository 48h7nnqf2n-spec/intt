// Trendyol API helper functions
export class TrendyolAPI {
  private apiKey: string
  private apiSecret: string
  private supplierId: string
  private baseUrl = "https://api.trendyol.com/sapigw"

  constructor(apiKey: string, apiSecret: string, supplierId: string) {
    this.apiKey = apiKey
    this.apiSecret = apiSecret
    this.supplierId = supplierId
  }

  private getAuthHeader(): string {
    const credentials = `${this.apiKey}:${this.apiSecret}`
    return `Basic ${Buffer.from(credentials).toString("base64")}`
  }

  // Get products from Trendyol
  async getProducts(page = 0, size = 50) {
    try {
      const response = await fetch(`${this.baseUrl}/suppliers/${this.supplierId}/products?page=${page}&size=${size}`, {
        headers: {
          Authorization: this.getAuthHeader(),
          "Content-Type": "application/json",
        },
      })

      if (!response.ok) {
        throw new Error(`Trendyol API error: ${response.statusText}`)
      }

      return await response.json()
    } catch (error) {
      console.error("[v0] Error fetching products from Trendyol:", error)
      throw error
    }
  }

  // Get orders from Trendyol
  async getOrders(startDate?: string, endDate?: string) {
    try {
      const params = new URLSearchParams()
      if (startDate) params.append("startDate", startDate)
      if (endDate) params.append("endDate", endDate)

      const response = await fetch(`${this.baseUrl}/suppliers/${this.supplierId}/orders?${params.toString()}`, {
        headers: {
          Authorization: this.getAuthHeader(),
          "Content-Type": "application/json",
        },
      })

      if (!response.ok) {
        throw new Error(`Trendyol API error: ${response.statusText}`)
      }

      return await response.json()
    } catch (error) {
      console.error("[v0] Error fetching orders from Trendyol:", error)
      throw error
    }
  }

  // Update product price
  async updateProductPrice(barcode: string, listPrice: number, salePrice: number) {
    try {
      const response = await fetch(`${this.baseUrl}/suppliers/${this.supplierId}/products/price-and-inventory`, {
        method: "POST",
        headers: {
          Authorization: this.getAuthHeader(),
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          items: [
            {
              barcode,
              quantity: 0,
              salePrice,
              listPrice,
            },
          ],
        }),
      })

      if (!response.ok) {
        throw new Error(`Trendyol API error: ${response.statusText}`)
      }

      return await response.json()
    } catch (error) {
      console.error("[v0] Error updating product price:", error)
      throw error
    }
  }

  // Batch update prices for multiple products
  async batchUpdatePrices(items: Array<{ barcode: string; listPrice: number; salePrice: number }>) {
    try {
      const response = await fetch(`${this.baseUrl}/suppliers/${this.supplierId}/products/price-and-inventory`, {
        method: "POST",
        headers: {
          Authorization: this.getAuthHeader(),
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ items }),
      })

      if (!response.ok) {
        throw new Error(`Trendyol API error: ${response.statusText}`)
      }

      return await response.json()
    } catch (error) {
      console.error("[v0] Error batch updating prices:", error)
      throw error
    }
  }
}
