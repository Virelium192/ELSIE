'use client';
import { useApp } from '@/context/AppContext';
import { useState, useRef, useEffect } from 'react';
import { ChatMessage } from '@/lib/types';
import { allSubjects } from '@/data/curricula';

const tutorResponses: Record<string, string> = {
  'hess': `**Hess's Law** states that the total enthalpy change for a reaction is independent of the route taken, provided the initial and final conditions are the same.\n\nThis means we can calculate enthalpy changes for reactions that are difficult to measure directly by combining known enthalpy changes.\n\n**Using Hess's Law:**\n1. Write the target equation\n2. Identify given equations that contain the same substances\n3. Manipulate equations (reverse, multiply) to match the target\n4. Add the enthalpy changes\n\n**Example:**\nTo find ΔH for: C(s) + 2H₂(g) → CH₄(g)\nUse combustion data:\n• C(s) + O₂(g) → CO₂(g), ΔH = -393 kJ/mol\n• H₂(g) + ½O₂(g) → H₂O(l), ΔH = -286 kJ/mol\n• CH₄(g) + 2O₂(g) → CO₂(g) + 2H₂O(l), ΔH = -890 kJ/mol\n\nΔHf = -393 + 2(-286) - (-890) = -75 kJ/mol`,
  'entropy': `**Entropy (S)** is a measure of the disorder or randomness of a system. The Second Law of Thermodynamics states that the total entropy of an isolated system always increases over time.\n\n**Key Points:**\n• Entropy increases with temperature (more molecular motion)\n• Gases have higher entropy than liquids, which have higher than solids\n• Dissolving a solid in a solvent increases entropy\n• Increasing the number of gas molecules increases entropy\n\n**Standard Entropy Change:**\nΔS° = Σ S°(products) - Σ S°(reactants)\n\n**Gibbs Free Energy:**\nΔG = ΔH - TΔS\n• If ΔG < 0: reaction is spontaneous\n• If ΔG > 0: reaction is not spontaneous\n• If ΔG = 0: system is at equilibrium`,
  'integral': `**Integration** is the reverse of differentiation. Here are the key rules:\n\n**Basic Rules:**\n• ∫ xⁿ dx = xⁿ⁺¹/(n+1) + C (n ≠ -1)\n• ∫ 1/x dx = ln|x| + C\n• ∫ eˣ dx = eˣ + C\n• ∫ sin x dx = -cos x + C\n• ∫ cos x dx = sin x + C\n\n**Definite Integrals:**\n∫ₐᵇ f(x) dx = F(b) - F(a)\n\nThe definite integral gives the signed area between the curve and the x-axis.\n\n**Example:**\n∫₁³ (x² + 2x) dx = [x³/3 + x²]₁³\n= (27/3 + 9) - (1/3 + 1)\n= 9 + 9 - 1/3 - 1\n= 16.67`,
  'photosynthesis': `**Photosynthesis** is the process by which plants convert light energy into chemical energy (glucose).\n\n**Overall Equation:**\n6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂\n(light energy + chlorophyll)\n\n**Two Stages:**\n\n**1. Light-Dependent Reactions** (in thylakoid membranes)\n• Chlorophyll absorbs light energy\n• Water is split (photolysis): 2H₂O → 4H⁺ + 4e⁻ + O₂\n• ATP and NADPH are produced\n• Oxygen is released as a byproduct\n\n**2. Light-Independent Reactions (Calvin Cycle)** (in stroma)\n• CO₂ is fixed by RuBisCO enzyme\n• CO₂ + RuBP → 2GP (3-carbon molecules)\n• GP is reduced to G3P using ATP and NADPH\n• G3P is used to make glucose and regenerate RuBP\n\n**Limiting Factors:**\n• Light intensity\n• CO₂ concentration\n• Temperature`,
  'newton': `**Newton's Laws of Motion:**\n\n**First Law (Inertia):**\nAn object at rest stays at rest, and an object in motion stays in motion at constant velocity, unless acted upon by an external force.\n\n**Second Law (F = ma):**\nThe net force on an object equals its mass times its acceleration.\nF = ma (in newtons, N)\n\n**Third Law (Action-Reaction):**\nFor every action, there is an equal and opposite reaction.\n\n**Applications:**\n• Free body diagrams: draw all forces acting on an object\n• Resolving forces: break forces into components\n• Connected particles: apply F=ma to each body separately\n\n**Example:**\nA 5 kg block on a frictionless surface has a 20 N force applied.\na = F/m = 20/5 = 4 m/s²`,
};

function getAIResponse(message: string): string {
  const lower = message.toLowerCase();
  for (const [key, response] of Object.entries(tutorResponses)) {
    if (lower.includes(key)) return response;
  }

  if (lower.includes('help') || lower.includes('explain') || lower.includes('what is') || lower.includes('how')) {
    return `Great question! Let me help you understand this concept.\n\nBased on your question about "${message.slice(0, 50)}...", here's what you need to know:\n\n1. **Understanding the basics**: Start by reviewing the fundamental definitions and principles related to this topic.\n\n2. **Key relationships**: Consider how this concept connects to other topics you've studied.\n\n3. **Practice application**: Try working through example problems step by step.\n\n4. **Exam tips**: This topic commonly appears in Paper 2 structured questions. Focus on showing your working clearly.\n\nWould you like me to:\n• Explain this in simpler terms?\n• Give you a worked example?\n• Create practice questions on this topic?\n• Provide exam-focused revision notes?\n\nJust ask and I'll help! 🎓`;
  }

  return `I'd be happy to help you with that! Here are some approaches:\n\n1. **Break it down**: Let's look at each part of your question separately\n2. **Find connections**: This relates to several key concepts in your curriculum\n3. **Practice makes perfect**: I can generate practice questions for you\n\nCould you be more specific about which part you're finding challenging? I can provide:\n• Simple explanations\n• Analogy-based learning\n• Worked examples with step-by-step solutions\n• Exam-style practice questions\n\nI'm here 24/7 to help you master any topic! 📚`;
}

export default function TutorPage() {
  const { state, dispatch } = useApp();
  const [messages, setMessages] = useState<ChatMessage[]>([
    { id: 'welcome', role: 'assistant', content: `Hello${state.user ? ', ' + state.user.name : ''}! I'm your ELSIE AI Tutor.\n\nI can help you with:\n• Explaining concepts in simple terms\n• Solving problems step by step\n• Creating revision notes and flashcards\n• Answering curriculum-specific questions\n• Exam preparation and tips\n\nWhat would you like to learn today?`, timestamp: 0 },
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [mode, setMode] = useState<'simple' | 'detailed' | 'exam' | 'analogy'>('simple');
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  if (!state.user) return null;

  const userSubjects = allSubjects.filter(s => state.user!.subjects.includes(s.id));

  const sendMessage = async () => {
    if (!input.trim()) return;
    const userMsg: ChatMessage = { id: 'msg-' + Date.now(), role: 'user', content: input, timestamp: Date.now() };
    setMessages(prev => [...prev, userMsg]);
    dispatch({ type: 'ADD_CHAT_MESSAGE', payload: userMsg });
    setInput('');
    setIsTyping(true);

    setTimeout(() => {
      const response = getAIResponse(input);
      const modePrefix = mode === 'exam' ? '📝 **Exam-Focused Explanation:**\n\n' : mode === 'analogy' ? '💡 **Analogy Mode:**\n\n' : mode === 'detailed' ? '📖 **Detailed Explanation:**\n\n' : '';
      const aiMsg: ChatMessage = { id: 'ai-' + Date.now(), role: 'assistant', content: modePrefix + response, timestamp: Date.now() };
      setMessages(prev => [...prev, aiMsg]);
      dispatch({ type: 'ADD_CHAT_MESSAGE', payload: aiMsg });
      dispatch({ type: 'ADD_XP', payload: 5 });
      setIsTyping(false);
    }, 1500);
  };

  const quickPrompts = [
    "Explain Hess's law simply",
    "Why does entropy increase?",
    "Help me solve this integral",
    "How does photosynthesis work?",
    "Explain Newton's laws",
  ];

  return (
    <div className="h-screen flex flex-col p-8 max-w-5xl mx-auto">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h1 className="text-2xl font-bold">AI Tutor</h1>
          <p className="text-sm" style={{ color: 'var(--fg-muted)' }}>24/7 intelligent assistance for all your subjects</p>
        </div>
        <div className="flex gap-2">
          {(['simple', 'detailed', 'exam', 'analogy'] as const).map(m => (
            <button key={m} className={`text-xs px-3 py-1 rounded-lg transition-all ${mode === m ? '' : ''}`}
              style={{ background: mode === m ? 'rgba(201,169,98,0.2)' : 'rgba(255,255,255,0.05)', color: mode === m ? 'var(--accent-gold)' : 'var(--fg-muted)', border: `1px solid ${mode === m ? 'rgba(201,169,98,0.3)' : 'var(--glass-border)'}` }}
              onClick={() => setMode(m)}>
              {m.charAt(0).toUpperCase() + m.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Quick Prompts */}
      <div className="flex gap-2 mb-4 overflow-x-auto">
        {quickPrompts.map(p => (
          <button key={p} className="text-xs px-3 py-2 rounded-lg whitespace-nowrap hover:bg-white/5 transition-all"
            style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid var(--glass-border)', color: 'var(--fg-secondary)' }}
            onClick={() => { setInput(p); }}>
            {p}
          </button>
        ))}
      </div>

      {/* Chat Messages */}
      <div className="flex-1 overflow-y-auto glass-card rounded-2xl p-6 mb-4 space-y-4">
        {messages.map(msg => (
          <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'} animate-fade-in`}>
            <div className={`max-w-[80%] p-4 rounded-2xl ${msg.role === 'user' ? 'glass-gold' : ''}`}
              style={{ background: msg.role === 'user' ? undefined : 'rgba(255,255,255,0.03)', border: msg.role === 'user' ? undefined : '1px solid var(--glass-border)' }}>
              {msg.role === 'assistant' && <p className="text-xs mb-2 font-semibold" style={{ color: 'var(--accent-gold)' }}>ELSIE AI</p>}
              <div className="text-sm whitespace-pre-wrap" style={{ color: 'var(--fg-secondary)' }}>
                {msg.content.split('\n').map((line, i) => {
                  if (line.startsWith('**') && line.endsWith('**')) return <p key={i} className="font-bold my-1" style={{ color: 'var(--fg-primary)' }}>{line.replace(/\*\*/g, '')}</p>;
                  if (line.startsWith('• ')) return <p key={i} className="ml-4">{line}</p>;
                  return <p key={i} className={line.trim() ? 'mb-1' : 'mb-2'}>{line}</p>;
                })}
              </div>
            </div>
          </div>
        ))}
        {isTyping && (
          <div className="flex justify-start">
            <div className="p-4 rounded-2xl" style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid var(--glass-border)' }}>
              <p className="text-sm" style={{ color: 'var(--fg-muted)' }}>ELSIE is thinking...</p>
            </div>
          </div>
        )}
        <div ref={chatEndRef} />
      </div>

      {/* Input */}
      <div className="flex gap-3">
        <div className="flex-1 relative">
          <input className="glass-input pr-12" placeholder="Ask me anything about your subjects..."
            value={input} onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && sendMessage()} />
        </div>
        <button className="btn-primary px-6" onClick={sendMessage} disabled={!input.trim()}>Send</button>
      </div>

      <div className="flex gap-2 mt-2">
        <span className="text-xs" style={{ color: 'var(--fg-muted)' }}>Subjects: </span>
        {userSubjects.map(s => (
          <span key={s.id} className="text-xs px-2 py-1 rounded" style={{ background: 'rgba(201,169,98,0.1)', color: 'var(--accent-gold)' }}>{s.icon} {s.name}</span>
        ))}
      </div>
    </div>
  );
}
