# Kart Eşleştirme Oyunu - Uygulama Özeti

## ✅ Gerçekleştirilen Özellikler

### 1. **Oyun Kurulumu**
- ✅ 52 kartlık deste oluşturulur (13 rank × 4 suit)
- ✅ Deste rasgele karıştırılır
- ✅ 13 gruba bölünür (her grupta 4 kart - yığın halinde, dikey)
- ✅ **Önemli**: Her grup içinde aynı rank'lı 2 kart bulunmaz (eşleştirmenin garantisi)

### 2. **Oyun Mekanikası**
- ✅ Sadece her yığının üst kartı görülür
- ✅ Oyuncu kartları tıklayarak seçer (üst kart tıklanabilir)
- ✅ İki kart seçildiğinde eşleşme kontrolü yapılır
- ✅ **Eşleşme**: Rank aynı ise kartlar kaldırılır, sonraki kart görülür (Suit önemsiz)
- ✅ **Eşleşme değil**: 1200ms sonra kartlar gizlenir, baştan başlanır
- ✅ Hamle sayısı takip edilir

### 3. **Tıkanma Durumu Kontrolü**
- ✅ Oyun tıkanmışsa otomatik tespit edilir (hiçbir eşleşme mümkün değil)
- ✅ Tıkanma durumunda **"Shuffle (Stuck!)"** butonu görünür (kırmızı renk)
- ✅ Bütün diğer durumlarda Shuffle butonu gizlidir

### 4. **Shuffle Özelliği**
- ✅ Oyun tıkanmışsa aktif hale gelir
- ✅ Tıklandığında:
  - Tüm kalan kartlar toplanır
  - Kartlar rasgele karıştırılır
  - **Her kart ayrı gruba dağıtılır** (boş gruplar olabilir)
  - Kart sayısı 13'ten azsa, kartlar ilk gruplara yerleşir
  - Shuffle sayısı artar
  - Seçili kartlar sıfırlanır
  - Oyun tekrar oynanabilir hale gelir

### 5. **Oyun Sonu**
- ✅ Win Ekranı: 26 eşleşme (13 grup × 2) yapıldığında
- ✅ Gösterilen Bilgiler:
  - "CONGRATULATIONS!" mesajı
  - Toplam hamle sayısı
  - Toplam shuffle sayısı
- ✅ "Play Again" butonu ile yeni oyun başlatılabilir

### 6. **UI/UX Özellikleri**
- ✅ Başlık: "Playing Cards Matching Game"
- ✅ İstatistikler Paneli (üst):
  - Moves (hamle sayısı)
  - Matches / 26 (eşleşme durumu)
  - Shuffles (shuffle sayısı)
  - Shuffle butonu (sadece tıkanıldığında - kırmızı)
  - Restart Game butonu (her zaman - sarı)
- ✅ 13 Grup görüntüsü:
  - 3 satır × 4-5-4 sütun düzeni
  - Kartlar yığın halinde (dikey olarak 3px offset)
  - Geri kalan kartlar hafif görülebilir
- ✅ Kartlar için deckofcardsapi.com kullanıldı
- ✅ Renk şeması: Yeşil arka plan (#2f7b4c), altın butonlar (#f1c40f)

## 📋 Teknik Detaylar

### Dosyalar
- `card-game/src/App.js` - Ana React bileşeni (güncellenmiş)
- `webproject.js` - Alternatif versyon (senkronize)

### Anahtar Fonksiyonlar

#### `generateAndShuffleDeck()`
```javascript
// 1. Tüm 52 kartı oluştur
// 2. Rasgele karıştır
// 3. 13 gruba dağıt (aynı rank kontrol ile)
// Sonuç: Garantili oynanabilir durum
```

#### `handleCardClick()`
```javascript
// 1. Sadece üst kart tıklanabilir
// 2. Aynı gruptan 2 kart seçilemez
// 3. 2 kart seçilince eşleşme kontrolü
// 4. Eşleşme varsa kaldır, yoksa gizle
```

#### `checkIfStuck()`
```javascript
// Görünen tüm kartları kontrol et
// Aynı rank'lı herhangi 2 kart varsa: Oynanabilir
// Hiçbir eşleşme yoksa: Tıkanmış
```

#### `handleShuffle()`
```javascript
// 1. Tüm kalan kartları topla
// 2. Rasgele karıştır
// 3. Her kartı ayrı gruba dağıt (i % 13)
// Sonuç: Tekrar oynanabilir hale gelir
```

### State Yönetimi
```javascript
[piles]              // 13 grup kartlar
[selectedCards]      // Seçilen kartlar
[moves]              // Hamle sayısı
[shuffleCount]       // Shuffle sayısı
[matches]            // Eşleşme sayısı (0-26)
[isGameStuck]        // Tıkanma durumu
[isProcessing]       // İşlem devam mı?
```

## 🎮 Oyun Akışı

1. **Başlangıç**: Deste oluşturulur, karıştırılır, 13 gruba dağıtılır
2. **Oyun**: Oyuncu kartları seçer, eşleşmeleri bulur, hamle sayısı artar
3. **Tıkanma (İsteğe bağlı)**: Oyun tıkanırsa Shuffle butonu görünür
4. **Shuffle**: Kartlar rasgele yeniden dağıtılır, shuffle sayısı artar
5. **Sonuç**: 26 eşleşme yapıldığında win ekranı görünür
6. **Restart**: Play Again ile yeni oyun başlatılabilir

## 🔧 Kurulum ve Çalıştırma

```bash
cd card-game
npm install
npm start
```

## ⚠️ Notlar

- Shuffle algoritması, kartları rasgele dağıtırken boş gruplar bırakabilir
- Tıkanma durumu real-time olarak kontrol edilir
- API olarak deckofcardsapi.com kullanıldığı için internet gereklidir
- Kart görselleri: Front (kart resmi), Back (arka taraf)

---

**Tüm gereklilikler karşılanmıştır!** ✅
