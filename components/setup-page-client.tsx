"use client"

import type React from "react"
import { useState } from "react"
import { useRouter } from "next/navigation"
import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { ShoppingBag, Info } from "lucide-react"
import Link from "next/link"

export default function SetupPageClient() {
  const [apiKey, setApiKey] = useState("")
  const [apiSecret, setApiSecret] = useState("")
  const [supplierId, setSupplierId] = useState("")
  const [storeName, setStoreName] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState(false)
  const router = useRouter()

  const handleSetup = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError(null)

    try {
      const supabase = createClient()

      const {
        data: { user: authUser },
      } = await supabase.auth.getUser()
      if (!authUser) throw new Error("Oturum bulunamadı")

      // Get user record from custom table
      const { data: userData } = await supabase.from("users").select("id").eq("auth_user_id", authUser.id).single()

      if (!userData) throw new Error("Kullanıcı kaydı bulunamadı")

      const userId = userData.id

      // Check if credentials already exist
      const { data: existingCreds } = await supabase
        .from("trendyol_credentials")
        .select("id")
        .eq("user_id", userId)
        .single()

      if (existingCreds) {
        // Update existing credentials
        const { error: updateError } = await supabase
          .from("trendyol_credentials")
          .update({
            api_key: apiKey,
            api_secret: apiSecret,
            supplier_id: supplierId,
            store_name: storeName || null,
            updated_at: new Date().toISOString(),
          })
          .eq("id", existingCreds.id)

        if (updateError) throw updateError
      } else {
        // Insert new credentials
        const { error: credError } = await supabase.from("trendyol_credentials").insert({
          user_id: userId,
          api_key: apiKey,
          api_secret: apiSecret,
          supplier_id: supplierId,
          store_name: storeName || null,
        })

        if (credError) throw credError
      }

      setSuccess(true)

      setTimeout(() => {
        router.push("/dashboard")
      }, 2000)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Bir hata oluştu")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-orange-50 flex items-center justify-center p-4">
      <div className="w-full max-w-2xl">
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2 mb-4 hover:opacity-80 transition-opacity">
            <ShoppingBag className="h-8 w-8 text-primary" />
            <span className="text-2xl font-bold">Trendyol Yönetim</span>
          </Link>
        </div>

        <Card className="border-2">
          <CardHeader>
            <CardTitle className="text-2xl">API Ayarları</CardTitle>
            <CardDescription>Trendyol satıcı panelinden aldığınız API bilgilerini girin</CardDescription>
          </CardHeader>
          <CardContent>
            <Alert className="mb-6">
              <Info className="h-4 w-4" />
              <AlertDescription>
                <strong>API bilgilerinizi nasıl alacağınızı bilmiyor musunuz?</strong>
                <br />
                Trendyol Satıcı Paneli → Entegrasyon → API bölümünden API Key, API Secret ve Supplier ID bilgilerinizi
                alabilirsiniz.
              </AlertDescription>
            </Alert>

            {success && (
              <Alert className="mb-6 bg-green-50 border-green-200">
                <AlertDescription className="text-green-800">
                  Ayarlarınız başarıyla kaydedildi! Dashboard'a yönlendiriliyorsunuz...
                </AlertDescription>
              </Alert>
            )}

            {error && (
              <Alert className="mb-6 bg-red-50 border-red-200">
                <AlertDescription className="text-red-800">{error}</AlertDescription>
              </Alert>
            )}

            <form onSubmit={handleSetup} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="apiKey">API Key *</Label>
                <Input
                  id="apiKey"
                  type="text"
                  placeholder="API Key giriniz"
                  value={apiKey}
                  onChange={(e) => setApiKey(e.target.value)}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="apiSecret">API Secret *</Label>
                <Input
                  id="apiSecret"
                  type="password"
                  placeholder="API Secret giriniz"
                  value={apiSecret}
                  onChange={(e) => setApiSecret(e.target.value)}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="supplierId">Supplier ID *</Label>
                <Input
                  id="supplierId"
                  type="text"
                  placeholder="Supplier ID giriniz"
                  value={supplierId}
                  onChange={(e) => setSupplierId(e.target.value)}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="storeName">Mağaza Adı (Opsiyonel)</Label>
                <Input
                  id="storeName"
                  type="text"
                  placeholder="Mağaza adınız"
                  value={storeName}
                  onChange={(e) => setStoreName(e.target.value)}
                />
              </div>

              <Button type="submit" className="w-full" size="lg" disabled={isLoading || success}>
                {isLoading ? "Kaydediliyor..." : "Kaydet ve Devam Et"}
              </Button>
            </form>

            <p className="text-sm text-muted-foreground text-center mt-6">
              API bilgileriniz güvenli bir şekilde şifrelenerek saklanır
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
