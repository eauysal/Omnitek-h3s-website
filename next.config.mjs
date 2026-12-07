/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  // Güvenlik başlıkları (tüm sayfa ve dosyalar). HSTS'yi Vercel zaten gönderiyor (max-age 2 yıl), burada tekrarlanmıyor.
  // Script kısıtlayan tam bir CSP bilerek yok: Zaraz (Cloudflare'in sayfaya eklediği script) ve Next'in satır içi
  // scriptleriyle çakışabilir. CSP'den yalnızca frame-ancestors var; script/stil yüklemeyi etkilemez.
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          // Site başka bir sitenin içine gömülemez (clickjacking). frame-ancestors yeni tarayıcılar, X-Frame-Options eskiler için.
          { key: 'Content-Security-Policy', value: "frame-ancestors 'self'" },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          // Tarayıcı dosya türünü tahmin etmeye çalışmaz; sunucunun bildirdiği türe uyar.
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          // Dış sitelere yalnızca alan adı gider, sayfa yolu ve UTM'ler gitmez (site içinde tam adres kalır).
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          // Sitenin kullanmadığı tarayıcı izinleri kapalı (gömülü üçüncü taraf scriptler dahil).
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), payment=(), usb=()' },
        ],
      },
    ]
  },
  async redirects() {
    return [
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'www.omnitekh3s.com' }],
        destination: 'https://omnitekh3s.com/:path*',
        permanent: true,
      },
    ]
  },
}

export default nextConfig
