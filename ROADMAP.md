# Tezgâhtan Tahta: yol haritası (tam zamanlı kapitalizm oyunu)

Hedef: bir insanın doğumdan ölüme oynayabileceği, bakkaldan imparatorluğa uzanan derin bir oyun. Level 120+, minimal ama güzel, sonunda 3D.

## Tamamlananlar (v5.11'e kadar)
Bölgeler, AVM, liman ve gemiler, krediler, rakip Demir Holding, ihaleler, bina birleştirme, katlar, tabela kademeleri, Holding Merkezi, stadyum ve takım, maç günü, para hareketleri defteri, toplu araç alımı, rakip işletme dosyası (çalışan, borç, risk), toplam stok, toplam çalışan, zoom ve döndürme, otomatik test.

## Sıradaki aşamalar
1. **Yeni oyun başlangıcı:** şehir adı girme, küçük bir mahalleden başlama, patron seçimi (görünüm), başlangıçta isteğe bağlı zorluk.
2. **Rakip savaşı:** erken oyunda güçlü rakipler (fiyat savaşı, arsa kapma, işçi çalma), orta oyunda yavaş ve derin ilerleme.
3. **Katlar ve bina görünümü:** her binanın kat gelişimi görsel olarak çok net, gökdelenler, çalışan siluetleri.
4. **Futbol kulübü derinliği:** lig tablosu, rakip takımlar, forma sponsoru, stadyum adı sponsorluğu (Demir Holding ve Sanayi Gross teklif verir), rakip sponsoru kaparsa gelirin düşer, stadyum gelişimi, transfer.
5. **Yönetim kadrosu:** CEO, CFO, İK, PR; belediye başkanlığı seçimi, kampanya parası, vergi ve ruhsat avantajları.
6. **Çalışan sistemi:** her binanın çalışanları, maaş, grev, sendika, eğitim, İK yönetimi.
7. **3D geçiş:** 3D patron, çalışanlara seslenme, bina içine girme, serbest kamera (şu an `3d/` klasöründe deneme sahnesi var).
8. **Uzun oyun dengesi:** Level 45, 120 gibi eşikler; her ~10 seviyede yeni mekanik; net bir hedef çizgisi (örn. Dünya Ticaret İmparatoru) ve sonrasında yeni başlangıç bonusları.

## Çalışma kuralları
- Kaynak `src/`, derleme `python3 build.py`, her yayın öncesi `./kontrol.sh`.
- Her yayında sürüm numarası artar, hata olursa ekranda kırmızı şerit çıkar.
