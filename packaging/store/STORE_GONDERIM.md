# kobiSTEP: Microsoft Store ilk gönderim talimatı (yerel oturum için)

Bu iş kullanıcının bilgisayarında, Hidroteknik Partner Center hesabına giriş yapılmış tarayıcıyla yapılır.
Yayıncı hesabı kobiPDF'in yayımlandığı hesaptır (Publisher: `CN=119D3611-306D-4F5E-B28C-3904B4C07374`, görünen ad: Hidroteknik).

## 1. Uygulama adını ayır
Partner Center > Apps and games > New product > MSIX or PWA app > ad: **kobiSTEP**

Sonra Product management > Product identity sayfasındaki değerleri not et:
- Package/Identity/Name (beklenen: `Hidroteknik.kobiSTEP`)
- Package/Identity/Publisher (beklenen: yukarıdaki CN)

Farklıysa: `packaging/msix/AppxManifest.xml` içindeki `Name="Hidroteknik.@PRODUCT_NAME@"` ve `Publisher` değerlerini
düzelt, `cmake/kobi3d.cmake` içindeki sürümü bir artır, `master` dalına gönder. GitHub Actions yeni sürümü
Releases sayfasına koyar. (Kullanıcının kuralı: canlı dala gönderim için kullanıcıdan açık "deploy" onayı al.)

## 2. Paket
En son sürümdeki `kobiSTEP-x.y.z.0-x64-Store.msix` dosyası: https://github.com/alperalyaz/kobi3d/releases/latest

## 3. Gönderim sayfaları
- **Pricing and availability:** Ücretsiz, tüm pazarlar.
- **Properties:** Kategori: Utilities & tools (alt: File managers yoksa Productivity). Gizlilik: kişisel veri toplanmaz.
- **Age ratings:** Anketi doldur (şiddet, sohbet, veri paylaşımı yok, sonuç: herkes / 3+).
- **Packages:** Store.msix dosyasını yükle.
- **Restricted capability (runFullTrust) gerekçesi:**
  "kobiSTEP is a desktop (Win32) 3D CAD viewer built with Qt and OpenCascade. It needs runFullTrust to run as a
  desktop application and to provide a File Explorer thumbnail handler (COM surrogate) for STEP, IGES and STL files."
- **Store listings:** Türkçe (tr-TR) ve İngilizce (en-US) metinler `packaging/store/listing-tr.md` ve
  `packaging/store/listing-en.md` içinde. Store'da görünen ad "kobiSTEP: STEP, IGES, STL Viewer" (Manage app names'te ayrıldı; paketin
  `Properties/DisplayName` değerinden gelir, başlat menüsünde kısa ad "kobiSTEP" kalır).
  Ekran görüntüleri: `packaging/store/screenshots/` (tr-* Türkçe sayfaya, en-* İngilizce sayfaya, 1920x1080).
  Store logoları: `packaging/store/store-logo-1080.png` (1:1), `packaging/store/poster-720x1080.png` (2:3),
  `packaging/store/app-tile-300.png`.
- **Submission options / Notes for certification:** "Free open source 3D CAD viewer. Sample file to test:
  https://github.com/alperalyaz/kobi3d/raw/master/packaging/store/ornek_hidrolik_silindir.step"

## 4. Gönder
Submit to the Store. Sonucu (kimlik değerleri, hata varsa metni) kullanıcıya bildir.

## 5. Sonraki sürümler için otomatik gönderim (isteğe bağlı)
Partner Center > Account settings > User management > Microsoft Entra applications > yeni uygulama, rol: Manager.
Tenant ID, Client ID ve bir Key (client secret) oluştur. Bunları repo GitHub Secrets'a
`STORE_TENANT_ID`, `STORE_CLIENT_ID`, `STORE_CLIENT_SECRET`, `STORE_SELLER_ID` adlarıyla ekle; sonra bulut oturumu
CI'ya otomatik Store gönderimini ekler. Not: Microsoft'un API'si ilk gönderimin elle yapılmış olmasını şart koşar.
