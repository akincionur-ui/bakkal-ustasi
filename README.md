# Bakkal Ustası: Tezgâh

Telefonda oynanan, bakkaldan imparatorluğa uzanan izometrik oyun.

## Geliştirme düzeni
- Kaynak: `src/` içindeki parçalar (sırayla birleşir). `index.html` **derleme çıktısıdır**, elle düzenlenmez.
- `python3 build.py` → `index.html` üretir.
- `./kontrol.sh` → derle + sözdizimi + duman testi (`tests/smoke.py`). Her yayından önce geçmeli.
- Oyun içinde hata olursa ekranın altında kırmızı şerit çıkar; oyun donmaz.
- Kayıt: ana kayıt + 60 sn'de bir yedek (`tezgah-3-yedek`).
