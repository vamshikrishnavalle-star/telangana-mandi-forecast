import React, { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowUpRight,
  Bot,
  MessageSquare,
  RotateCcw,
  Send,
  Sparkles,
  X,
} from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { answerProjectQuestion } from '../../services/chatbotEngine';

interface ChatMessage {
  id: string;
  role: 'user' | 'bot';
  text: string;
  sourceLabel?: string;
  route?: string;
  routeLabel?: string;
  followUps?: string[];
}

function renderInlineCode(text: string): React.ReactNode {
  return text.split(/(`[^`]+`)/g).map((seg, i) =>
    seg.startsWith('`') && seg.endsWith('`') ? (
      <code
        key={i}
        className="px-1 py-0.5 rounded bg-surface text-brand-900 text-[11px] font-mono"
      >
        {seg.slice(1, -1)}
      </code>
    ) : (
      <React.Fragment key={i}>{seg}</React.Fragment>
    )
  );
}

function renderFormattedText(text: string): React.ReactNode {
  return text.split('\n').map((line, lineIdx) => {
    const parts = line.split(/(\*\*[^*]+\*\*)/g);
    return (
      <div key={lineIdx} className={line.trim() === '' ? 'h-2' : 'leading-relaxed'}>
        {parts.map((part, idx) => {
          if (part.startsWith('**') && part.endsWith('**')) {
            return (
              <strong key={idx} className="font-semibold text-ink-900">
                {renderInlineCode(part.slice(2, -2))}
              </strong>
            );
          }
          return <React.Fragment key={idx}>{renderInlineCode(part)}</React.Fragment>;
        })}
      </div>
    );
  });
}

export const ProjectChatbot: React.FC = () => {
  const { language, t } = useLanguage();
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [isThinking, setIsThinking] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const sessionIdRef = useRef<number>(0);

  const starterChips = [t('chatbot.q1'), t('chatbot.q2'), t('chatbot.q3'), t('chatbot.q4')];

  useEffect(() => {
    sessionIdRef.current += 1;
    setIsThinking(false);
    setMessages([
      {
        id: 'welcome',
        role: 'bot',
        text: t('chatbot.welcome'),
        sourceLabel: t('chatbot.subtitle'),
        followUps: starterChips,
      },
    ]);
  }, [language]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isOpen, isThinking]);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 120);
    }
  }, [isOpen]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen]);

  const handleSend = async (textOverride?: string) => {
    const query = (textOverride ?? input).trim();
    if (!query || isThinking) return;

    const requestSession = sessionIdRef.current;
    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      text: query,
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!textOverride) setInput('');
    setIsThinking(true);

    try {
      const reply = await answerProjectQuestion(query, language);
      if (requestSession !== sessionIdRef.current) return;
      const botMsg: ChatMessage = {
        id: `b-${Date.now()}`,
        role: 'bot',
        text: reply.text,
        sourceLabel: reply.sourceLabel,
        route: reply.route,
        routeLabel: reply.routeLabel,
        followUps: reply.followUps,
      };
      setMessages((prev) => [...prev, botMsg]);
    } finally {
      if (requestSession === sessionIdRef.current) {
        setIsThinking(false);
      }
    }
  };

  const handleReset = () => {
    sessionIdRef.current += 1;
    setIsThinking(false);
    setMessages([
      {
        id: `welcome-${Date.now()}`,
        role: 'bot',
        text: t('chatbot.welcome'),
        sourceLabel: t('chatbot.subtitle'),
        followUps: starterChips,
      },
    ]);
    setInput('');
  };

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-[2000] flex flex-col items-end">
      {isOpen && (
        <section
          aria-label={t('chatbot.title')}
          className="mb-3 w-[calc(100vw-2rem)] sm:w-[400px] h-[520px] max-h-[75vh] bg-white rounded-3xl shadow-2xl border border-brand-900/15 flex flex-col overflow-hidden"
        >
          {/* Header */}
          <div className="bg-brand-900 text-white px-4 py-3.5 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-9 h-9 rounded-2xl bg-white/15 flex items-center justify-center shrink-0">
                <Bot className="w-5 h-5 text-white" />
              </div>
              <div className="min-w-0">
                <h2 className="text-sm font-bold truncate">{t('chatbot.title')}</h2>
                <p className="text-[11px] text-white/80 flex items-center gap-1 truncate">
                  <Sparkles className="w-3 h-3 shrink-0" />
                  <span>{t('chatbot.subtitle')}</span>
                </p>
              </div>
            </div>
            <div className="flex items-center gap-1 shrink-0">
              <button
                type="button"
                onClick={handleReset}
                aria-label={t('chatbot.clear')}
                title={t('chatbot.clear')}
                className="p-2 rounded-full hover:bg-white/15 transition-colors"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label={t('chatbot.close')}
                title={t('chatbot.close')}
                className="p-2 rounded-full hover:bg-white/15 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Messages */}
          <div
            ref={scrollRef}
            className="flex-1 overflow-y-auto px-3.5 py-3.5 space-y-3 bg-surface/60"
          >
            {messages.map((msg, index) => {
              const isLastBot = msg.role === 'bot' && index === messages.length - 1;
              return (
                <div
                  key={msg.id}
                  className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}
                >
                  <div
                    className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 text-[13px] shadow-sm ${
                      msg.role === 'user'
                        ? 'bg-brand-900 text-white rounded-br-sm'
                        : 'bg-white text-ink-600 border border-brand-900/10 rounded-bl-sm'
                    }`}
                  >
                    {msg.role === 'bot' && msg.sourceLabel && (
                      <div className="text-[10px] font-semibold uppercase tracking-wider text-brand-700 mb-1">
                        {msg.sourceLabel}
                      </div>
                    )}
                    {msg.role === 'user' ? (
                      <div className="leading-relaxed">{msg.text}</div>
                    ) : (
                      <div className="space-y-0.5">{renderFormattedText(msg.text)}</div>
                    )}
                    {msg.role === 'bot' && msg.route && msg.routeLabel && (
                      <button
                        type="button"
                        onClick={() => {
                          navigate(msg.route!);
                          setIsOpen(false);
                        }}
                        className="mt-2.5 inline-flex items-center gap-1 text-[11px] font-semibold text-brand-900 bg-surface hover:bg-brand-900 hover:text-white px-2.5 py-1 rounded-full transition-colors"
                      >
                        <span>{msg.routeLabel}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>

                  {isLastBot && msg.followUps && msg.followUps.length > 0 && (
                    <div className="mt-2 flex flex-wrap gap-1.5 max-w-[95%]">
                      {msg.followUps.map((chip) => (
                        <button
                          key={chip}
                          type="button"
                          onClick={() => handleSend(chip)}
                          className="text-left text-[11px] font-medium text-brand-900 bg-white hover:bg-brand-900 hover:text-white border border-brand-900/15 px-2.5 py-1 rounded-full transition-colors shadow-xs"
                        >
                          {chip}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}

            {isThinking && (
              <div className="flex items-start">
                <div className="bg-white border border-brand-900/10 rounded-2xl rounded-bl-sm px-3.5 py-2 text-xs text-ink-400">
                  ...
                </div>
              </div>
            )}
          </div>

          {/* Input */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="p-2.5 bg-white border-t border-brand-900/10 flex items-center gap-2"
          >
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={t('chatbot.placeholder')}
              className="flex-1 bg-surface/80 text-ink-900 placeholder:text-ink-400 text-[13px] px-3.5 py-2.5 rounded-2xl border border-transparent focus:border-brand-700/40 focus:outline-none"
            />
            <button
              type="submit"
              disabled={!input.trim() || isThinking}
              aria-label={t('chatbot.send')}
              className="w-10 h-10 rounded-2xl bg-brand-900 text-white flex items-center justify-center hover:bg-brand-700 disabled:opacity-40 transition-colors shrink-0"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </section>
      )}

      {/* Floating Launcher Pill */}
      <button
        type="button"
        onClick={() => setIsOpen((v) => !v)}
        aria-expanded={isOpen}
        aria-label={t('chatbot.launcher')}
        className="flex items-center gap-2 bg-brand-900 hover:bg-brand-700 text-white px-4 py-3 rounded-full shadow-xl border border-white/20 transition-all hover:scale-[1.02] active:scale-[0.98]"
      >
        {isOpen ? (
          <X className="w-5 h-5" />
        ) : (
          <MessageSquare className="w-5 h-5" />
        )}
        <span className="text-xs sm:text-sm font-semibold tracking-tight">
          {t('chatbot.launcher')}
        </span>
      </button>
    </div>
  );
};
