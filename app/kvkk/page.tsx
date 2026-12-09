import type { Metadata } from "next"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { CookiePreferencesButton } from "@/components/cookie-preferences-button"
import { siteConfig } from "@/lib/seo"

const pageTitle = "KVKK Aydınlatma Metni | Omnitek H3S"
const pageDescription =
  "6698 sayılı Kişisel Verilerin Korunması Kanunu kapsamında Omnitek H3S aydınlatma metni."

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: {
    canonical: "/kvkk",
  },
  robots: {
    index: false,
    follow: true,
  },
  openGraph: {
    title: pageTitle,
    description: pageDescription,
    url: `${siteConfig.url}/kvkk`,
    siteName: siteConfig.name,
    locale: siteConfig.locale,
    type: siteConfig.ogType,
    images: [siteConfig.defaultImage],
  },
  twitter: {
    title: pageTitle,
    description: pageDescription,
    images: [siteConfig.defaultImage.url],
  },
}

export default function KvkkPage() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <section className="py-16 lg:py-24 pt-32 lg:pt-36">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="font-[family-name:var(--font-heading)] text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-8">
          KVKK Aydınlatma Metni
        </h1>

        <div className="space-y-8 text-muted-foreground leading-relaxed">
          <section>
            <h2 className="font-semibold text-foreground text-lg mb-2">1. Veri Sorumlusu</h2>
            <p>
              6698 sayılı Kişisel Verilerin Korunması Kanunu ("KVKK") uyarınca, misafir Wi-Fi hizmeti sunulan
              işletme ve bu hizmeti teknik olarak sağlayan Omnitek Telekom, kişisel verilerinizin işlenmesi
              bakımından veri sorumlusu sıfatını taşımaktadır.
            </p>
          </section>

          <section>
            <h2 className="font-semibold text-foreground text-lg mb-2">2. İşlenen Kişisel Veriler</h2>
            <p>
              Misafir ağına bağlanırken paylaştığınız ad soyad, telefon numarası, e-posta adresi ile bağlantı
              log kayıtlarınız (IP adresi, MAC adresi, bağlantı zaman damgası) işlenmektedir. Web sitemizdeki
              iletişim formunu doldurduğunuzda ayrıca ad soyad, telefon numarası, işletme adı, işletme türü ve
              şube sayısı bilgileriniz; paylaşmayı tercih ederseniz pozisyon, şehir ve not bilgileriniz ile
              talebinizin bize hangi kanaldan ulaştığını gösteren geliş kaynağı bilgisi işlenir.
            </p>
            <p className="mt-3">
              Web sitemizi ziyaret ettiğinizde IP adresiniz ve tarayıcı bilgileriniz gibi teknik veriler,
              barındırma ve altyapı hizmeti aldığımız sağlayıcılar tarafından işlenir. Çerez penceresinde onay
              vermeniz halinde ayrıca ziyaret ettiğiniz sayfalar, tarayıcı ve cihaz bilgileriniz ile sitemizdeki
              işlemleriniz (sayfa görüntüleme, WhatsApp düğmesine tıklama, iletişim formunu gönderme) gibi
              kullanım verileriniz işlenir. İletişim formunu gönderdiğinizde ölçüm araçlarına yalnızca formun
              gönderildiği bilgisi ile işletme türü ve şube sayısı iletilir; ad, telefon, işletme adı ve not gibi
              form içerikleri iletilmez.
            </p>
          </section>

          <section>
            <h2 className="font-semibold text-foreground text-lg mb-2">3. İşleme Amacı ve Hukuki Sebep</h2>
            <p>
              Verileriniz; 5651 sayılı kanun kapsamındaki yasal yükümlülüğün yerine getirilmesi, ağ güvenliğinin
              sağlanması, talebiniz halinde işletmenin sizinle pazarlama amaçlı iletişim kurabilmesi ve
              tarafımıza ilettiğiniz talepler doğrultusunda sizinle iletişime geçilebilmesi hukuki sebeplerine
              dayanarak işlenmektedir.
            </p>
            <p className="mt-3">
              Web sitemizin kullanımına ilişkin istatistiklerin çıkarılması (Google Analytics 4) ile
              reklamlarımızın etkisinin ve sitemizdeki işlemlerin ölçülmesi (Meta Pixel, Conversions API ve Google
              Ads), çerez penceresinde vereceğiniz açık rızaya (KVKK m.5/1) dayanır. Bu araçlar onay vermediğiniz
              sürece çalıştırılmaz. Açık rızanızı istediğiniz zaman sayfanın altındaki{" "}
              <CookiePreferencesButton className="text-primary hover:underline">Çerez Tercihleri</CookiePreferencesButton>{" "}
              bağlantısından geri alabilirsiniz.
            </p>
          </section>

          <section>
            <h2 className="font-semibold text-foreground text-lg mb-2">4. Veri Aktarımı</h2>
            <p>
              Kişisel verileriniz, yalnızca yetkili kamu kurum ve kuruluşlarının talebi halinde ve mevzuatın
              öngördüğü sınırlar içinde ilgili makamlarla paylaşılır. İletişim formu verileriniz, formu işleme
              almamızı sağlayan Formspree adlı hizmet sağlayıcı üzerinden bize ulaştırılır.
            </p>
            <p className="mt-3">
              Çerez penceresinde onay vermeniz halinde, kullanım verileriniz etiket yönetimi altyapımız Cloudflare
              Zaraz (Cloudflare, Inc.) aracılığıyla Google Analytics 4 ve Google Ads için Google Ireland
              Ltd.&apos;ye ve Meta Pixel / Conversions API için Meta Platforms Ireland Ltd.&apos;ye aktarılır.
            </p>
            {/* TODO: TEYİT — Google Ireland Ltd. ve Meta Platforms Ireland Ltd. adlarının doğruluğu ile bu
                şirketlerin veri sorumlusu mu veri işleyen mi sayılacağı hukukçuya sorulacak. */}
            {/* TODO: TEYİT — KVKK m.9, 1 Haziran 2024'ten beri yürürlükte olan değişiklikle açık rızayı yalnızca
                arızi (ara sıra yapılan) aktarımlar için öngörüyor; düzenli aktarımlar için uygunluk kararı veya
                standart sözleşme (Kurum'a bildirim) gerekebilir. Formspree / Vercel / Cloudflare aktarımlarının
                dayanağı da hukukçu tarafından netleştirilecek; metin sonuca göre güncellenecek. */}
            <p className="mt-3">
              Bu sağlayıcılar ile Formspree, Vercel ve Cloudflare gibi altyapı sağlayıcılarımız verileri Türkiye
              dışında işleyebilir. Onayınıza bağlı ölçüm araçları kapsamında verilerinizin yurt dışına aktarımı,
              çerez penceresinde verdiğiniz açık rızaya dayanır (KVKK m.9). Verileriniz satılmaz ve
              burada sayılanlar ile yasal zorunluluklar dışında üçüncü taraflara aktarılmaz.
            </p>
          </section>

          <section>
            <h2 className="font-semibold text-foreground text-lg mb-2">5. Haklarınız</h2>
            <p>
              KVKK'nın 11. maddesi uyarınca; kişisel verilerinizin işlenip işlenmediğini öğrenme, işlenmişse
              buna ilişkin bilgi talep etme, işlenme amacını ve amacına uygun kullanılıp kullanılmadığını öğrenme,
              yurt içinde veya yurt dışında aktarıldığı üçüncü kişileri bilme, eksik veya yanlış işlenmişse
              düzeltilmesini isteme, KVKK'da öngörülen şartlar çerçevesinde silinmesini veya yok edilmesini
              isteme, düzeltme, silme veya yok etme işlemlerinin verilerin aktarıldığı üçüncü kişilere
              bildirilmesini isteme, işlenen verilerin münhasıran otomatik sistemlerle analiz edilmesi sonucu
              aleyhinize bir sonucun ortaya çıkmasına itiraz etme ve kanuna aykırı işleme sebebiyle zarara
              uğramanız halinde zararın giderilmesini talep etme haklarına sahipsiniz.
            </p>
          </section>

          <section>
            <h2 className="font-semibold text-foreground text-lg mb-2">6. Başvuru</h2>
            <p>
              Haklarınızı kullanmak için{" "}
              <a href="mailto:info@omnitek.com.tr" className="text-primary hover:underline">
                info@omnitek.com.tr
              </a>{" "}
              adresine yazılı olarak başvurabilirsiniz.
            </p>
          </section>
        </div>
      </div>
      </section>
      <Footer />
    </main>
  )
}
