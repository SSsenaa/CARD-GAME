/**
 * Kart Eşleştirme Oyunu - Mantık Testleri
 * 
 * Bu dosya oyun mantığının doğru çalıştığını kontrol etmek için
 * önemli durumları test eder.
 */

// Test: Kart dağıtım algoritması
function testCardDistribution() {
  const suits = ['HEARTS', 'DIAMONDS', 'CLUBS', 'SPADES'];
  const ranks = ['ACE', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'JACK', 'QUEEN', 'KING'];
  
  console.log('🧪 TEST: Kart Dağıtım Algoritması');
  
  // Tüm 52 kartı oluştur
  let deck = [];
  for (let suit of suits) {
    for (let rank of ranks) {
      deck.push({ suit, rank });
    }
  }
  
  // Dağıt
  const piles = Array(13).fill(null).map(() => []);
  const usedRanks = Array(13).fill(null).map(() => new Set());
  
  for (let card of deck) {
    let placed = false;
    const possible = [];
    
    for (let i = 0; i < 13; i++) {
      if (piles[i].length < 4 && !usedRanks[i].has(card.rank)) {
        possible.push(i);
      }
    }
    
    if (possible.length > 0) {
      const pile = possible[Math.floor(Math.random() * possible.length)];
      piles[pile].push(card);
      usedRanks[pile].add(card.rank);
      placed = true;
    }
    
    if (!placed) {
      for (let i = 0; i < 13; i++) {
        if (piles[i].length < 4) {
          piles[i].push(card);
          break;
        }
      }
    }
  }
  
  // Kontrol 1: Her grup 4 kart mı?
  let allCardsCount = 0;
  for (let pile of piles) {
    allCardsCount += pile.length;
    if (pile.length > 4) {
      console.error('❌ HATA: Grup 4 karttan fazla!');
      return false;
    }
  }
  
  if (allCardsCount !== 52) {
    console.error(`❌ HATA: Toplam kart sayısı ${allCardsCount}/52`);
    return false;
  }
  
  // Kontrol 2: Aynı grupta aynı rank var mı?
  for (let pile of piles) {
    const ranks = pile.map(c => c.rank);
    const unique = new Set(ranks);
    if (ranks.length !== unique.size) {
      console.error('❌ HATA: Aynı grupta aynı rank kartları var!');
      return false;
    }
  }
  
  console.log('✅ Başarılı: Tüm kartlar doğru dağıtıldı');
  return true;
}

// Test: Tıkanma Durumu Kontrolü
function testStuckDetection() {
  console.log('\n🧪 TEST: Tıkanma Durumu Kontrolü');
  
  // Senaryo 1: Hiç tıkanmamış (eşleşme var)
  const piles1 = [
    [{ rank: 'A', suit: 'H' }, { rank: '2', suit: 'H' }],
    [{ rank: 'A', suit: 'D' }],
  ];
  
  // Senaryo 2: Tıkanmış (eşleşme yok)
  const piles2 = [
    [{ rank: 'A', suit: 'H' }],
    [{ rank: '2', suit: 'H' }],
    [{ rank: '3', suit: 'H' }],
  ];
  
  function checkStuck(piles) {
    const visible = piles
      .map((p, i) => p.length > 0 ? { ...p[p.length - 1], idx: i } : null)
      .filter(c => c !== null);
    
    if (visible.length < 2) return false;
    
    for (let i = 0; i < visible.length; i++) {
      for (let j = i + 1; j < visible.length; j++) {
        if (visible[i].rank === visible[j].rank) {
          return false;
        }
      }
    }
    return true;
  }
  
  if (checkStuck(piles1)) {
    console.error('❌ HATA: Eşleşme var ama tıkanmış olarak algılandı');
    return false;
  }
  
  if (!checkStuck(piles2)) {
    console.error('❌ HATA: Eşleşme yok ama tıkanmış olarak algılanmadı');
    return false;
  }
  
  console.log('✅ Başarılı: Tıkanma durumu doğru tespit edildi');
  return true;
}

// Test: Shuffle Algoritması
function testShuffleAlgorithm() {
  console.log('\n🧪 TEST: Shuffle Algoritması');
  
  // 8 kart var, 13 gruba dağıt
  const cards = Array.from({ length: 8 }, (_, i) => ({ id: i, rank: `R${i}` }));
  const newPiles = Array(13).fill(null).map(() => []);
  
  for (let i = 0; i < cards.length; i++) {
    newPiles[i % 13].push(cards[i]);
  }
  
  // Kontrol: İlk 8 grup 1 kart, geri kalanı boş
  for (let i = 0; i < 8; i++) {
    if (newPiles[i].length !== 1) {
      console.error(`❌ HATA: Grup ${i} yanlış kart sayısı`);
      return false;
    }
  }
  
  for (let i = 8; i < 13; i++) {
    if (newPiles[i].length !== 0) {
      console.error(`❌ HATA: Grup ${i} boş olmalı`);
      return false;
    }
  }
  
  console.log('✅ Başarılı: Shuffle algoritması doğru çalıştı');
  return true;
}

// Tüm testleri çalıştır
console.log('====================================');
console.log('  KAT EŞLEŞTİRME OYUNU - TEST SONUÇLARI');
console.log('====================================\n');

const results = [
  testCardDistribution(),
  testStuckDetection(),
  testShuffleAlgorithm()
];

console.log('\n====================================');
if (results.every(r => r === true)) {
  console.log('✅ TÜM TESTLER BAŞARILI!');
} else {
  console.log('❌ BAZZ TESTLER BAŞARISIZ!');
}
console.log('====================================\n');
