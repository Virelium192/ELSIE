'use client';
import { useApp } from '@/context/AppContext';
import { useState } from 'react';
import { FlashCard } from '@/lib/types';

const sampleFlashcards: Omit<FlashCard, 'id' | 'nextReview' | 'interval' | 'easeFactor'>[] = [
  { front: 'What is Avogadro\'s number?', back: '6.022 × 10²³ — the number of particles in one mole of any substance', subject: 'Chemistry', topic: 'Stoichiometry' },
  { front: 'State Hess\'s Law', back: 'The total enthalpy change for a reaction is independent of the route taken, provided initial and final conditions are the same', subject: 'Chemistry', topic: 'Energetics' },
  { front: 'What is the formula for kinetic energy?', back: 'KE = ½mv² where m = mass (kg), v = velocity (m/s)', subject: 'Physics', topic: 'Mechanics' },
  { front: 'What are the three types of RNA?', back: 'mRNA (messenger), tRNA (transfer), rRNA (ribosomal)', subject: 'Biology', topic: 'Molecular Biology' },
  { front: 'State Newton\'s Second Law', back: 'F = ma — The net force on an object equals its mass times its acceleration', subject: 'Physics', topic: 'Mechanics' },
  { front: 'What is the quadratic formula?', back: 'x = (-b ± √(b²-4ac)) / 2a', subject: 'Mathematics', topic: 'Algebra' },
  { front: 'Define electronegativity', back: 'The ability of an atom to attract a bonding pair of electrons in a covalent bond', subject: 'Chemistry', topic: 'Bonding' },
  { front: 'What is mitosis?', back: 'Cell division producing 2 genetically identical diploid daughter cells for growth and repair', subject: 'Biology', topic: 'Cell Biology' },
  { front: 'What is Ohm\'s Law?', back: 'V = IR — Voltage equals current times resistance', subject: 'Physics', topic: 'Electricity' },
  { front: 'State the chain rule for differentiation', back: 'dy/dx = dy/du × du/dx — used for composite functions', subject: 'Mathematics', topic: 'Calculus' },
  { front: 'What is Le Chatelier\'s Principle?', back: 'If a system at equilibrium is disturbed, it will shift to counteract the change and re-establish equilibrium', subject: 'Chemistry', topic: 'Equilibrium' },
  { front: 'Define osmosis', back: 'Net movement of water molecules from a region of higher water potential to lower water potential through a partially permeable membrane', subject: 'Biology', topic: 'Transport' },
];

export default function FlashcardsPage() {
  const { state, dispatch } = useApp();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [cards, setCards] = useState<(Omit<FlashCard, 'id' | 'nextReview' | 'interval' | 'easeFactor'> & { id?: string })[]>(sampleFlashcards);
  const [showCreate, setShowCreate] = useState(false);
  const [newFront, setNewFront] = useState('');
  const [newBack, setNewBack] = useState('');
  const [reviewed, setReviewed] = useState(0);

  if (!state.user) return null;

  const currentCard = cards[currentIndex];

  const handleRate = (quality: 'easy' | 'good' | 'hard' | 'again') => {
    const xpMap = { easy: 3, good: 5, hard: 2, again: 1 };
    dispatch({ type: 'ADD_XP', payload: xpMap[quality] });
    setReviewed(r => r + 1);
    setFlipped(false);
    if (currentIndex < cards.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      setCurrentIndex(0);
    }
  };

  const addCard = () => {
    if (newFront && newBack) {
      setCards([...cards, { front: newFront, back: newBack, subject: 'Custom', topic: 'Custom' }]);
      setNewFront('');
      setNewBack('');
      setShowCreate(false);
    }
  };

  return (
    <div className="p-8 max-w-5xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold">Flashcards</h1>
          <p className="text-sm" style={{ color: 'var(--fg-muted)' }}>Spaced repetition for effective memorization</p>
        </div>
        <div className="flex items-center gap-4">
          <span className="tag tag-green">Reviewed: {reviewed}</span>
          <span className="tag tag-gold">{cards.length} cards</span>
          <button className="btn-secondary text-sm" onClick={() => setShowCreate(!showCreate)}>
            {showCreate ? 'Cancel' : '+ Create Card'}
          </button>
        </div>
      </div>

      {showCreate && (
        <div className="glass-card p-6 rounded-2xl mb-6 animate-fade-in">
          <h3 className="font-semibold mb-4">Create New Flashcard</h3>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm mb-2" style={{ color: 'var(--fg-secondary)' }}>Front (Question)</label>
              <textarea className="glass-input min-h-[80px]" value={newFront} onChange={e => setNewFront(e.target.value)} placeholder="Enter question..." />
            </div>
            <div>
              <label className="block text-sm mb-2" style={{ color: 'var(--fg-secondary)' }}>Back (Answer)</label>
              <textarea className="glass-input min-h-[80px]" value={newBack} onChange={e => setNewBack(e.target.value)} placeholder="Enter answer..." />
            </div>
          </div>
          <button className="btn-primary mt-4" onClick={addCard}>Add Card</button>
        </div>
      )}

      {/* Flashcard Display */}
      <div className="flex justify-center mb-8">
        <div
          className="w-full max-w-2xl h-80 cursor-pointer perspective-1000"
          onClick={() => setFlipped(!flipped)}
        >
          <div className={`glass-card p-8 rounded-2xl h-full flex flex-col items-center justify-center text-center transition-all duration-500 ${flipped ? 'glass-gold' : ''}`}>
            <p className="text-xs mb-4" style={{ color: 'var(--fg-muted)' }}>
              {flipped ? 'ANSWER' : 'QUESTION'} | Card {currentIndex + 1}/{cards.length}
            </p>
            <p className="text-xl font-medium mb-4" style={{ color: flipped ? 'var(--accent-gold)' : 'var(--fg-primary)' }}>
              {flipped ? currentCard?.back : currentCard?.front}
            </p>
            <div className="flex gap-2 mt-2">
              <span className="tag tag-blue">{currentCard?.subject}</span>
              <span className="tag tag-gold">{currentCard?.topic}</span>
            </div>
            <p className="text-xs mt-4" style={{ color: 'var(--fg-muted)' }}>
              {flipped ? 'Rate your recall below' : 'Click to reveal answer'}
            </p>
          </div>
        </div>
      </div>

      {/* Rating Buttons */}
      {flipped && (
        <div className="flex justify-center gap-4 mb-8 animate-fade-in">
          {[
            { label: 'Again', color: 'var(--accent-red)', quality: 'again' as const },
            { label: 'Hard', color: '#fbbf24', quality: 'hard' as const },
            { label: 'Good', color: 'var(--accent-green)', quality: 'good' as const },
            { label: 'Easy', color: 'var(--accent-blue)', quality: 'easy' as const },
          ].map(b => (
            <button key={b.label} className="px-8 py-3 rounded-xl font-semibold transition-all hover:scale-105"
              style={{ background: `${b.color}20`, border: `1px solid ${b.color}40`, color: b.color }}
              onClick={() => handleRate(b.quality)}>
              {b.label}
            </button>
          ))}
        </div>
      )}

      {/* Card List */}
      <h2 className="text-xl font-semibold mb-4">All Cards</h2>
      <div className="grid grid-cols-3 gap-3">
        {cards.map((card, i) => (
          <button key={i} className={`glass-card p-4 rounded-xl text-left text-sm ${i === currentIndex ? '' : ''}`}
            style={i === currentIndex ? { borderColor: 'var(--accent-gold)' } : {}}
            onClick={() => { setCurrentIndex(i); setFlipped(false); }}>
            <p className="font-medium truncate">{card.front}</p>
            <div className="flex gap-1 mt-2">
              <span className="text-xs px-2 py-0.5 rounded" style={{ background: 'rgba(79,143,255,0.1)', color: 'var(--accent-blue)' }}>{card.subject}</span>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
