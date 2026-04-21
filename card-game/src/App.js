import { useState, useEffect } from 'react';
import './App.css';

const suits = ['HEARTS', 'DIAMONDS', 'CLUBS', 'SPADES'];
const ranks = ['ACE', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'JACK', 'QUEEN', 'KING'];

function App() {
  const [piles, setPiles] = useState([]);
  const [selectedCards, setSelectedCards] = useState([]);
  const [moves, setMoves] = useState(0);
  const [shuffleCount, setShuffleCount] = useState(0);
  const [isProcessing, setIsProcessing] = useState(false);
  const [matches, setMatches] = useState(0);
  const [isGameStuck, setIsGameStuck] = useState(false);

  const generateAndShuffleDeck = () => {
    let newDeck = [];
    let idCounter = 0;
    
    // Tüm 52 kartı oluştur
    for (let suit of suits) {
      for (let rank of ranks) {
        newDeck.push({ id: idCounter++, suit, rank });
      }
    }
    
    // Desteyi karıştır
    newDeck.sort(() => Math.random() - 0.5);

    // 13 gruba dağıt (her grupta 4 kart, aynı rank olmayan)
    const newPiles = Array(13).fill(null).map(() => []);
    const usedRanksPerPile = Array(13).fill(null).map(() => new Set());

    for (let card of newDeck) {
      let placed = false;
      
      // İlk olarak aynı rank olmayan bir gruba koy
      const possiblePiles = [];
      for (let i = 0; i < 13; i++) {
        if (newPiles[i].length < 4 && !usedRanksPerPile[i].has(card.rank)) {
          possiblePiles.push(i);
        }
      }
      
      // Eğer mümkün gruplar varsa, birini seç
      if (possiblePiles.length > 0) {
        const randomPile = possiblePiles[Math.floor(Math.random() * possiblePiles.length)];
        newPiles[randomPile].push(card);
        usedRanksPerPile[randomPile].add(card.rank);
        placed = true;
      }
      
      // Eğer yerleştirilmezse (bu normalde olmamalı), herhangi boş yere koy
      if (!placed) {
        for (let i = 0; i < 13; i++) {
          if (newPiles[i].length < 4) {
            newPiles[i].push(card);
            break;
          }
        }
      }
    }

    setPiles(newPiles);
    setSelectedCards([]);
    setMoves(0);
    setMatches(0);
    setShuffleCount(0);
    setIsProcessing(false);
    setIsGameStuck(false);
  };

  useEffect(() => {
    generateAndShuffleDeck();
  }, []);

  // Tıkanma kontrolü
  const checkIfStuck = (currentPiles) => {
    const allCards = currentPiles.flat();
    
    if (allCards.length < 2) return false;

    const visibleCards = currentPiles.map((pile, idx) => 
      pile.length > 0 ? { ...pile[pile.length - 1], pileIndex: idx } : null
    ).filter(c => c !== null);

    if (visibleCards.length < 2) return false;

    for (let i = 0; i < visibleCards.length; i++) {
      for (let j = i + 1; j < visibleCards.length; j++) {
        if (visibleCards[i].rank === visibleCards[j].rank) {
          return false;
        }
      }
    }

    return true;
  };

  // Tıkanma durumunu takip et
  useEffect(() => {
    if (matches > 0 && matches < 26) {
      const stuck = checkIfStuck(piles);
      setIsGameStuck(stuck);
    } else if (matches === 0) {
      setIsGameStuck(false);
    }
  }, [matches, piles]);

  const handleCardClick = (pileIndex, cardIndex, card) => {
    if (isProcessing || cardIndex !== piles[pileIndex].length - 1) return;
    if (selectedCards.length === 1 && selectedCards[0].pileIndex === pileIndex) return;

    const newSelection = [...selectedCards, { pileIndex, cardIndex, card }];
    setSelectedCards(newSelection);

    if (newSelection.length === 2) {
      setMoves(prev => prev + 1);
      setIsProcessing(true);
      const card1 = newSelection[0].card;
      const card2 = newSelection[1].card;

      if (card1.rank === card2.rank) {
        setTimeout(() => {
          setPiles(prevPiles => {
            return prevPiles.map((pile, index) => {
              if (index === newSelection[0].pileIndex || index === newSelection[1].pileIndex) {
                return pile.slice(0, -1);
              }
              return pile;
            });
          });
          setMatches(prev => prev + 1);
          setSelectedCards([]);
          setIsProcessing(false);
        }, 800);
      } else {
        setTimeout(() => {
          setSelectedCards([]);
          setIsProcessing(false);
        }, 1200);
      }
    }
  };

  const handleShuffle = () => {
    if (isProcessing) return;

    setIsProcessing(true);
    setShuffleCount(prev => prev + 1);

    setTimeout(() => {
      let allCards = [];

      // Tüm kalan kartları topla
      for (let pile of piles) {
        allCards.push(...pile);
      }

      // Kartları shuffle et
      allCards.sort(() => Math.random() - 0.5);

      // Yeni piles oluştur (her kart ayrı gruba, boşluklar kalabilir)
      let newPiles = Array.from({ length: 13 }, () => []);

      for (let i = 0; i < allCards.length; i++) {
        const pileIndex = i % 13;
        newPiles[pileIndex].push(allCards[i]);
      }

      setPiles(newPiles);
      setSelectedCards([]);
      setIsProcessing(false);
    }, 500);
  };

  const renderPile = (pile, pileIndex) => (
    <div key={pileIndex} style={{ position: 'relative', width: '90px', height: '130px' }}>
      {/* Kartların bittiği yerdeki gölge/iz */}
      <div style={{ position: 'absolute', width: '90px', height: '130px', border: '2px dashed rgba(255,255,255,0.1)', borderRadius: '8px' }}></div>

      {pile.map((card, cardIndex) => {
        const isTopCard = cardIndex === pile.length - 1;
        const isFlipped = selectedCards.some(s => s.pileIndex === pileIndex && s.cardIndex === cardIndex);

        // Resim URL'lerini oluşturma (API kullanarak)
        const frontImage = `https://deckofcardsapi.com/static/img/${card.rank === '10' ? '0' : card.rank[0]}${card.suit[0]}.png`;
        const backImage = `https://deckofcardsapi.com/static/img/back.png`;

        return (
          <img
            key={card.id}
            src={isFlipped ? frontImage : backImage}
            onClick={() => handleCardClick(pileIndex, cardIndex, card)}
            alt="Playing Card"
            style={{
              position: 'absolute',
              top: `${cardIndex * 3}px`,
              left: 0,
              width: '90px',
              height: '130px',
              borderRadius: '8px',
              boxShadow: '0 4px 8px rgba(0,0,0,0.4)',
              cursor: (isTopCard && !isProcessing) ? 'pointer' : 'default',
              transition: 'transform 0.2s',
              border: isFlipped ? '2px solid gold' : '1px solid white'
            }}
          />
        );
      })}
    </div>
  );

  return (
    <div className="App" style={{ backgroundColor: '#2f7b4c', minHeight: '100vh', color: 'white', padding: '20px', fontFamily: 'sans-serif' }}>
      <h1 style={{ textAlign: 'center', marginBottom: '20px', textShadow: '2px 2px 4px rgba(0,0,0,0.5)' }}>Playing Cards Matching Game</h1>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', maxWidth: '900px', margin: '0 auto 30px', fontSize: '20px', backgroundColor: 'rgba(0,0,0,0.4)', padding: '15px 30px', borderRadius: '15px', border: '1px solid rgba(255,255,255,0.1)', gap: '10px' }}>
        <div>Moves: <strong>{moves}</strong></div>
        <div>Matches: <strong>{matches} / 26</strong></div>
        <div>Shuffles: <strong>{shuffleCount}</strong></div>
        <button onClick={handleShuffle} style={{ padding: '10px 20px', cursor: 'pointer', backgroundColor: '#3498db', border: 'none', borderRadius: '8px', fontWeight: 'bold', boxShadow: '0 2px 4px rgba(0,0,0,0.2)' }}>🔄 Shuffle</button>
        <button onClick={generateAndShuffleDeck} style={{ padding: '10px 20px', cursor: 'pointer', backgroundColor: '#f1c40f', border: 'none', borderRadius: '8px', fontWeight: 'bold', boxShadow: '0 2px 4px rgba(0,0,0,0.2)' }}>Restart Game</button>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '45px', alignItems: 'center' }}>
        <div style={{ display: 'flex', gap: '35px', justifyContent: 'center' }}>
          {piles.slice(0, 4).map((pile, i) => renderPile(pile, i))}
        </div>
        <div style={{ display: 'flex', gap: '35px', justifyContent: 'center' }}>
          {piles.slice(4, 9).map((pile, i) => renderPile(pile, i + 4))}
        </div>
        <div style={{ display: 'flex', gap: '35px', justifyContent: 'center' }}>
          {piles.slice(9, 13).map((pile, i) => renderPile(pile, i + 9))}
        </div>
      </div>

      {matches === 26 && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.9)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', zIndex: 100 }}>
          <h1 style={{ fontSize: '60px', color: '#f1c40f', marginBottom: '10px' }}>CONGRATULATIONS!</h1>
          <p style={{ fontSize: '30px', marginBottom: '20px' }}>You cleared the board!</p>
          <div style={{ fontSize: '24px', marginBottom: '30px' }}>
            <p>Total Moves: <strong>{moves}</strong></p>
            <p>Total Shuffles: <strong>{shuffleCount}</strong></p>
          </div>
          <button onClick={generateAndShuffleDeck} style={{ padding: '15px 40px', fontSize: '22px', cursor: 'pointer', backgroundColor: '#f1c40f', border: 'none', borderRadius: '10px', fontWeight: 'bold', marginTop: '30px' }}>Play Again</button>
        </div>
      )}
    </div>
  );
}

export default App;
