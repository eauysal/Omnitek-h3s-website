import type { Metadata } from "next"
import Link from "next/link"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { CookiePreferencesButton } from "@/components/cookie-preferences-button"
import { siteConfig } from "@/lib/seo"

const pageTitle = "Gizlilik Politikası | Omnitek H3S"
const pageDescription =
  "Omnitek H3S gizlilik politikası — hangi verileri topluyoruz, nasıl işliyoruz ve saklıyoruz."

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: {
    canonical: "/gizlilik-politikasi",
  },
  robots: {
    index: false,
    follow: true,
  },
  openGraph: {
    title: pageTitle,
    description: pageDescription,
    url: `${siteConfig.url}/gizlilik-politikasi`,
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

export default function GizlilikPolitikasiPage() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <section className="py-16 lg:py-24 pt-32 lg:pt-36">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="font-[family-name:var(--font-heading)] text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-2">
          Gizlilik Politikası
        </h1>
        {/* TODO: TEYİT — metin hukukçu incelemesinden önce yayına alındı (7 Aralık 2026; 8 Aralık'ta form
            olayının Meta'ya iletimi, 9 Aralık'ta Google Analytics 4 / Google Ads / Meta / Zaraz açıklaması
            eklendi). İnceleme sonrası metin değişirse bu tarih de güncellenecek. Hukukçuya sorulacak
            noktalar sayfada görünmez; aşağıdaki TODO: TEYİT notlarında ve ayrı kontrol listesi
            belgesinde duruyor. */}
        <p className="text-sm text-muted-foreground mb-8">Son güncelleme: 9 Aralık 2026</p>

        <div className="space-y-8 text-muted-foreground leading-relaxed">
          <section>
            <h2 className="font-semibold text-foreground text-lg mb-2">1. Topladığımız Veriler</h2>
            <p>
              Omnitek H3S misafir Wi-Fi sistemine bağlanan kullanıcılardan; ad soyad, telefon numarası ve/veya
              e-posta adresi gibi bağlantı sırasında paylaşılan iletişim bilgilerini toplar. Ayrıca 5651 sayılı
              kanun gereği bağlantı log kayıtları (IP adresi, bağlantı zamanı, cihaz bilgisi) tutulur.
            </p>
            <p className="mt-3">
              Web sitemizdeki iletişim formunu doldurduğunuzda ad soyad, telefon numarası, işletme adı, işletme
              türü ve şube sayısı bilgilerinizi; paylaşmayı tercih ederseniz pozisyon, şehir ve not bilgilerinizi
              işleriz. Formla birlikte, talebinizin bize hangi kanaldan ulaştığını anlayabilmemiz için geliş
              kaynağı bilgisi de iletilir: varsa reklam kampanyası etiketleri (UTM parametreleri), sizi sitemize
              yönlendiren sitenin adresi ve sitemizde ilk açtığınız sayfa.
            </p>
            <p className="mt-3">
              Sitemizi ziyaret ettiğinizde, sayfaların size ulaştırılabilmesi ve sitenin güvenliği için IP
              adresiniz ve tarayıcı bilgileriniz gibi teknik veriler, barındırma ve altyapı hizmeti aldığımız
              sağlayıcılar tarafından işlenir. Çerezler ve benzeri teknolojilerle işlenen veriler 5. bölümde
              anlatılmıştır.
            </p>
          </section>

          <section>
            <h2 className="font-semibold text-foreground text-lg mb-2">2. Verilerin Kullanım Amacı</h2>
            <p>
              Misafir Wi-Fi sisteminde toplanan iletişim bilgileri, işletmenizin kendi müşterilerine kampanya ve
              bilgilendirme mesajı göndermesi amacıyla işletme sahibine sağlanır. Log kayıtları yalnızca 5651
              sayılı kanun kapsamındaki yasal yükümlülüğün yerine getirilmesi ve yetkili makamların talebi
              halinde ibraz edilmesi amacıyla tutulur.
            </p>
            <p className="mt-3">
              İletişim formundan aldığımız bilgileri, talebiniz üzerine sizinle iletişime geçmek, görüşme,
              ücretsiz saha keşfi ve pilot planlamak için kullanırız. Geliş kaynağı bilgisini, hangi tanıtım
              kanallarımızın işe yaradığını değerlendirmek için kullanırız. Onay vermeniz halinde, sitemizin
              nasıl kullanıldığını anlamak için Google Analytics&apos;ten; reklamlarımızın etkisini ölçmek ve size
              ilgili içerik göstermek için Meta (Facebook/Instagram) ve Google Ads araçlarından yararlanırız (bkz.
              5. bölüm).
            </p>
          </section>

          <section>
            <h2 className="font-semibold text-foreground text-lg mb-2">3. Veri Saklama ve Güvenlik</h2>
            <p>
              Log kayıtları şifreli olarak saklanır ve kanunda öngörülen süre boyunca muhafaza edilir. Verilere
              erişim, yalnızca yetkilendirilmiş personel ve yasal makamlarla sınırlıdır.
            </p>
          </section>

          <section>
            <h2 className="font-semibold text-foreground text-lg mb-2">4. Hizmet Sağlayıcılar ve Üçüncü Taraflar</h2>
            <p>Sitemizin çalışması için aşağıdaki hizmet sağlayıcılardan yararlanırız:</p>
            <ul className="list-disc pl-5 space-y-2 mt-3">
              <li>
                <strong className="font-medium text-foreground">Formspree:</strong> iletişim formunun bize
                e-posta olarak iletilmesi.
              </li>
              <li>
                <strong className="font-medium text-foreground">Vercel:</strong> sitenin barındırılması ve
                çerez kullanmayan, kimliğinizi belirlemeyen ziyaret istatistikleri (Vercel Web Analytics).
              </li>
              <li>
                <strong className="font-medium text-foreground">Cloudflare (Cloudflare, Inc.):</strong> sitenin
                hızlı ve güvenli sunulması; çerez tercihlerinizin yönetimi ve onayınıza bağlı ölçüm araçlarının
                çalıştırılması (Cloudflare Zaraz, bkz. 5. bölüm).
              </li>
              <li>
                <strong className="font-medium text-foreground">Google (Google Ireland Ltd.):</strong>{" "}
                yalnızca onay vermeniz halinde, sitemizin kullanım istatistikleri (Google Analytics 4) ile
                reklamlarımızın etkisinin ölçülmesi (Google Ads). Google bu verileri kendi{" "}
                <a
                  href="https://policies.google.com/privacy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:underline"
                >
                  gizlilik politikası
                </a>{" "}
                kapsamında işler.
              </li>
              <li>
                <strong className="font-medium text-foreground">Meta (Meta Platforms Ireland Ltd.):</strong>{" "}
                yalnızca onay vermeniz halinde, reklamlarımızın etkisinin ölçülmesi ve size ilgili içerik
                gösterilmesi (Meta Pixel ve Conversions API). Meta bu verileri kendi{" "}
                <a
                  href="https://www.facebook.com/privacy/policy/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:underline"
                >
                  gizlilik politikası
                </a>{" "}
                kapsamında işler.
              </li>
            </ul>
            {/* TODO: TEYİT — KVKK m.9 (yurt dışına aktarım) dayanağı hukukçu tarafından netleştirilecek
                (standart sözleşme ve Kurum'a bildirim / açık rıza); metin sonuca göre güncellenecek. */}
            <p className="mt-3">
              Bu sağlayıcıların sunucuları yurt dışında bulunabilir; onayınıza bağlı ölçüm araçları için yurt
              dışına aktarım 5. bölümde açıklanmıştır. Verileriniz, burada sayılanlar ve yasal zorunluluklar
              dışında üçüncü taraflarla paylaşılmaz ve satılmaz.
            </p>
          </section>

          <section>
            <h2 className="font-semibold text-foreground text-lg mb-2">5. Çerezler ve Ölçüm Araçları</h2>
            <p>
              Çerezler, ziyaret ettiğiniz sitenin tarayıcınıza kaydettiği küçük metin dosyalarıdır. Sitemizde
              çerezlerin yanında tarayıcınızın kendi hafızası (localStorage ve sessionStorage) ve onayınıza bağlı
              ölçüm araçları da kullanılır. Kullandıklarımızı amaçlarına göre aşağıda listeliyoruz.
            </p>
            <p className="mt-3">
              Sitenin çalışması için zorunlu olmayan çerezler ve ölçüm araçları, yalnızca çerez penceresinde
              ilgili amaca açıkça onay vermeniz halinde çalışır. Pencerede hiçbir amaç önceden işaretli gelmez;
              onay vermezseniz bu araçlar çalıştırılmaz.
            </p>

            <h3 className="font-medium text-foreground mt-5 mb-1">Onayınız gerekmeyenler</h3>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <strong className="font-medium text-foreground">Çerez tercihiniz</strong> (
                <code className="font-mono text-[0.9em]">zaraz-consent</code> çerezi, Cloudflare Zaraz): çerez
                penceresinde yaptığınız seçimi saklar; böylece pencere her ziyarette yeniden açılmaz. Süresi 1
                yıldır.
              </li>
              <li>
                <strong className="font-medium text-foreground">Dil tercihiniz</strong> (
                <code className="font-mono text-[0.9em]">h3s-locale</code>, tarayıcı hafızası): sitede
                Türkçe/İngilizce seçimi yaptığınızda bu tercihi hatırlar.
              </li>
              {/* TODO: TEYİT — geliş kaynağı kaydının onay gerektirip gerektirmediği (KVKK Çerez Rehberi) hukukçuya sorulacak. */}
              <li>
                <strong className="font-medium text-foreground">Geliş kaynağı</strong> (
                <code className="font-mono text-[0.9em]">h3s-attribution</code>, oturum hafızası): siteye hangi
                kampanya veya siteden geldiğinizi tutar ve sekmeyi kapattığınızda silinir. Kimliğinizi belirleyen
                bir bilgi içermez; yalnızca iletişim formunu gönderirseniz formla birlikte bize iletilir.
              </li>
              <li>
                <strong className="font-medium text-foreground">Ziyaret istatistikleri</strong> (Vercel Web
                Analytics): çerez kullanmaz; hangi sayfaların ne sıklıkla görüntülendiğini kimliğinizi
                belirlemeden, toplu olarak ölçer.
              </li>
            </ul>

            <h3 className="font-medium text-foreground mt-5 mb-1">Onayınıza bağlı olanlar</h3>
            {/* TODO: TEYİT — Google Analytics 4, Google Ads ve Meta'ya iletilen alanlar ile bu araçların
                tarayıcıya yazdığı çerezlerin adları/süreleri, onay verilmiş bir tarayıcıda kontrol edilip
                buraya eklenecek. Ayrıca: GA4'te IP gizleme ve WhatsApp düğmesi tıklaması olayının Meta'ya
                gittiği ile Google Ads'e yalnızca form gönderildi bilgisinin gittiği Zaraz panelinden teyit
                edilecek; Google/Meta sağlayıcı adlarının (Google Ireland Ltd., Meta Platforms Ireland Ltd.)
                doğruluğu hukukçuya sorulacak. */}
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <strong className="font-medium text-foreground">Analiz ve İstatistik</strong>{" "}
                (Google Analytics 4 – Google Ireland Ltd.): sitemizin nasıl kullanıldığını, örneğin hangi
                sayfaların ne sıklıkla ziyaret edildiğini, toplu istatistiklerle anlamak için kullanılır. Yalnızca
                çerez penceresinde bu izni verirseniz çalışır. IP adresiniz Google&apos;a iletilmez (Cloudflare
                Zaraz&apos;da IP adresini gizleme ayarı açıktır).
              </li>
              <li>
                <strong className="font-medium text-foreground">Reklam ve Pazarlama</strong>{" "}
                (Meta Pixel ve Conversions API – Meta Platforms Ireland Ltd.): reklamlarımızın etkisini ölçmek, size
                ilgili içerik göstermek ve sitemizdeki işlemleri (sayfa görüntülemeleri, WhatsApp düğmesine
                tıklamalar ve iletişim formu gönderimleri) ölçmek için kullanılır. Yalnızca çerez penceresinde bu
                izni verirseniz çalışır. Onay verdiğinizde ziyaret ettiğiniz sayfanın adresi, tarayıcı bilgileriniz
                ve IP adresiniz gibi teknik veriler Cloudflare Zaraz aracılığıyla Meta&apos;ya iletilir. İletişim
                formunu gönderdiğinizde yalnızca formun gönderildiği bilgisi ile seçtiğiniz işletme türü ve şube
                sayısı iletilir; adınız, telefon numaranız, işletme adınız ve notunuz gibi form içerikleri
                Meta&apos;yla paylaşılmaz.
              </li>
              <li>
                <strong className="font-medium text-foreground">Reklam ve Pazarlama</strong>{" "}
                (Google Ads – Google Ireland Ltd.): reklamlarımızın etkisini ölçmek, size ilgili reklamlar
                göstermek ve sitemizdeki işlemleri (sayfa görüntülemeleri ve iletişim formu gönderimleri) ölçmek
                için kullanılır. Yalnızca çerez penceresinde bu izni verirseniz çalışır. Onay verdiğinizde
                ziyaret ettiğiniz sayfanın adresi, tarayıcı bilgileriniz ve IP adresiniz gibi teknik veriler
                Cloudflare Zaraz aracılığıyla Google&apos;a iletilir. İletişim formunu gönderdiğinizde yalnızca
                formun gönderildiği bilgisi iletilir; adınız, telefon numaranız, işletme adınız ve notunuz gibi
                form içerikleri Google&apos;la paylaşılmaz.
              </li>
            </ul>
            <p className="mt-3">
              Bu araçlar sitemize, etiket yönetimi altyapısı olarak Cloudflare Zaraz (Cloudflare, Inc.) üzerinden
              yüklenir. Zaraz araçları sunucu tarafında çalıştırır: veriler tarayıcınızdan Google&apos;a veya
              Meta&apos;ya doğrudan değil, Cloudflare üzerinden iletilir. Zaraz, onay vermediğiniz amaçlara ait
              araçları çalıştırmaz.
            </p>

            <h3 className="font-medium text-foreground mt-5 mb-1">Yurt dışına aktarım</h3>
            {/* TODO: TEYİT — KVKK m.9, 1 Haziran 2024'ten beri yürürlükte olan değişiklikle açık rızayı yalnızca
                arızi (ara sıra yapılan) aktarımlar için öngörüyor; düzenli aktarımlar için uygunluk kararı veya
                standart sözleşme (Kurum'a bildirim) gerekebilir. Dayanak hukukçu tarafından netleştirilecek. */}
            <p>
              Google, Meta ve Cloudflare verileri Türkiye dışında işleyebilir. Onayınıza bağlı ölçüm araçları
              kapsamında verilerinizin yurt dışına aktarımı, çerez penceresinde verdiğiniz açık rızaya dayanır
              (KVKK m.9).
            </p>

            <h3 className="font-medium text-foreground mt-5 mb-1">Saklama süreleri</h3>
            {/* TODO: TEYİT — GA4 saklama süresi "en fazla 14 ay" (GA4'te seçilebilen en uzun süre; ayar 2 veya
                14 ay olabilir). GA4 → Yönetici → Veri toplama ve değişiklik → Veri saklama'daki gerçek ayar
                kontrol edilip metin netleştirilecek. */}
            <p>
              Ölçüm araçlarıyla işlenen veriler, her sağlayıcının kendi saklama ayarları ve politikaları
              çerçevesinde saklanır. Google Analytics 4&apos;teki olay düzeyinde kullanım verileri en fazla 14 ay
              saklanır. Google Ads ve Meta&apos;ya iletilen veriler, ilgili sağlayıcının gizlilik politikasında
              belirtilen süreler boyunca saklanır. Çerez tercihiniz 1 yıl saklanır.
            </p>

            <h3 className="font-medium text-foreground mt-5 mb-1">Tercihinizi değiştirmek</h3>
            <p>
              Verdiğiniz onayı istediğiniz zaman sayfanın altındaki{" "}
              <CookiePreferencesButton className="text-primary hover:underline">Çerez Tercihleri</CookiePreferencesButton>{" "}
              bağlantısından geri alabilir veya değiştirebilirsiniz. Çerezleri ve site verilerini tarayıcınızın
              ayarlarından da silebilirsiniz; bu durumda çerez penceresi bir sonraki ziyaretinizde yeniden açılır.
            </p>
          </section>

          <section>
            <h2 className="font-semibold text-foreground text-lg mb-2">6. İletişim</h2>
            <p>
              Gizlilik politikamız hakkında sorularınız için{" "}
              <a href="mailto:info@omnitek.com.tr" className="text-primary hover:underline">
                info@omnitek.com.tr
              </a>{" "}
              adresinden bize ulaşabilirsiniz. KVKK&apos;nın 11. maddesinde sayılan haklarınız ve bunları nasıl
              kullanabileceğiniz için{" "}
              <Link href="/kvkk" className="text-primary hover:underline">
                KVKK Aydınlatma Metni
              </Link>
              &apos;ni inceleyebilirsiniz.
            </p>
          </section>
        </div>
      </div>
      </section>
      <Footer />
    </main>
  )
}
