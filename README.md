# NOX — Above the rest

## Gereksinimler
- Node.js 18 veya üzeri
- npm

## Yerelde çalıştırma
1. Terminalde bu klasöre gir.
2. `npm install`
3. Yönetici şifresi belirle:
   - macOS/Linux: `export ADMIN_PASSWORD='uzun-ve-guclu-bir-sifre'`
   - Windows PowerShell: `$env:ADMIN_PASSWORD='uzun-ve-guclu-bir-sifre'`
4. `npm start`
5. `http://localhost:3000` adresini aç.

Yönetici paneli: `http://localhost:3000/admin.html`

## Ziyaretçi kayıtları ve gizlilik
- Ziyaretçi adı istenir.
- IP adresi yalnızca ziyaretçi açıkça onay kutusunu işaretlerse kaydedilir.
- Kayıtlar herkese açık değildir; yönetici paneli şifre korumalıdır.
- Veriler 30 gün sonra otomatik silinir.
- IP adresi tek başına bir kişinin kim olduğunu kesin olarak göstermez.
- Gerçek yayına almadan önce gizlilik metnini kendi kullanımına ve bulunduğun ülkenin kurallarına göre gözden geçir.
- HTTPS kullan. `trust proxy` ayarını yalnızca kullandığın hosting sağlayıcısının proxy yapısına göre yapılandır; yanlış ayar IP kayıtlarının hatalı olmasına neden olabilir.
- Yönetici şifresini paylaşma ve güçlü, benzersiz bir şifre kullan.

## Görseller
`public/nox-portrait.jpg`: yüklediğin portre.
`public/nox-banner.jpg`: yüklediğin banner görseli. Bu dosya JPEG olduğu için şu an statik; gerçek bir GIF/MP4 dosyası gönderirsen hareketli banner olarak değiştirebiliriz.

## Sosyal bağlantılar
TikTok ve Telegram bağlantıları verilen kullanıcı adına göre ayarlandı. Discord kullanıcı profil bağlantısı, Discord'un kullanıcıya özel profil URL'si verilmediği için genel Discord bağlantısına yönleniyor; profil URL'si geldiğinde değiştir.
