import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ShoppingBag, TrendingUp, Package, BarChart3 } from "lucide-react"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-orange-50">
      {/* Header */}
      <header className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShoppingBag className="h-8 w-8 text-primary" />
            <h1 className="text-2xl font-bold text-foreground">Trendyol Yönetim</h1>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/auth/login">
              <Button variant="outline">Giriş Yap</Button>
            </Link>
            <Link href="/auth/sign-up">
              <Button>Kayıt Ol</Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-16 md:py-24">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-4xl md:text-6xl font-bold text-balance mb-6">
            Trendyol Mağazanızı <span className="text-primary">Tek Panelden</span> Yönetin
          </h2>
          <p className="text-lg text-muted-foreground text-balance mb-8 leading-relaxed">
            Ürünlerinizi senkronize edin, siparişleri takip edin, kampanyalar oluşturun ve reklam giderlerinizi kolayca
            yönetin. Trendyol API entegrasyonu ile tüm işlemlerinizi otomatikleştirin.
          </p>
          <Link href="/auth/sign-up">
            <Button size="lg" className="text-lg px-8">
              Ücretsiz Başlayın
            </Button>
          </Link>
        </div>
      </section>

      {/* Features */}
      <section className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="border-2 hover:border-primary transition-colors">
            <CardHeader>
              <Package className="h-10 w-10 text-primary mb-2" />
              <CardTitle>Ürün Yönetimi</CardTitle>
              <CardDescription>
                Trendyol ürünlerinizi görüntüleyin, fiyatları güncelleyin ve stok takibi yapın
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="border-2 hover:border-primary transition-colors">
            <CardHeader>
              <ShoppingBag className="h-10 w-10 text-primary mb-2" />
              <CardTitle>Sipariş Takibi</CardTitle>
              <CardDescription>
                Tüm siparişlerinizi görüntüleyin, durumları takip edin ve anında bilgi alın
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="border-2 hover:border-primary transition-colors">
            <CardHeader>
              <TrendingUp className="h-10 w-10 text-primary mb-2" />
              <CardTitle>Kampanya Yönetimi</CardTitle>
              <CardDescription>
                Toplu indirim kampanyaları oluşturun, kategorilere özel indirimler yapın
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="border-2 hover:border-primary transition-colors">
            <CardHeader>
              <BarChart3 className="h-10 w-10 text-primary mb-2" />
              <CardTitle>Gelir-Gider Takibi</CardTitle>
              <CardDescription>Reklam giderlerinizi ve karınızı takip edin, detaylı raporlar alın</CardDescription>
            </CardHeader>
          </Card>
        </div>
      </section>

      {/* How It Works */}
      <section className="container mx-auto px-4 py-16 bg-secondary/30 rounded-2xl my-16">
        <h3 className="text-3xl font-bold text-center mb-12">Nasıl Çalışır?</h3>
        <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          <div className="text-center">
            <div className="bg-primary text-primary-foreground w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">
              1
            </div>
            <h4 className="font-semibold mb-2">API Bilgilerinizi Girin</h4>
            <p className="text-sm text-muted-foreground">
              Trendyol satıcı panelinden aldığınız API Key ve Secret bilgilerini girin
            </p>
          </div>

          <div className="text-center">
            <div className="bg-primary text-primary-foreground w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">
              2
            </div>
            <h4 className="font-semibold mb-2">Verileri Senkronize Edin</h4>
            <p className="text-sm text-muted-foreground">
              Ürünleriniz ve siparişleriniz otomatik olarak panele aktarılır
            </p>
          </div>

          <div className="text-center">
            <div className="bg-primary text-primary-foreground w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">
              3
            </div>
            <h4 className="font-semibold mb-2">Yönetmeye Başlayın</h4>
            <p className="text-sm text-muted-foreground">
              Kampanyalar oluşturun, fiyatları güncelleyin ve gelir-gider takibi yapın
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 py-16 text-center">
        <Card className="border-2 border-primary max-w-2xl mx-auto">
          <CardHeader>
            <CardTitle className="text-3xl">Hemen Başlayın</CardTitle>
            <CardDescription className="text-base">
              Ücretsiz hesap oluşturun ve Trendyol mağazanızı profesyonelce yönetmeye başlayın
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Link href="/auth/sign-up">
              <Button size="lg" className="w-full md:w-auto px-12">
                Hemen Başla
              </Button>
            </Link>
          </CardContent>
        </Card>
      </section>

      {/* Footer */}
      <footer className="border-t mt-16 py-8">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          <p>© 2025 Trendyol Yönetim Paneli. Tüm hakları saklıdır.</p>
          <p className="mt-2">Bu uygulama resmi Trendyol ürünü değildir.</p>
        </div>
      </footer>
    </div>
  )
}
