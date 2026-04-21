# 🎴 Kart Eşleştirme Oyunu

Türkçe kurallarla yazılmış, React ile geliştirilmiş eğlenceli bir kart eşleştirme oyunu.

## 🎮 Oyun Kuralları

### Amaç
Rank'ı aynı olan kartları eşleştirerek oyun tahtasını temizlemek.

### Başlangıç
- 52 kartlık deste otomatik olarak karıştırılır
- Deste 13 gruba bölünür (her grupda 4 kart)
- Her grup dikey olarak yığılır
- Başlangıçta sadece her grubun üst kartı görülür

### Oyun Akışı
1. **Kart Seçme**: Görünen (üst) kartlar tıklanabilir
2. **İki Kart Seçme**: Farklı gruplardan 2 kart seçilir
3. **Eşleşme Kontrolü**:
   - **Eşleşti** ✅: Rank aynı ise kartlar kaldırılır, yığının bir sonraki kartı görülür
   - **Eşleşmedi** ❌: 1.2 saniye sonra kartlar geri gizlenir

### Eşleşme Kriteri
- **Önemli**: Rank (Ace, 2-10, Jack, Queen, King)
- **Önemsiz**: Suit (♥ Hearts, ♦ Diamonds, ♣ Clubs, ♠ Spades)
- Örnek: A♠ = A♥ = A♦ = A♣

### Shuffle Özelliği
Oyun tıkanırsa (hiçbir eşleşme yapılamıyorsa):
- 🔴 **"Shuffle (Stuck!)"** butonu görünür
- Tıklandığında:
  - Kalan tüm kartlar karıştırılır
  - Kartlar 13 gruba rasgele dağıtılır
  - Shuffle sayısı artar
  - Oyun tekrar oynanabilir hale gelir

### Oyun Sonu
- 26 eşleşme tamamlandığında oyun kazanılır
- **CONGRATULATIONS!** ekranında gösterilir:
  - Toplam hamle sayısı
  - Toplam shuffle sayısı
- "Play Again" ile yeni oyun başlatılabilir

## 🚀 Kurulum ve Çalıştırma

### Gereksinimler
- Node.js (v14 veya üzeri)
- npm

### İndirme ve Kurulum
```bash
cd card-game
npm install
npm start
```

### Derleyip Üretim Yapısı
```bash
npm run build
```

## 📊 İstatistikler

Oyun sırasında üst panelde gösterilen:
- **Moves**: Kaç hamle yapıldığı (2 kart seçiminin her biri sayılır)
- **Matches**: Tamamlanan eşleşmelerin sayısı (26/26)
- **Shuffles**: Shuffle tuşuna kaç kez basıldığı

## 🛠️ Teknik Özellikler

### Teknoloji Stack
- **React 19.2.5**: UI bileşenleri
- **deckofcardsapi.com**: Kart görselleri
- **CSS-in-JS**: Inline stillendirme

### Kart API
- Front: `https://deckofcardsapi.com/static/img/[RANK][SUIT].png`
- Back: `https://deckofcardsapi.com/static/img/back.png`

### Dosya Yapısı
```
card-game/
├── src/
│   ├── App.js          (Ana bileşen - güncellenmiş)
│   ├── App.css
│   ├── index.js
│   └── ...
├── package.json
└── public/
    └── index.html
```

## 💡 Önemli Algoritma Detayları

### 1. Grup Oluşturma (Garanti Oynanabilirlik)
```javascript
// Deste karıştırılır
// Her kart için:
//   - Aynı rank'ı olmayan gruplar bulunur
//   - Rasgele bir grup seçilir
//   - Kart oraya eklenir
// Sonuç: Her grupta farklı ranklar
```

### 2. Tıkanma Tespiti
```javascript
// Görünen kartlar bulunur
// Her 2 görünen kart çiftine kontrol edilir
// Eşleşme var mı? 
//   - Evet: Oyun sürebilir
//   - Hayır: Oyun tıkanmış
```

### 3. Shuffle Algoritması
```javascript
// Tüm kalan kartlar toplanır
// Rasgele karıştırılır
// Her kart sırayla gruplara dağıtılır
// Boş gruplar oluşabilir
```

## 🎨 Tasarım Özellikleri

- **Tema**: Yeşil masa arka planı (#2f7b4c)
- **Butonlar**:
  - Sarı (#f1c40f): Restart Game
  - Kırmızı (#e74c3c): Shuffle (Stuck!)
- **Kartlar**: Yığın halinde 3px dikey offset
- **Seçili Kartlar**: Altın kenarlı (#FFD700)
- **Responsive**: Mobil ve desktop uyumlu

## ⚙️ Özelleştirme

### Grup Sayısını Değiştirmek
`App.js` içinde satır 31-32:
```javascript
const newPiles = Array(13).fill(null).map(() => []);  // 13 yerine istenen sayı
```

### Grup Başına Kart Sayısını Değiştirmek
Satır 40:
```javascript
if (newPiles[i].length < 4 && ...)  // 4 yerine istenen sayı
```

### Renkler Değiştirmek
Render metodundaki style objelerine bakın.

## 🐛 Troubleshooting

### Kartlar Görmüyor
- İnternet bağlantısını kontrol edin (API gereklidir)
- Tarayıcı konsolunu açın (F12) ve hataları kontrol edin

### Oyun Yanıt Vermiyor
- Sayfayı yenileyin
- Tarayıcı cache'ini temizleyin
- Konsoldaki hataları kontrol edin

### Shuffle Her Zaman Aktif
- Bu normal değil, lütfen issue açın
- Kalan kartların sayısını ve durumunu kontrol edin

## 📝 Yapılmış İyileştirmeler

- ✅ Grup içinde eşleşmesiz kartlar (oyun garantili oynanabilir)
- ✅ Tıkanma durumu otomatik tespiti
- ✅ Smart Shuffle (kartlar rasgele gruplara dağıtılır)
- ✅ Shuffle sayısı takibi
- ✅ Win ekranında istatistikler
- ✅ Responsive tasarım
- ✅ Smooth animasyonlar

## 🤝 Katkıda Bulunmak

Bu proje eğitim amaçlı geliştirilmiştir. Geliştirmeler için lütfen pull request açın.

## 📄 Lisans

MIT License

---

**Eğlenceler! 🎉**
