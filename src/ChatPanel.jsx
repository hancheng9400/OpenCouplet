import React, { useState, useRef, useEffect, useCallback } from 'react';

const DIFY_API_URL = '/api/dify/v1/chat-messages';
const DIFY_API_KEY = import.meta.env.VITE_DIFY_API_KEY;

const INK_CHARS = [
  '楹', '联', '诗', '词', '墨', '韵', '风', '雅',
  '山', '水', '云', '月', '松', '竹', '梅', '兰',
  '亭', '阁', '楼', '台', '雪', '雨', '烟', '波',
  '禅', '道', '清', '幽', '古', '远', '梦', '影',
];

function InkAnimation() {
  const particles = useRef([]);

  if (particles.current.length === 0) {
    const charPool = [...INK_CHARS];
    for (let i = charPool.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [charPool[i], charPool[j]] = [charPool[j], charPool[i]];
    }
    particles.current = Array.from({ length: 22 }, (_, i) => ({
      id: i,
      char: charPool[i % charPool.length],
      left: 3 + Math.random() * 94,
      delay: Math.random() * 14,
      duration: 10 + Math.random() * 16,
      size: 1.4 + Math.random() * 4.0,
      peakOpacity: 0.06 + Math.random() * 0.16,
      blur: i < 8 ? Math.random() * 1.5 : 0.8 + Math.random() * 3.2,
      drift: -18 + Math.random() * 36,
      useDrift: i % 2 === 0,
    }));
  }

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" style={{ perspective: '700px' }}>
      {particles.current.map((p) => (
        <span
          key={p.id}
          className="absolute font-headline select-none"
          style={{
            left: `${p.left}%`,
            bottom: '-10%',
            fontSize: `${p.size}rem`,
            filter: `blur(${p.blur}px)`,
            color: '#4a4a4a',
            fontFamily: "'Noto Serif SC', 'KaiTi', 'STKaiti', serif",
            animation: p.useDrift
              ? `inkDrift ${p.duration}s ${p.delay}s linear infinite`
              : `inkRise ${p.duration}s ${p.delay}s linear infinite`,
            animationName: p.useDrift ? 'inkDrift' : 'inkRise',
            animationDuration: `${p.duration}s`,
            animationDelay: `${p.delay}s`,
            animationTimingFunction: 'linear',
            animationIterationCount: 'infinite',
            writingMode: 'vertical-rl',
            letterSpacing: '0.15em',
            '--ink-peak': p.peakOpacity,
          }}
        >
          {p.char}
        </span>
      ))}
    </div>
  );
}

const DAILY_LIMIT = 10;
const STORAGE_KEY = 'opencouplet_daily_quota';

function getQuota() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { date: '', count: 0 };
    return JSON.parse(raw);
  } catch {
    return { date: '', count: 0 };
  }
}

function saveQuota(quota) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(quota));
  } catch {
    // storage full or disabled, silently fail
  }
}

function stripThink(text) {
  return text.replace(/<think>[\s\S]*?<\/think>/g, '').trim();
}

function ChatPanel({ onClose }) {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [conversationId, setConversationId] = useState('');
  const [quota, setQuota] = useState(() => {
    const saved = getQuota();
    const today = new Date().toDateString();
    if (saved.date !== today) {
      const fresh = { date: today, count: 0 };
      saveQuota(fresh);
      return fresh;
    }
    return saved;
  });
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  const remaining = Math.max(0, DAILY_LIMIT - quota.count);
  const quotaExhausted = remaining <= 0;

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = useCallback(async () => {
    const text = input.trim();
    if (!text || loading || quotaExhausted) return;

    const today = new Date().toDateString();
    if (quota.date !== today) {
      const fresh = { date: today, count: 1 };
      setQuota(fresh);
      saveQuota(fresh);
    } else {
      const updated = { date: today, count: quota.count + 1 };
      setQuota(updated);
      saveQuota(updated);
    }

    setInput('');
    setMessages((prev) => [...prev, { role: 'user', content: text }]);
    setLoading(true);

    const assistantMsg = { role: 'assistant', content: '' };
    setMessages((prev) => [...prev, assistantMsg]);

    try {
      const response = await fetch(DIFY_API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${DIFY_API_KEY}`,
        },
        body: JSON.stringify({
          inputs: {},
          query: text,
          response_mode: 'streaming',
          conversation_id: conversationId,
          user: 'visitor',
        }),
      });

      if (!response.ok) {
        const errText = await response.text();
        console.error('Dify API Error:', response.status, errText);
        throw new Error(`API error ${response.status}: ${errText}`);
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let buffer = '';
      let accumulated = '';

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split('\n');
        buffer = lines.pop() || '';

        for (const line of lines) {
          if (!line || !line.startsWith('data: ')) continue;
          try {
            const data = JSON.parse(line.slice(6));
            console.log('Dify SSE:', data.event, JSON.stringify(data.answer)?.slice(0, 30));

            if ((data.event === 'message' || data.event === 'agent_message') && data.answer) {
              accumulated += data.answer;
              setMessages((prev) => {
                const updated = [...prev];
                updated[updated.length - 1] = {
                  ...updated[updated.length - 1],
                  content: accumulated,
                };
                return updated;
              });
            } else if (data.event === 'message_end') {
              setConversationId(data.conversation_id || conversationId);
            } else if (data.event === 'error') {
              console.error('Dify stream error:', data);
              throw new Error(data.message || 'Stream error');
            }
          } catch (e) {
            // skip parse errors on partial chunks
          }
        }
      }
    } catch (err) {
      setMessages((prev) => {
        const updated = [...prev];
        updated[updated.length - 1] = {
          ...updated[updated.length - 1],
          content: '典藏馆的卷宗暂时无法翻阅，请稍后再试。',
        };
        return updated;
      });
    } finally {
      setLoading(false);
    }
  }, [input, loading, conversationId, quota, quotaExhausted]);

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="fixed inset-y-0 right-0 w-[620px] bg-surface shadow-2xl z-[150] flex flex-col border-l border-outline-variant">
      {/* Ink animation layer */}
      <InkAnimation />

      {/* Header */}
      <div className="relative flex items-center justify-between px-6 py-4 border-b border-outline-variant/40 shrink-0 z-10 bg-surface/90 backdrop-blur-sm">
        <div>
          <h3 className="text-lg font-headline font-bold tracking-wider text-on-surface">OpenCouplet 丨联脉</h3>
          <p className="text-xs text-on-surface-variant/60 mt-0.5" style={{ fontFamily: 'Manrope, sans-serif' }}>
            今日剩余 {remaining} 次对话
          </p>
        </div>
        <button
          onClick={onClose}
          className="p-2 hover:bg-surface-variant rounded-full transition-colors"
        >
          <span className="material-symbols-outlined">close</span>
        </button>
      </div>

      {/* Quick prompts (shown when no messages) */}
      {messages.length === 0 && (
        <div className="relative z-10 px-6 py-8 space-y-3">
          <p className="text-sm text-on-surface-variant mb-4" style={{ fontFamily: 'Noto Serif SC, serif' }}>
            欢迎来到典藏馆。我是帝室典藏官，掌理中华名胜古迹楹联档案已逾三十载。无论你想考据一副老联的来历，或是为新景求一副佳对，尽可道来。
          </p>
          {[
            '岳阳楼有哪些传世名联？',
            '请为西湖的雪景拟一副七言联',
            '带我去看看泰山上的楹联',
          ].map((q) => (
            <button
              key={q}
              onClick={() => { setInput(q); inputRef.current?.focus(); }}
              className="block w-full text-left px-4 py-3 text-sm border border-outline-variant/40 hover:bg-surface-container-low transition-colors text-on-surface"
              style={{ borderRadius: '0.125rem', fontFamily: 'Noto Serif SC, serif' }}
            >
              {q}
            </button>
          ))}
        </div>
      )}

      {/* Messages */}
      {messages.length > 0 && (
        <div className="relative z-10 flex-grow overflow-y-auto px-6 py-6 space-y-5">
          {messages.map((msg, i) => (
            <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div
                className={`max-w-[85%] px-4 py-3 text-sm leading-relaxed ${
                  msg.role === 'user'
                    ? 'bg-primary-container text-on-primary-container'
                    : 'bg-surface-container-low text-on-surface'
                }`}
                style={{
                  borderRadius: '0.125rem',
                  fontFamily: msg.role === 'user' ? 'Manrope, Noto Serif SC, sans-serif' : 'Noto Serif SC, serif',
                }}
              >
                <div style={{ whiteSpace: 'pre-wrap' }}>{stripThink(msg.content)}</div>
                {msg.role === 'assistant' && loading && i === messages.length - 1 && (
                  <span className="inline-block w-2 h-4 ml-1 bg-on-surface/40 animate-pulse" />
                )}
              </div>
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>
      )}

      {/* Input area */}
      <div className="relative z-10 shrink-0 px-5 py-4 border-t border-outline-variant/40 bg-surface/90 backdrop-blur-sm">
        {quotaExhausted ? (
          <p className="text-sm text-on-surface-variant text-center py-3" style={{ fontFamily: 'Noto Serif SC, serif' }}>
            今日对话次数已用完，请明日再来。典藏官须归整卷宗，暂此歇笔。
          </p>
        ) : (
          <div className="flex items-end gap-3">
            <textarea
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="向我发问，或求一副联……"
              rows={1}
              className="flex-grow resize-none bg-transparent text-sm text-on-surface placeholder-on-surface-variant/50 outline-none py-2"
              style={{ fontFamily: 'Noto Serif SC, serif', minHeight: '2.5rem', maxHeight: '8rem' }}
              disabled={loading}
            />
            <button
              onClick={handleSend}
              disabled={!input.trim() || loading}
              className={`p-2 transition-all ${
                input.trim() && !loading
                  ? 'text-primary hover:scale-105'
                  : 'text-on-surface-variant/30 cursor-not-allowed'
              }`}
            >
              <span className="material-symbols-outlined text-2xl">send</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default ChatPanel;
