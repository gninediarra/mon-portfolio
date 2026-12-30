import { useState, useEffect, useRef } from 'react';
import RichText from './RichText';
import './ChatBot.css';

const CHAT_API_URL = import.meta.env.VITE_CHAT_API_URL || 'http://localhost:5000/api';
const MAX_LENGTH = 500;

const TEXTS = {
  en: {
    title: "Gniné's AI Assistant",
    placeholder: 'Ask about her projects or experience…',
    send: 'Send', clear: 'Clear conversation', open: 'Open the assistant', close: 'Close the assistant',
    typing: 'Thinking…',
    waking: 'The assistant is waking up, this can take up to a minute…',
    error: 'The assistant is unavailable right now. You can email Gniné at manediarra100@gmail.com.',
    limited: 'Too many questions at once. Please try again in a minute.',
    welcome: "Hi! I'm Gniné's AI assistant. Ask me about her projects, skills or background.",
    suggestions: ['Why should we hire her?', 'What is her experience with AI agents?', 'Compare SYSGEDOC and TRAFIQ'],
  },
  fr: {
    title: 'Assistant IA de Gniné',
    placeholder: 'Une question sur ses projets, son parcours…',
    send: 'Envoyer', clear: 'Effacer la conversation', open: "Ouvrir l'assistant", close: "Fermer l'assistant",
    typing: 'Je réfléchis…',
    waking: "L'assistant se réveille, cela peut prendre jusqu'à une minute…",
    error: "L'assistant est indisponible pour le moment. Vous pouvez écrire à Gniné : manediarra100@gmail.com.",
    limited: 'Trop de questions à la fois. Réessayez dans une minute.',
    welcome: "Bonjour ! Je suis l'assistant IA de Gniné. Posez-moi vos questions sur ses projets, ses compétences ou son parcours.",
    suggestions: ['Pourquoi la recruter ?', 'Quelle est son expérience avec les agents IA ?', 'Compare SYSGEDOC et TRAFIQ'],
  },
  ar: {
    title: 'مساعد جنيه الذكي',
    placeholder: 'اسأل عن مشاريعها أو خبرتها…',
    send: 'إرسال', clear: 'مسح المحادثة', open: 'فتح المساعد', close: 'إغلاق المساعد',
    typing: 'أفكر…',
    waking: 'المساعد يستيقظ، قد يستغرق ذلك دقيقة…',
    error: 'المساعد غير متاح حالياً. يمكنك مراسلة جنيه: manediarra100@gmail.com',
    limited: 'أسئلة كثيرة دفعة واحدة. حاول مرة أخرى بعد دقيقة.',
    welcome: 'مرحباً! أنا المساعد الذكي لجنيه. اسألني عن مشاريعها أو مهاراتها أو مسيرتها.',
    suggestions: ['لماذا نوظفها؟', 'ما هي خبرتها مع وكلاء الذكاء الاصطناعي؟', 'قارن بين SYSGEDOC وTRAFIQ'],
  },
};
TEXTS.bm = {
  ...TEXTS.fr,
  title: 'Gniné ka IA dɛmɛbaga',
  placeholder: 'Ɲininkali kɛ a ka baaraw walima a ka taama kan…',
  send: 'A ci', clear: 'Kuma bɛɛ jɔsi', open: 'Dɛmɛbaga da wuli', close: 'Dɛmɛbaga datugu',
  typing: 'Ne bɛ miiri…',
  waking: 'Dɛmɛbaga bɛ wuli, o bɛ se ka miniti kelen ta…',
  error: 'Dɛmɛbaga tɛ sɔrɔ sisan. I bɛ se ka sɛbɛn ci Gniné ma: manediarra100@gmail.com.',
  limited: 'Ɲininkali ka ca kojugu. A segin miniti kelen kɔfɛ.',
  welcome: "I ni ce! Ne ye Gniné ka IA dɛmɛbaga ye. Ɲininkali kɛ a ka baaraw, a ka dɔnniyaw walima a ka taama kan. Tubabukan walima angilɛkan na, ne bɛ jaabi di ka ɲɛ kosɛbɛ.",
};

const newId = () => crypto.randomUUID();

export default function ChatBot({ lang = 'en', isDark = true }) {
  const t = TEXTS[lang] || TEXTS.en;
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [slow, setSlow] = useState(false);
  const [sessionId, setSessionId] = useState(newId);
  const [isOpen, setIsOpen] = useState(false);
  const endRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    if (messages.length) endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }, [messages, loading]);

  const open = () => {
    setIsOpen(true);
    // The free host sleeps when idle: wake it while the visitor is typing.
    fetch(`${CHAT_API_URL}/health`).catch(() => {});
    setTimeout(() => inputRef.current?.focus(), 50);
  };

  const add = message => setMessages(prev => [...prev, { id: newId(), time: Date.now(), ...message }]);

  const send = async text => {
    const message = text.trim();
    if (!message || loading) return;
    add({ type: 'user', content: message });
    setInput('');
    setLoading(true);
    const timer = setTimeout(() => setSlow(true), 6000);
    try {
      const response = await fetch(`${CHAT_API_URL}/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message, sessionId, userLang: lang }),
      });
      if (response.status === 429) add({ type: 'bot', content: t.limited, isError: true });
      else if (!response.ok) add({ type: 'bot', content: t.error, isError: true });
      else {
        const data = await response.json();
        add({ type: 'bot', content: data.response, sources: Array.isArray(data.sources) ? data.sources : [] });
      }
    } catch {
      add({ type: 'bot', content: t.error, isError: true });
    } finally {
      clearTimeout(timer);
      setSlow(false);
      setLoading(false);
    }
  };

  const clear = () => {
    fetch(`${CHAT_API_URL}/clear-session`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ sessionId }),
    }).catch(() => {});
    setSessionId(newId());
    setMessages([]);
  };

  if (!isOpen) {
    return (
      <button className="chat-bot-toggle" onClick={open} title={t.open} aria-label={t.open}>
        <span aria-hidden="true">💬</span>
      </button>
    );
  }

  return (
    <div
      className={`chat-bot-container ${isDark ? 'dark' : 'light'}`}
      dir={lang === 'ar' ? 'rtl' : 'ltr'}
      role="dialog"
      aria-label={t.title}
      onKeyDown={e => { if (e.key === 'Escape') setIsOpen(false); }}
    >
      <div className="chat-bot-header">
        <div className="chat-bot-title">
          <span className="chat-bot-icon" aria-hidden="true">🤖</span>
          <h3>{t.title}</h3>
        </div>
        <button className="chat-bot-close" onClick={() => setIsOpen(false)} aria-label={t.close}>✕</button>
      </div>

      <div className="chat-bot-messages" aria-live="polite">
        <div className="chat-message bot"><div className="message-content">{t.welcome}</div></div>
        {messages.length === 0 && (
          <div className="chat-suggestions">
            {t.suggestions.map(s => <button key={s} onClick={() => send(s)}>{s}</button>)}
          </div>
        )}
        {messages.map(m => (
          <div key={m.id} className={`chat-message ${m.type} ${m.isError ? 'error' : ''}`}>
            <div className="message-content">
              {m.type === 'bot' ? <RichText text={m.content} /> : m.content}
              {m.sources?.length > 0 && <div className="message-sources">📚 {m.sources.join(' · ')}</div>}
            </div>
            <small className="message-time">
              {new Date(m.time).toLocaleTimeString(lang === 'en' ? 'en-GB' : 'fr-FR', { hour: '2-digit', minute: '2-digit' })}
            </small>
          </div>
        ))}
        {loading && (
          <div className="chat-message bot loading">
            <div className="typing-indicator"><span /><span /><span /></div>
            <small>{slow ? t.waking : t.typing}</small>
          </div>
        )}
        <div ref={endRef} />
      </div>

      <form className="chat-bot-input" onSubmit={e => { e.preventDefault(); send(input); }}>
        <textarea
          ref={inputRef}
          value={input}
          maxLength={MAX_LENGTH}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) { e.preventDefault(); send(input); } }}
          placeholder={t.placeholder}
          aria-label={t.placeholder}
          rows="2"
        />
        <div className="chat-bot-actions">
          <button type="submit" disabled={!input.trim() || loading} className="chat-send-btn" aria-label={t.send} title={t.send}>➤</button>
          <button type="button" onClick={clear} disabled={loading || !messages.length} className="chat-clear-btn" aria-label={t.clear} title={t.clear}>🗑</button>
        </div>
      </form>
    </div>
  );
}
