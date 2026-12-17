# Tezgâhtan Tahta (eski adı: Bakkal Ustası: Tezgâh) — Devir Notu (v5.43, 18 Aralık 2026)

## Proje ve kullanıcı
- Telefonda (iPhone, Safari / Claude uygulaması) oynanan, bakkaldan imparatorluğa giden izometrik canvas oyunu. Tek dosya (`index.html`).
- Kullanıcı Türkçe yazar, kısa ve sesle yazılmış mesajlar gönderir. Cevap: Türkçe, kısa, kısa maddelerle; ilk cümle ne yapıldığını söylesin.
- Uzun vadeli hedef: mobil uygulama, 1000–5000 oyuncu. Gelir modeli: haksız avantaj yok; kozmetik, isteğe bağlı ödüllü reklam, reklamsız sürüm.
- Kullanıcının canlı kaydına dokunma. Her güncellemede `SURUM` artır.

## Teknik
- Repo: akincionur-ui/bakkal-ustasi (main). Kaynak `src/`: `00-bas.html`, `10-cekirdek.js` (çekirdek, döngü, DPR, fps), `20-sehir.js` (şehir mantığı, `SURUM` burada), `30-cizim.js` (çizim, dokunma), `40-panel.js` (panel, araçlar, nakliye, personel), `99-son.html`.
- Derleme: `python3 build.py` → `index.html`. Kontrol: `./kontrol.sh` (derleme + node --check + `tests/smoke.py`). Her yayından önce çalıştır.
- Yayın: `git add -A && git commit && git -c push.negotiate=true push -u origin main`, sonra artifact güncelle (slug `0074ec65-3a89-425b-9ee5-2a0b6dd2472e`, dosya `index.html`, `base_version` = son sürüm; son: `1797545011-0763`).
- Test: Playwright (chromium) çalışır; ağ yok, paket kurulamaz. Dokunma testlerinde rastgele olay kartları araya girebilir (oyun hatası değil). Yama için python3 -I betikleri; her değişiklik tam bir kez eşleşmeli.
- Önemli kavramlar: `S` oyun durumu; `card` kart sistemi (btns fn "yeni-kart"/"yine"); `things()` çizilen nesneler; `bosKaro`/`cityTap` dokunma; `araziBedel`, `evYik`, `araziAl`; `gazeteGoster` gazete kartı; `yeniTur` hafta başı; `gunSonu`; `KADRO`, `ARAC`, `YUK`; `nakCarpan/nakKota/nakRisk`. Oyun içi "gün" = hafta (52 haftalık sezon). Dokunma: kutu çakışmaları yüzünden en yakın boş karo/plot seçimi `cityTap_` içinde.

## Son oturumda yapılanlar (v5.13 → v5.43, özet)
Yeni oyun akışı (şehir adı, patron), sahil/turizm, gazete kartları, sponsorluk, toplu personel, patron haritada yürür, hafta birimi, lig + 3 kayıt yuvası, canlı maç, Ticaret İmparatoru hedefi + prestij, raf dizme sadeleştirme, liman antreposu, Büyük yapılar, AVM kendi 2x2 arsana, dokunma düzeltmeleri (boş karo, ayrılmış rakip arsası), küçük arsa etiketleri, konteyner fiyatı haber olayları, pil: 20 fps varsayılan / boşta 12 / canvas 1.25x / Görüntü ayarı, nakliye araç sayısı 5 ve farklı yollarda, nakliye dengesi, ev yıkma fiyatı arsaya eşit, fazla garaj için tek seferlik tazminat.

## Denge notları (gözden geçirilecek)
- Nakliye: ilk 150 araç tam ücret; sonra `1/(1+(n-150)/150)`; park yeri üst sınırı 300; haftalık tam ücretli sefer hakkı `10+6*garajSeviye+3*araç`; fazlası %35. Risk 150 araçtan sonra artar (en fazla +%30). Bakım araç başına sabit.
- Kullanıcı rakamları: 14. haftada ~700 milyon (eski açıklarla). İmparator hedefi 2 milyar sermaye; yeni denge ile yeniden ölç.
- Ev yıkma = arsa fiyatı + yıkım (50.000). Arsa fiyatı: `ARAZI*(1+sahipOlunan/6)`, sahil ×3.
- Tüm rakamlar tahmindir; gerçek oyuncu verisiyle ayarla.

## Açık işler / sıradaki plan (kullanıcı onayı: 1, 4, 5, 7)
1. İlk 10 dakika: rehber, net hedefler, hızlı ilk ödül.
4. Geri dönme sebebi: "yokken kazandın" ekranı, günlük görev, haftalık olay.
5. Gelir modeli: kozmetik (patron/bina temaları), ödüllü reklam, reklamsız sürüm; haksız avantaj yok.
7. 20–50 kişilik küçük test: geri bildirim düğmesi, ana ekrana ekle bağlantısı.
Sonra: bulut kaydı/yedek kodu (3), mağaza paketleme (6), denge (2).
Diğer fikirler: belediye başkanı seçimi, transfer/altyapı, toplu mal alma düğmesi, otomatik fazla araç sat düğmesi, AVM yeri bulucu, 3D geçiş (prototip `3d/index.html`, yayınlanmadı).

## Bilinen sınırlar
- Telefonda pil/ısınma etkisi ölçülemedi (headless ölçüm: kare süresi düştü).
- Gerçek cihazda dokunma hissi ve kayıt yuvası yenilemesi doğrulanmadı.

## v5.45–5.46 (yayında)
- İlk 10 dakika: 7 görevlik rehber (`REHBER`, `S.rehber`), yalnız yeni oyunda.
- Seviye atlama: havai fişek, sarsıntı, `fanfar()` (müzik kapalıysa susar), "yeni açıldı" listesi.
- Seviye kilitleri: `ACILIS` (1 ev/fırın, 3 manav/depo/market, 5 kafe/garaj, 7 kasap/pastane, 9+ diğerleri). Tüm kayıtlarda geçerli.
- İki rakip (`S.rk2`, `S.rb`): yalnız yeni oyunda; Demir Holding o oyunlarda çıkmaz. Denge tavanı `rakipTur` içinde.
- v5.47 (yalnız yeni oyun, `S.rk2`): dükkân personel maaşı 1/4, `XPYENI` seviye eğrisi, rakipler de maaş öder. Bot ölçümü (yaklaşık): Sv5 3. hafta, Sv7 5. hafta, Sv9 12. hafta.
- v5.49: yeni oyunda seviye toplam kazanca bağlı (`KZN`, `kazancEkle`); süre şartı kullanıcı isteğiyle yok (süre sayacı istemiyor).
