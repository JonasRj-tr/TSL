import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageSquare, Send, X, Zap, User, Instagram, Facebook } from 'lucide-react';
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

export const AIAssistant = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { role: 'assistant', content: 'Olá! Sou o assistente inteligente da TSL SOLUÇÕES. Como posso ajudar você hoje com sua proteção contra descargas elétricas?' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage: Message = { role: 'user', content: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const chat = ai.chats.create({
        model: "gemini-3-flash-preview",
        config: {
          systemInstruction: `Você é o assistente inteligente da TSL SOLUÇÕES, uma empresa especialista em SPDA (Sistema de Proteção contra Descargas Atmosféricas) e Engenharia em São Paulo.
          
          Seu objetivo é:
          1. Responder dúvidas técnicas sobre para-raios, laudos, NBR 5419 e manutenção.
          2. SEMPRE que possível, incentive o usuário a seguir a TSL nas redes sociais:
             Instagram: @tslsolucoes (https://www.instagram.com/tslsolucoes/)
             Facebook: tslsolucoes (https://www.facebook.com/adequacaodecondominios)
          3. INDIQUE SEMPRE o contato direto via WhatsApp para orçamentos e vistorias: 11962624894.
          
          Seja profissional, técnico porém acessível, e focado em segurança do patrimônio.`,
        },
      });

      const response = await chat.sendMessage({ message: input });
      const assistantMessage: Message = { role: 'assistant', content: response.text || 'Desculpe, tive um problema ao processar sua solicitação.' };
      setMessages(prev => [...prev, assistantMessage]);
    } catch (error) {
      console.error('AI Error:', error);
      setMessages(prev => [...prev, { role: 'assistant', content: 'Desculpe, tive um problema técnico. Por favor, entre em contato via WhatsApp 11962624894.' }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      {/* Floating Button */}
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-24 right-6 z-50 bg-brand-primary text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-transform flex items-center justify-center group"
        aria-label="Assistente IA"
      >
        <Zap size={32} />
        <span className="absolute right-full mr-4 bg-brand-dark text-white text-xs px-3 py-1.5 rounded-sm opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap border border-white/10 uppercase tracking-widest pointer-events-none">
          IA Inteligente TSL
        </span>
      </button>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-4 sm:bottom-6 right-4 sm:right-6 z-[60] w-[calc(100vw-2rem)] sm:w-[380px] h-[500px] sm:h-[550px] bg-brand-dark border border-white/10 rounded-2xl shadow-3xl flex flex-col overflow-hidden backdrop-blur-xl"
          >
            {/* Header */}
            <div className="p-4 bg-brand-primary flex justify-between items-center">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                  <Zap className="text-white" size={24} />
                </div>
                <div>
                  <h3 className="text-white font-black text-xs uppercase tracking-widest">TSL Inteligência</h3>
                  <p className="text-white/60 text-[10px] uppercase font-bold">Online agora</p>
                </div>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="text-white/80 hover:text-white transition-colors"
              >
                <X size={24} />
              </button>
            </div>

            {/* Messages */}
            <div 
              ref={scrollRef}
              className="flex-1 overflow-y-auto p-4 space-y-4 scroll-smooth"
            >
              {messages.map((msg, i) => (
                <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[85%] p-3 rounded-2xl ${
                    msg.role === 'user' 
                      ? 'bg-brand-primary text-white rounded-tr-none' 
                      : 'bg-white/5 text-gray-300 border border-white/10 rounded-tl-none'
                  }`}>
                    <div className="flex items-center gap-2 mb-1 opacity-40">
                      {msg.role === 'user' ? <User size={10} /> : <Zap size={10} />}
                      <span className="text-[10px] uppercase font-black tracking-tighter">
                        {msg.role === 'user' ? 'Você' : 'TSL Assistente'}
                      </span>
                    </div>
                    <p className="text-sm whitespace-pre-wrap leading-relaxed">{msg.content}</p>
                  </div>
                </div>
              ))}
              {isLoading && (
                <div className="flex justify-start">
                  <div className="bg-white/5 text-gray-300 border border-white/10 p-3 rounded-2xl rounded-tl-none animate-pulse">
                    <span className="flex gap-1">
                      <span className="w-1.5 h-1.5 bg-gray-500 rounded-full animate-bounce"></span>
                      <span className="w-1.5 h-1.5 bg-gray-500 rounded-full animate-bounce [animation-delay:0.2s]"></span>
                      <span className="w-1.5 h-1.5 bg-gray-500 rounded-full animate-bounce [animation-delay:0.4s]"></span>
                    </span>
                  </div>
                </div>
              )}
            </div>

            {/* Footer / Input */}
            <div className="p-4 border-t border-white/10 bg-white/5 space-y-3">
              <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
                <a href="https://www.instagram.com/tslsolucoes/" target="_blank" rel="noreferrer" className="flex items-center gap-1 bg-white/5 border border-white/10 px-3 py-1 rounded-full text-[10px] text-gray-400 hover:bg-white/10 transition-colors shrink-0">
                  <Instagram size={12} /> Instagram
                </a>
                <a href="https://www.facebook.com/adequacaodecondominios" target="_blank" rel="noreferrer" className="flex items-center gap-1 bg-white/5 border border-white/10 px-3 py-1 rounded-full text-[10px] text-gray-400 hover:bg-white/10 transition-colors shrink-0">
                  <Facebook size={12} /> Facebook
                </a>
              </div>
              <div className="flex gap-2">
                <input 
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                  placeholder="Escreva sua dúvida..."
                  className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-sm text-white focus:outline-none focus:border-brand-primary placeholder:text-gray-700"
                />
                <button 
                  onClick={handleSend}
                  disabled={isLoading}
                  className="bg-brand-primary text-white p-2 rounded-xl hover:scale-105 transition-transform disabled:opacity-50"
                >
                  <Send size={20} />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
