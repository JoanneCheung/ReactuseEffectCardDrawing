import { useState, useEffect, useRef } from 'react';

export default function App() {
  const [deckId, setDeckId] = useState(null);
  const [cards, setCards] = useState([]);
  const [remaining, setRemaining] = useState(52);
  const [isShuffling, setIsShuffling] = useState(false);
  const [isDrawing, setIsDrawing] = useState(false);
  const drawIntervalRef = useRef(null);

  // Create a new deck when component mounts
  useEffect(() => {
    async function createDeck() {
      try {
        const response = await fetch('https://deckofcardsapi.com/api/deck/new/shuffle/?deck_count=1');
        const data = await response.json();
        setDeckId(data.deck_id);
        setRemaining(data.remaining);
      } catch (error) {
        console.error('Error creating deck:', error);
      }
    }
    createDeck();
  }, []);

  // Clean up interval on unmount
  useEffect(() => {
    return () => {
      if (drawIntervalRef.current) {
        clearInterval(drawIntervalRef.current);
      }
    };
  }, []);

  async function drawCard() {
    if (!deckId) return;

    if (remaining === 0) {
      alert('Error: no cards remaining!');
      if (drawIntervalRef.current) {
        clearInterval(drawIntervalRef.current);
        drawIntervalRef.current = null;
        setIsDrawing(false);
      }
      return;
    }

    try {
      const response = await fetch(`https://deckofcardsapi.com/api/deck/${deckId}/draw/?count=1`);
      const data = await response.json();
      
      if (data.success) {
        setCards(prevCards => [...prevCards, ...data.cards]);
        setRemaining(data.remaining);
        
        if (data.remaining === 0 && drawIntervalRef.current) {
          clearInterval(drawIntervalRef.current);
          drawIntervalRef.current = null;
          setIsDrawing(false);
        }
      }
    } catch (error) {
      console.error('Error drawing card:', error);
    }
  }

  async function shuffleDeck() {
    if (!deckId) return;

    setIsShuffling(true);
    
    // Stop drawing if in progress
    if (drawIntervalRef.current) {
      clearInterval(drawIntervalRef.current);
      drawIntervalRef.current = null;
      setIsDrawing(false);
    }

    try {
      const response = await fetch(`https://deckofcardsapi.com/api/deck/${deckId}/shuffle/`);
      const data = await response.json();
      
      if (data.success) {
        setCards([]);
        setRemaining(data.remaining);
      }
    } catch (error) {
      console.error('Error shuffling deck:', error);
    } finally {
      setIsShuffling(false);
    }
  }

  function toggleAutoDrawing() {
    if (isDrawing) {
      // Stop drawing
      if (drawIntervalRef.current) {
        clearInterval(drawIntervalRef.current);
        drawIntervalRef.current = null;
      }
      setIsDrawing(false);
    } else {
      // Start drawing
      if (remaining === 0) {
        alert('Error: no cards remaining!');
        return;
      }
      
      setIsDrawing(true);
      drawCard(); // Draw first card immediately
      drawIntervalRef.current = setInterval(() => {
        drawCard();
      }, 1000);
    }
  }

  return (
    <div className="min-h-screen bg-green-800 p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-white text-center mb-8">
          Card Drawing App
        </h1>
        
        <div className="text-center mb-8">
          <p className="text-white text-xl mb-4">
            Cards Remaining: {remaining}
          </p>
          
          <div className="space-x-4">
            <button
              onClick={toggleAutoDrawing}
              disabled={isShuffling}
              className="bg-blue-500 hover:bg-blue-600 disabled:bg-gray-400 text-white font-bold py-2 px-6 rounded"
            >
              {isDrawing ? 'Stop Drawing' : 'Start Drawing'}
            </button>
            
            <button
              onClick={shuffleDeck}
              disabled={isShuffling || isDrawing}
              className="bg-purple-500 hover:bg-purple-600 disabled:bg-gray-400 text-white font-bold py-2 px-6 rounded"
            >
              {isShuffling ? 'Shuffling...' : 'Shuffle Deck'}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-8 gap-2 justify-items-center max-w-6xl mx-auto">
          {cards.map((card, idx) => (
            <div
              key={`${card.code}-${idx}`}
              className="transform transition-all duration-300"
              style={{
                animation: `cardAppear 0.3s ease-out ${idx * 0.1}s backwards`
              }}
            >
              <img
                src={card.image}
                alt={`${card.value} of ${card.suit}`}
                className="w-20 h-auto rounded shadow-lg"
              />
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes cardAppear {
          from {
            opacity: 0;
            transform: translateY(-20px) scale(0.8);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }
      `}</style>
    </div>
  );
}