# Canlıya alma (babana göstermek için)

Bu projeyi internette bir adrese taşımak için bir **hosting hesabı** gerekir. Ben senin adına site açıp URL üretemem; aşağıdaki adımları **sen** tamamlayınca adres oluşur.

## Önemli bilgiler

- **Google’da aranıp hemen çıkmaz.** Yeni siteler genelde günler/süre alır; `Google Search Console` ile site ekleyebilirsin.
- Uygulama **Node.js + SQLite** kullanır. Ücretsiz sunucularda disk bazen sıfırlanır; kalıcı veri için (ücretli) kalıcı disk veya veritabanı düşünülebilir.

## Seçenek A — Render.com (kolay)

1. Kodunu **GitHub**’a yükle (özel repo olabilir).
2. [render.com](https://render.com) hesabı aç → **New** → **Web Service** → GitHub repo’nu bağla.
3. **Docker** ile deploy: `Dockerfile` kökte hazır.
4. **Environment** bölümüne ekle:
   - `NODE_ENV` = `production`
   - `JWT_SECRET` = en az 16 karakter, güçlü rastgele metin
5. Deploy bitince sana `https://xxx.onrender.com` gibi bir adres verilir — bunu babana gönderirsin.

## Seçenek B — Hızlı deneme (bilgisayarın açıkken)

Bilgisayarda sunucu çalışırken **ngrok** veya **Cloudflare Tunnel** ile geçici bir `https://....ngrok.io` adresi alınabilir; bilgisayarı kapatınca kesilir.

## Yerel dosyalar

Proje klasörün (`berber-randevu`) kapatsan da kalır; yarın aynı klasörü Cursor’da açıp devam edebilirsin.
