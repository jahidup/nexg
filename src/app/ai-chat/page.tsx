'use client';

import { useState, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Send, Bot, User, Plus, Copy, Check, Mail, Phone } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import ReactMarkdown from 'react-markdown';
import { WA_LINK } from '@/lib/constants';

// ─── Types ────────────────────────────────────────────────────────────────

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

type CtaPart =
  | { type: 'text'; content: string }
  | { type: 'whatsapp_cta'; label: string; message: string }
  | { type: 'email_cta'; label: string; subject: string }
  | { type: 'call_cta'; label: string };

// ─── Action CTA Parsing ─────────────────────────────────────────────────

const WHATSAPP_CTA_REGEX = /\[WHATSAPP_CTA:([^\]|]+)\|([^\]]+)\]/g;
const EMAIL_CTA_REGEX = /\[EMAIL_CTA:([^\]|]+)\|([^\]]+)\]/g;
const CALL_CTA_REGEX = /\[CALL_CTA:([^\]]+)\]/g;

function parseActionCTAs(text: string): CtaPart[] {
  const parts: CtaPart[] = [];
  // Combine all regex matches by position
  interface MatchEntry { index: number; length: number; part: CtaPart }
  const matches: MatchEntry[] = [];

  // Parse WhatsApp CTAs
  const waRegex = new RegExp(WHATSAPP_CTA_REGEX.source, 'g');
  let m: RegExpExecArray | null;
  while ((m = waRegex.exec(text)) !== null) {
    matches.push({ index: m.index, length: m[0].length, part: { type: 'whatsapp_cta', label: m[1], message: m[2] } });
  }

  // Parse Email CTAs
  const emailRegex = new RegExp(EMAIL_CTA_REGEX.source, 'g');
  while ((m = emailRegex.exec(text)) !== null) {
    matches.push({ index: m.index, length: m[0].length, part: { type: 'email_cta', label: m[1], subject: m[2] } });
  }

  // Parse Call CTAs
  const callRegex = new RegExp(CALL_CTA_REGEX.source, 'g');
  while ((m = callRegex.exec(text)) !== null) {
    matches.push({ index: m.index, length: m[0].length, part: { type: 'call_cta', label: m[1] } });
  }

  // Sort matches by index
  matches.sort((a, b) => a.index - b.index);

  // Build parts
  let lastIndex = 0;
  for (const match of matches) {
    if (match.index > lastIndex) {
      parts.push({ type: 'text', content: text.slice(lastIndex, match.index) });
    }
    parts.push(match.part);
    lastIndex = match.index + match.length;
  }

  if (lastIndex < text.length) {
    parts.push({ type: 'text', content: text.slice(lastIndex) });
  }

  return parts.length > 0 ? parts : [{ type: 'text', content: text }];
}

// ─── WhatsApp CTA Button ─────────────────────────────────────────────────

function WhatsAppCTAButton({ label, message }: { label: string; message: string }) {
  const url = `${WA_LINK}?text=${encodeURIComponent(message)}`;
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="mt-2 mb-1 inline-flex items-center gap-2 rounded-full bg-[#1D4ED8] px-5 py-2.5 text-sm font-medium text-white transition-all duration-200 hover:bg-[#2563EB] hover:shadow-lg hover:shadow-[#2563EB]/20 active:scale-95 no-underline"
    >
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
      </svg>
      {label}
    </a>
  );
}

// ─── Email CTA Button ─────────────────────────────────────────────────────

function EmailCTAButton({ label, subject }: { label: string; subject: string }) {
  return (
    <a
      href={`mailto:contact@nexgenaitech.online?subject=${encodeURIComponent(subject)}`}
      className="mt-2 mb-1 inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium transition-colors border no-underline"
      style={{ borderColor: 'rgba(37,99,235,0.4)', color: '#1E3A8A', background: 'rgba(37,99,235,0.08)' }}
      target="_blank"
      rel="noopener noreferrer"
    >
      <Mail size={16} />
      {label || 'Send Email'}
    </a>
  );
}

// ─── Call CTA Button ──────────────────────────────────────────────────────

function CallCTAButton({ label }: { label: string }) {
  return (
    <a
      href="tel:+918055698328"
      className="mt-2 mb-1 inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium transition-colors border no-underline"
      style={{ borderColor: 'rgba(37,99,235,0.4)', color: '#1E3A8A', background: 'rgba(37,99,235,0.08)' }}
    >
      <Phone size={16} />
      {label || 'Call Now'}
    </a>
  );
}

// ─── CTA Button Renderer ──────────────────────────────────────────────────

function CTAButtonRenderer({ part }: { part: CtaPart }) {
  if (part.type === 'whatsapp_cta') {
    return <WhatsAppCTAButton label={part.label} message={part.message} />;
  }
  if (part.type === 'email_cta') {
    return <EmailCTAButton label={part.label} subject={part.subject} />;
  }
  if (part.type === 'call_cta') {
    return <CallCTAButton label={part.label} />;
  }
  return null;
}

// ─── Copy Button for Code Blocks ─────────────────────────────────────────

function CodeCopyButton({ code }: { code: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // fallback
    }
  };

  return (
    <button
      onClick={handleCopy}
      className="absolute right-2 top-2 flex items-center gap-1.5 rounded-md bg-[#1A1D27] px-2.5 py-1.5 text-[11px] font-medium text-[#8896A4] transition-colors hover:bg-[#252836] hover:text-white"
      aria-label="Copy code"
    >
      {copied ? (
        <>
          <Check className="h-3 w-3 text-[#2563EB]" />
          <span className="text-[#2563EB]">Copied</span>
        </>
      ) : (
        <>
          <Copy className="h-3 w-3" />
          <span>Copy</span>
        </>
      )}
    </button>
  );
}

// ─── Markdown Renderer for AI Messages ───────────────────────────────────

function AiMarkdown({ content }: { content: string }) {
  return (
    <div className="ai-markdown">
      <ReactMarkdown
        components={{
          p: ({ children }) => (
            <p className="mb-2 last:mb-0">{children}</p>
          ),
          strong: ({ children }) => (
            <strong className="font-semibold text-white">{children}</strong>
          ),
          em: ({ children }) => (
            <em className="text-[#C4D0DB]">{children}</em>
          ),
          a: ({ children, href }) => (
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#2563EB] no-underline transition-colors hover:text-[#1D4ED8] hover:underline"
            >
              {children}
            </a>
          ),
          ul: ({ children }) => (
            <ul className="mb-2 ml-1 list-none space-y-1 last:mb-0">{children}</ul>
          ),
          ol: ({ children }) => (
            <ol className="mb-2 ml-1 list-decimal space-y-1 pl-5 last:mb-0">{children}</ol>
          ),
          li: ({ children }) => (
            <li className="flex items-start gap-2">
              <span className="mt-[9px] h-[5px] w-[5px] shrink-0 rounded-full bg-[#2563EB]" />
              <span className="flex-1">{children}</span>
            </li>
          ),
          code: ({ className, children, ...props }) => {
            const isInline = !className;
            const codeString = String(children).replace(/\n$/, '');

            if (isInline) {
              return (
                <code
                  className="rounded-[4px] bg-[#0D1117] px-[6px] py-[2px] font-mono text-[13px] text-[#2563EB]"
                  {...props}
                >
                  {children}
                </code>
              );
            }

            return (
              <div className="group/code relative my-2.5 overflow-hidden rounded-lg bg-[#0D1117] last:mb-0">
                <CodeCopyButton code={codeString} />
                <pre className="overflow-x-auto p-4 pt-10">
                  <code className="block font-mono text-[13px] leading-[1.6] text-[#E1E4E8]" {...props}>
                    {children}
                  </code>
                </pre>
              </div>
            );
          },
          pre: ({ children }) => <>{children}</>,
          h1: ({ children }) => (
            <h1 className="mb-2 mt-3 text-lg font-semibold text-white first:mt-0">{children}</h1>
          ),
          h2: ({ children }) => (
            <h2 className="mb-1.5 mt-2.5 text-base font-semibold text-white first:mt-0">{children}</h2>
          ),
          h3: ({ children }) => (
            <h3 className="mb-1 mt-2 text-[15px] font-semibold text-white first:mt-0">{children}</h3>
          ),
          blockquote: ({ children }) => (
            <blockquote className="my-2 border-l-2 border-[#2563EB]/40 pl-3 text-[#8896A4] last:my-0">
              {children}
            </blockquote>
          ),
          hr: () => <hr className="my-3 border-[#252836]" />,
          table: ({ children }) => (
            <div className="my-2.5 overflow-x-auto last:my-0">
              <table className="w-full border-collapse text-[14px]">{children}</table>
            </div>
          ),
          th: ({ children }) => (
            <th className="border-b border-[#252836] px-3 py-2 text-left text-[13px] font-semibold text-white">
              {children}
            </th>
          ),
          td: ({ children }) => (
            <td className="border-b border-[#1E2130] px-3 py-2 text-[#C4D0DB]">{children}</td>
          ),
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}

// ─── Typing Indicator ────────────────────────────────────────────────────

function TypingIndicator() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      className="flex items-end gap-2.5 px-4 pb-2"
    >
      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#1E3A8A]">
        <Bot className="h-4 w-4 text-[#2563EB]" />
      </div>
      <div className="rounded-2xl rounded-bl-[4px] bg-[#1A1D27] px-5 py-4">
        <div className="flex items-center gap-1.5">
          <span className="dark-typing-dot" />
          <span className="dark-typing-dot" />
          <span className="dark-typing-dot" />
        </div>
      </div>
    </motion.div>
  );
}

// ─── Chat Bubble ─────────────────────────────────────────────────────────

function ChatBubble({ message }: { message: ChatMessage }) {
  const isUser = message.role === 'user';
  const parsedContent = isUser
    ? [{ type: 'text' as const, content: message.content }]
    : parseActionCTAs(message.content);
  const timeStr = message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  return (
    <motion.div
      initial={{ opacity: 0, y: 16, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ type: 'spring', stiffness: 280, damping: 24 }}
      className={`flex items-end gap-2.5 px-4 pb-1.5 ${isUser ? 'flex-row-reverse' : 'flex-row'}`}
    >
      {/* Avatar */}
      <div
        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${
          isUser ? 'bg-[#2A2D3A]' : 'bg-[#1E3A8A]'
        }`}
      >
        {isUser ? (
          <User className="h-4 w-4 text-[#8896A4]" />
        ) : (
          <Bot className="h-4 w-4 text-[#2563EB]" />
        )}
      </div>

      {/* Bubble + Timestamp */}
      <div className={`flex max-w-[90%] flex-col sm:max-w-[80%] ${isUser ? 'items-end' : 'items-start'}`}>
        <div
          className={`break-words text-[15px] leading-[1.6] ${
            isUser
              ? 'rounded-2xl rounded-br-[4px] bg-[#1E3A8A] px-4 py-3 text-white'
              : 'rounded-2xl rounded-bl-[4px] bg-[#1A1D27] px-4 py-3 text-[#E1E4E8]'
          }`}
        >
          {parsedContent.map((part, i) => {
            if (part.type === 'text') {
              return isUser ? (
                <span key={i} className="whitespace-pre-wrap">
                  {part.content}
                </span>
              ) : (
                <AiMarkdown key={i} content={part.content} />
              );
            }
            return <CTAButtonRenderer key={i} part={part} />;
          })}
        </div>
        <p
          className={`mt-0.5 px-1 text-[11px] text-[#576672] ${
            isUser ? 'text-right' : 'text-left'
          }`}
        >
          {timeStr}
        </p>
      </div>
    </motion.div>
  );
}

// ─── Streaming Bubble ────────────────────────────────────────────────────

function StreamingBubble({ content }: { content: string }) {
  const parsedContent = parseActionCTAs(content);

  return (
    <motion.div
      initial={{ opacity: 0, y: 16, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      className="flex items-end gap-2.5 px-4 pb-1.5"
    >
      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#1E3A8A]">
        <Bot className="h-4 w-4 text-[#2563EB]" />
      </div>
      <div className="max-w-[90%] sm:max-w-[80%]">
        <div className="rounded-2xl rounded-bl-[4px] break-words bg-[#1A1D27] px-4 py-3 text-[15px] leading-[1.6] text-[#E1E4E8]">
          {parsedContent.map((part, i) => {
            if (part.type === 'text') {
              return <AiMarkdown key={i} content={part.content} />;
            }
            return <CTAButtonRenderer key={i} part={part} />;
          })}
          <motion.span
            animate={{ opacity: [1, 0.2, 1] }}
            transition={{ repeat: Infinity, duration: 1.2 }}
            className="ml-0.5 inline-block h-[14px] w-[3px] translate-y-[2px] rounded-full bg-[#2563EB]"
          />
        </div>
      </div>
    </motion.div>
  );
}

// ─── Utility Functions ───────────────────────────────────────────────────

function generateSessionId() {
  return 'sess_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 8);
}

function sanitizeInput(text: string): string {
  return text.replace(/<[^>]*>/g, '').trim();
}

// ─── Welcome Message ─────────────────────────────────────────────────────

const WELCOME_MESSAGE: ChatMessage = {
  id: 'welcome',
  role: 'assistant',
  content:
    '👋 Hello! Welcome to **NexGenAiTech**!\n\nI\'m the official AI Assistant for NexGenAiTech — a leading AI & Full-Stack Development company founded by Jahid Ansari.\n\nI can help you with:\n• 🤖 AI/ML Development\n• 💻 Web & Mobile App Development\n• ☁️ SaaS Solutions\n• 🎨 UI/UX Design\n• ⚙️ Custom Software & Automation\n• 📈 Digital Transformation\n\nTo get started, could you tell me your **name** and what you\'re looking for?',
  timestamp: new Date(),
};

// ─── Main Page Component ─────────────────────────────────────────────────

export default function AiChatPage() {
  const [messages, setMessages] = useState<ChatMessage[]>([WELCOME_MESSAGE]);
  const [input, setInput] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [streamingContent, setStreamingContent] = useState('');
  const [sessionId] = useState(() => generateSessionId());
  const [leadInfo, setLeadInfo] = useState<Record<string, string>>({});
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const chatContainerRef = useRef<HTMLDivElement>(null);
  const abortControllerRef = useRef<AbortController | null>(null);

  const scrollToBottom = useCallback(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages, streamingContent, scrollToBottom]);

  useEffect(() => {
    if (!isGenerating) {
      inputRef.current?.focus();
    }
  }, [isGenerating]);

  // ─── New Chat ────────────────────────────────────────────────────────

  const handleNewChat = useCallback(() => {
    setMessages([WELCOME_MESSAGE]);
    setStreamingContent('');
    setIsGenerating(false);
    abortControllerRef.current?.abort();
    setInput('');
    setTimeout(() => inputRef.current?.focus(), 100);
  }, []);

  // ─── Send Message ────────────────────────────────────────────────────

  const handleSend = useCallback(async () => {
    const sanitized = sanitizeInput(input);
    if (!sanitized.trim() || isGenerating) return;

    const userMessage: ChatMessage = {
      id: 'user_' + Date.now(),
      role: 'user',
      content: sanitized,
      timestamp: new Date(),
    };

    const updatedMessages = [...messages, userMessage];
    setMessages(updatedMessages);
    setInput('');
    setIsGenerating(true);
    setStreamingContent('');

    abortControllerRef.current = new AbortController();

    try {
      const apiMessages = updatedMessages.map((m) => ({
        role: m.role,
        content: m.content,
      }));

      const response = await fetch('/api/ai-chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: apiMessages,
          sessionId,
          leadInfo: Object.keys(leadInfo).length > 0 ? leadInfo : undefined,
        }),
        signal: abortControllerRef.current.signal,
      });

      if (!response.ok) {
        throw new Error(`API error: ${response.status}`);
      }

      const reader = response.body?.getReader();
      if (!reader) throw new Error('No response body');

      const decoder = new TextDecoder();
      let fullContent = '';
      let returnedLeadInfo: Record<string, string> | null = null;

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        const chunk = decoder.decode(value, { stream: true });
        const lines = chunk.split('\n');

        for (const line of lines) {
          const trimmed = line.trim();
          if (!trimmed || !trimmed.startsWith('data: ')) continue;

          const jsonStr = trimmed.slice(6);
          if (jsonStr === '[DONE]') continue;

          try {
            const parsed = JSON.parse(jsonStr);
            if (parsed.done) {
              returnedLeadInfo = parsed.leadInfo || null;
              continue;
            }
            if (parsed.content) {
              fullContent += parsed.content;
              setStreamingContent(fullContent);
            }
          } catch {
            // skip malformed JSON lines
          }
        }
      }

      const aiMessage: ChatMessage = {
        id: 'ai_' + Date.now(),
        role: 'assistant',
        content: fullContent,
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, aiMessage]);
      setStreamingContent('');

      if (returnedLeadInfo && Object.keys(returnedLeadInfo).length > 0) {
        setLeadInfo((prev) => ({ ...prev, ...returnedLeadInfo }));
      }
    } catch (err: unknown) {
      if (err instanceof Error && err.name === 'AbortError') {
        // request was cancelled, do nothing
      } else {
        const errorMessage: ChatMessage = {
          id: 'error_' + Date.now(),
          role: 'assistant',
          content:
            '⚠️ I\'m sorry, I encountered an error processing your message. Please try again or reach out to us directly:\n\n[WHATSAPP_CTA:Chat on WhatsApp|Hi NexGenAiTech, I encountered an issue in the AI chat and need help.]\n[EMAIL_CTA:Send Email|AI Chat Error Report]\n[CALL_CTA:Call Now]',
          timestamp: new Date(),
        };
        setMessages((prev) => [...prev, errorMessage]);
      }
    } finally {
      setIsGenerating(false);
      setStreamingContent('');
      abortControllerRef.current = null;
    }
  }, [input, isGenerating, messages, sessionId, leadInfo]);

  // ─── Key Handler ─────────────────────────────────────────────────────

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  // ─── Render ──────────────────────────────────────────────────────────

  return (
    <div className="flex h-screen flex-col bg-[#0F1117]">
      {/* ── Header (fixed top, ~60px) ───────────────────────────────── */}
      <header
        className="relative z-10 flex h-[60px] shrink-0 items-center justify-between px-3 sm:px-4"
        style={{
          background: '#1A1D27',
          borderBottom: '1px solid rgba(255,255,255,0.06)',
        }}
      >
        {/* Left: Back + Logo */}
        <div className="flex items-center gap-2.5">
          <Link
            href="/"
            className="flex h-8 w-8 items-center justify-center rounded-full text-[#8896A4] transition-colors hover:bg-[#252836] hover:text-white"
            aria-label="Back to home"
          >
            <ArrowLeft className="h-[18px] w-[18px]" />
          </Link>
          <div className="relative h-8 w-8 shrink-0 overflow-hidden rounded-full">
            <Image
              src="https://i.ibb.co/kgLZNPwR/Nex-Gen-Ai-Tech-logo.png"
              alt="NexGenAiTech Logo"
              fill
              className="object-cover"
              sizes="32px"
            />
          </div>
        </div>

        {/* Center: Title */}
        <h1 className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 truncate px-12 text-[15px] font-medium text-white sm:px-16">
          NexGenAiTech AI Assistant
        </h1>

        {/* Right: Online Status + New Chat */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#2563EB] opacity-40" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#2563EB]" />
            </span>
            <span className="hidden text-[12px] font-medium text-[#8896A4] sm:inline">Online</span>
          </div>
          <button
            onClick={handleNewChat}
            className="flex h-8 w-8 items-center justify-center rounded-full text-[#8896A4] transition-colors hover:bg-[#252836] hover:text-white"
            aria-label="Start new chat"
            title="New chat"
          >
            <Plus className="h-[18px] w-[18px]" />
          </button>
        </div>
      </header>

      {/* ── Messages Area (scrollable, flex-1) ───────────────────────── */}
      <div
        ref={chatContainerRef}
        className="dark-chat-scroll flex-1 overflow-y-auto overflow-x-hidden py-4"
        style={{ background: '#0F1117' }}
      >
        <AnimatePresence initial={false}>
          {messages.map((msg) => (
            <ChatBubble key={msg.id} message={msg} />
          ))}
        </AnimatePresence>

        {/* Streaming content */}
        {isGenerating && streamingContent && (
          <StreamingBubble content={streamingContent} />
        )}

        {/* Typing indicator (only when no streaming content yet) */}
        {isGenerating && !streamingContent && <TypingIndicator />}

        <div ref={messagesEndRef} />
      </div>

      {/* ── Input Area (fixed bottom, ~70px) ────────────────────────── */}
      <div
        className="relative z-10 shrink-0 px-3 pt-3 pb-3 sm:px-4"
        style={{
          background: '#1A1D27',
          borderTop: '1px solid rgba(255,255,255,0.06)',
          paddingBottom: 'max(12px, env(safe-area-inset-bottom))',
        }}
      >
        <div className="flex items-center gap-2.5 sm:gap-3">
          {/* Text Input */}
          <div className="relative flex-1">
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder={isGenerating ? 'AI is typing...' : 'Type your message...'}
              disabled={isGenerating}
              className="w-full bg-transparent text-[15px] text-white placeholder-[#576672] outline-none transition-colors"
              style={{
                height: '44px',
                border: '1px solid rgba(255,255,255,0.12)',
                borderRadius: '12px',
                padding: '0 16px',
              }}
              onFocus={(e) => {
                e.currentTarget.style.borderColor = '#2563EB';
              }}
              onBlur={(e) => {
                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.12)';
              }}
              aria-label="Chat message input"
            />
          </div>

          {/* Send Button */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.92 }}
            onClick={handleSend}
            disabled={!input.trim() || isGenerating}
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full transition-all duration-200 disabled:cursor-not-allowed"
            style={{
              background: !input.trim() || isGenerating ? '#2A2D3A' : '#2563EB',
              color: !input.trim() || isGenerating ? '#576672' : '#001E2B',
            }}
            aria-label="Send message"
          >
            <Send className="h-[18px] w-[18px]" />
          </motion.button>
        </div>

        {/* Footer text */}
        <p className="mt-2 text-center text-[10px] text-[#3A3F4B] sm:text-[11px]">
          Powered by NexGenAiTech AI &bull;{' '}
          <Link
            href="https://nexgenaitech.online"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#576672] no-underline transition-colors hover:text-[#2563EB]"
          >
            nexgenaitech.online
          </Link>
        </p>
      </div>
    </div>
  );
}
