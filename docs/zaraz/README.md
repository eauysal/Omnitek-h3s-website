# Çerez onayı (Cloudflare Zaraz)

Sitedeki çerez onay penceresi bu depoda değil, Cloudflare Zaraz'da çalışıyor. Zaraz pencereyi
Cloudflare'in kenar sunucusunda sayfaya ekliyor ve Meta Pixel'i yalnızca ziyaretçi onay verirse
yüklüyor. Bu klasördeki dosyalar Cloudflare paneline elle yapıştırılmak için hazırlandı. Sitenin
koduna dahil değiller ve derlemeye girmiyorlar.

## Dosyalar ve paneldeki yerleri

Panel yolu: Cloudflare paneli → `omnitekh3s.com` → **Zaraz** → **Consent**.

| Dosya | Paneldeki alan | Not |
|---|---|---|
| `consent-modal.css` | **Custom CSS** | Dosyanın tamamı (yorum satırları dahil) yapıştırılabilir. |
| `consent-modal-text.html` | **Consent modal text** (Türkçe) | Alan HTML kabul ediyor. |
| `consent-modal-text.en.html` | **Consent modal text**, İngilizce çevirisi | Zaraz, metin ve amaçlar için dil bazlı çeviri destekliyor; panelde varsayılan dil (**Default language**) Türkçe. Her dilin metni kendi kutusuna girilmeli (dil menüsünden seçilerek). Pencerenin dili sitenin TR/EN seçimini izliyor (aşağıda **Pencerenin dili**). |

Değişiklikler sayfanın altındaki **Save** ile kaydedilebilir. Ardından site gizli bir pencerede
açıldığında yeni görünüm kontrol edilebilir. Daha önce seçim yapılmış bir tarayıcıda pencere
otomatik açılmaz. Bu durumda sitenin alt kısmındaki **Çerez Tercihleri** bağlantısı kullanılabilir.

## Bu dosyalarda olmayan, panelden yönetilen metinler

- **Amaç (Purpose):** "Reklam ve Pazarlama" adı ve açıklaması panelde, Consent → Purposes altında
  duruyor. Açıklama ile pencere metnindeki Meta cümlesi aynı kapsamı anlatmalı (ölçüm ve ilgili içerik).
  Biri değişirse öbürünün de güncellenmesi iyi olur. Aynı kapsam sitedeki Gizlilik Politikası'nın
  5. bölümünde de anlatılıyor (`app/gizlilik-politikasi/page.tsx`); amaç veya metin değişirse
  politikanın da gözden geçirilmesi gerekir.
- **Buton adları:** Panelde **Consent button translations** altında dil bazında değiştirilebiliyor
  (Accept all, Reject all, Confirm). "Tümünü kabul et" ile "Tümünü reddet" aynı yazımda olursa
  tutarlı görünür.
- **Başlık:** "Tanımlama Bilgisi Ayarları" Zaraz'ın kendi Türkçe çevirisinden geliyor. Panelde başlık
  için bir alan görünürse "Çerez Tercihleri" yapılabilir; sitedeki bağlantının adıyla aynı olur.

## Pencerenin dili

Zaraz pencere metnini sayfa yüklenirken sunucuda, seçilen dile göre hazırlıyor. Dil, değer yoksa
tarayıcının dil ayarından (`Accept-Language`) seçiliyor. Site, dil seçimini (varsayılan TR) her
değiştiğinde `zaraz.set('__zarazConsentLanguage', 'tr' | 'en')` ile Zaraz'a bildiriyor
(`lib/i18n/language-context.tsx`). Zaraz bu değeri tarayıcıda saklıyor ve bir sonraki tam sayfa
yüklemesinde pencereyi o dilde açıyor. Bu yüzden:

- İlk ziyarette (henüz değer yokken) pencere tarayıcının dilinde açılır.
- Sitede dil değiştirildiğinde pencere bir sonraki tam sayfa yüklemesinden itibaren yeni dilde olur.
  Aynı sayfada hemen "Çerez Tercihleri"ne basılırsa pencere önceki dilde kalabilir.
- İngilizce pencerenin tamamen İngilizce görünmesi için panelde İngilizce dil seçilip metin, iki amaç
  ve buton adlarının İngilizcesi girilmeli. Eksik kalan alanlar Türkçe görünüyor.

## CSS hakkında

- Cloudflare, pencerenin sınıf adlarını belgelemiyor. `consent-modal.css` içindeki seçiciler
  7 Aralık 2026'da canlı sitedeki pencereden okundu (`.cf_modal`, `.cf_consent-buttons`,
  `.cf_button--accept` vb.). Cloudflare bunları değiştirirse pencere varsayılan görünümüne
  dönebilir. O durumda seçicilerin yeniden kontrol edilmesi gerekir.
- Renkler ve yazı tipleri sitenin kendi değerleri (`app/globals.css`). Yazı tipi olarak sitenin
  zaten yüklediği Inter ve Plus Jakarta Sans kullanılıyor. Google Fonts'tan ayrıca dosya
  çekilmiyor, yani onay penceresi açılırken üçüncü bir tarafa istek gitmiyor.
- Kabul ve Reddet butonları aynı boyutta ve yan yana. Mobilde (640px altı) pencere ekranın
  altından açılan bir panel oluyor, butonlar alt alta diziliyor ve her biri en az 48px yüksekliğinde.
- Pencere açıkken sayfanın geri kalanı (WhatsApp butonu dahil) tıklanamıyor. Zaraz pencereyi
  bu şekilde açıyor. Ziyaretçi bir seçim yaptığında pencere kapanıyor ve hiçbir şeyin önünde kalmıyor.

## Sitedeki bağlantı

Alt bilgideki **Çerez Tercihleri** / **Cookie Preferences** butonu ve Gizlilik Politikası'nın
5. bölümündeki **Çerez Tercihleri** bağlantısı aynı bileşeni kullanıyor
(`components/cookie-preferences-button.tsx`) ve `zaraz.showConsentModal()` çağırıyor. Zaraz'ın olmadığı yerlerde (localhost, `*.vercel.app`
önizlemeleri) buton hata vermiyor, yalnızca bir şey açılmıyor.
