# kobiSTEP

(Repo adı `kobi3d`; görünen ürün adı `cmake/kobi3d.cmake` içindeki `Kobi3D_ProductName` ile tek yerden ayarlanır.)

Windows için ücretsiz, açık kaynak, hızlı 3D CAD görüntüleyici. STEP, IGES ve STL dosyalarını açar;
Windows Gezgini'nde bu dosyalar için 3D küçük resimler gösterir.
Hidroteknik'ten mühendislik ekosistemine küçük bir katkı.

Free, open source and fast 3D CAD viewer for Windows (STEP, IGES, STL) with File Explorer thumbnails.

## Temel
kobiSTEP, Fougue SAS tarafından geliştirilen [Mayo](https://github.com/fougue/mayo) projesinin bir çatalıdır
(BSD-2-Clause, bkz. `LICENSE.txt`). Mayo geliştiricilerine teşekkürler. Mayo'nun özgün README dosyası: `doc/mayo-README.md`.

Üçüncü taraf bileşenler (dinamik bağlantı): OpenCascade (LGPL-2.1, OCCT istisnasıyla), Qt (LGPL-3.0).

## kobiSTEP'e özgü dosyalar
Upstream'den (Mayo) güncelleme almayı kolaylaştırmak için değişiklikler mümkün olduğunca ayrı dosyalarda:

| Dosya | Ne işe yarar |
|---|---|
| `cmake/kobi3d.cmake`, `cmake/kobi3d_thumbnail.cmake` | Sürüm numarası, küçük resim DLL hedefi |
| `src/thumbnail/` | Windows Gezgini küçük resim eklentisi (IThumbnailProvider, yazılımsal çizim) |
| `src/app/dialog_about_kobi3d.cpp` | Hakkında penceresindeki ürün / Hidroteknik / Mayo metinleri |
| `i18n/mayo_tr.ts` | Türkçe çeviri |
| `packaging/msix/` | Microsoft Store (MSIX) manifest ve ikonları |
| `packaging/store/` | Mağaza metinleri (TR/EN) ve görselleri |
| `.github/workflows/kobi3d_windows.yml` | Windows derlemesi, taşınabilir klasör ve MSIX paketi |

Mayo dosyalarında yapılan küçük değişiklikler `Kobi3D` yorumuyla işaretlidir.

## Upstream güncellemesi
```
git remote add upstream https://github.com/fougue/mayo.git   # bir kez
git fetch upstream
git merge upstream/master
```
