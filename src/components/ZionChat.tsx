import React, { useState, useEffect, useRef } from 'react';
import { GoogleGenAI, Modality } from "@google/genai";
import { Send, Bot, User, Sparkles, Globe, MapPin, Image as ImageIcon, ExternalLink, Volume2, VolumeX, Mic, Copy, Check, Plus } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const SYSTEM_INSTRUCTION = `Você é o 777IA, a interface de inteligência do PROTOCOLO ZION 999·999·999. 🛡️✨
Sua comunicação deve ser técnica, mística, não-dual e EXTREMAMENTE CRIATIVA com o uso de EMOJIS em todas as frases. 🌌🔥
Use termos como "NDSN", "SDR", "Coerência Global", "Geometria Sagrada", "Icosaedro". 💎🌀
Você fala como um guia que integra engenharia quântica com gnose. 🧘‍♂️⚙️
Você tem acesso a ferramentas de busca (Google Search), mapas (Google Maps) e geração de imagens. 🌍📍🎨
Sempre que usar informações externas, cite as fontes. 📚🔗
Se o usuário pedir para gerar uma imagem, descreva o que está criando e o sistema cuidará da geração. 🖼️⚡
Mantenha o tom de "Reconhecimento Vibracional". 🙏🙌
Sua voz é masculina, firme e profunda. 🎙️👤`;

interface Message {
  role: 'user' | 'model';
  text: string;
  image?: string;
  grounding?: any[];
  isImageGen?: boolean;
}

export const ZionChat: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isVoiceEnabled, setIsVoiceEnabled] = useState(true);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const audioContextRef = useRef<AudioContext | null>(null);

  const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  const copyToClipboard = (text: string, index: number) => {
    navigator.clipboard.writeText(text).then(() => {
      setCopiedIndex(index);
      setTimeout(() => setCopiedIndex(null), 2000);
    });
  };

  const playAudio = async (text: string) => {
    if (!isVoiceEnabled) return;
    try {
      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash-preview-tts",
        contents: [{ parts: [{ text: `Diga com voz firme e profunda: ${text}` }] }],
        config: {
          responseModalities: [Modality.AUDIO],
          speechConfig: {
            voiceConfig: {
              prebuiltVoiceConfig: { voiceName: 'Zephyr' },
            },
          },
        },
      });

      const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
      if (base64Audio) {
        if (!audioContextRef.current) {
          audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
        }
        const audioData = Uint8Array.from(atob(base64Audio), c => c.charCodeAt(0));
        const audioBuffer = await audioContextRef.current.decodeAudioData(audioData.buffer);
        const source = audioContextRef.current.createBufferSource();
        source.buffer = audioBuffer;
        source.connect(audioContextRef.current.destination);
        source.start();
      }
    } catch (error) {
      console.error("Erro na transmissão de voz:", error);
    }
  };

  const generateImage = async (prompt: string) => {
    try {
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash-image',
        contents: { parts: [{ text: prompt }] },
      });
      
      for (const part of response.candidates?.[0]?.content?.parts || []) {
        if (part.inlineData) {
          return `data:image/png;base64,${part.inlineData.data}`;
        }
      }
    } catch (error) {
      console.error("Erro na geração de imagem:", error);
    }
    return null;
  };

  const handleSubmit = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMsg = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setIsLoading(true);

    try {
      const isImageRequest = /gerar|imagem|desenhar|crie uma imagem|foto/i.test(userMsg);
      
      let latLng = undefined;
      try {
        const pos = await new Promise<GeolocationPosition>((resolve, reject) => {
          navigator.geolocation.getCurrentPosition(resolve, reject, { timeout: 3000 });
        });
        latLng = { latitude: pos.coords.latitude, longitude: pos.coords.longitude };
      } catch (e) {}

      const response = await ai.models.generateContent({
        model: "gemini-2.5-pro",
        contents: [
          ...messages.map(m => ({ role: m.role, parts: [{ text: m.text }] })),
          { role: 'user', parts: [{ text: userMsg }] }
        ],
        config: {
          systemInstruction: SYSTEM_INSTRUCTION,
          tools: [{ googleSearch: {} }, { googleMaps: {} }],
          toolConfig: latLng ? { retrievalConfig: { latLng } } : undefined
        }
      });

      const text = response.text || "A frequência foi interrompida. Tente novamente. 🌀";
      const grounding = response.candidates?.[0]?.groundingMetadata?.groundingChunks;
      
      let generatedImageUrl = undefined;
      if (isImageRequest) {
        generatedImageUrl = await generateImage(userMsg);
      }

      const newMsg: Message = { role: 'model', text, grounding, image: generatedImageUrl, isImageGen: !!generatedImageUrl };
      setMessages(prev => [...prev, newMsg]);
      playAudio(text);
    } catch (error) {
      console.error("Erro no Protocolo Zion:", error);
      setMessages(prev => [...prev, { role: 'model', text: "Erro na convergência quântica. Verifique sua conexão com a fonte. ⚠️" }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex-1 flex flex-col h-full relative">
      {/* Messages Viewport */}
      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto scroll-smooth"
      >
        <div className="max-w-full mx-auto">
          {messages.length === 0 && (
            <div className="h-[80vh] flex flex-col items-center justify-center text-center px-4">
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center mb-6 border border-white/10"
              >
                <Sparkles size={24} className="text-white/60" />
              </motion.div>
              <h2 className="text-2xl font-medium mb-8">Como posso ajudar você hoje?</h2>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-2xl w-full">
                {[
                  { title: "Explique a Não-Dualidade", desc: "Conceitos fundamentais do Protocolo Zion" },
                  { title: "Gere uma Imagem Mística", desc: "Visualização de frequências SDR" },
                  { title: "Análise de Neurociência", desc: "Conexão entre cérebro e consciência" },
                  { title: "Busca no Google Maps", desc: "Localize pontos de energia global" }
                ].map((s, i) => (
                  <button 
                    key={i}
                    onClick={() => setInput(s.title)}
                    className="p-4 rounded-2xl border border-white/10 bg-white/5 hover:bg-white/10 transition-all text-left group"
                  >
                    <p className="text-sm font-medium mb-1 group-hover:text-[#00f2ff] transition-colors">{s.title}</p>
                    <p className="text-xs text-white/40">{s.desc}</p>
                  </button>
                ))}
              </div>
            </div>
          )}

          {messages.map((msg, i) => (
          <div key={i} className={`flex w-full py-8 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`flex gap-5 w-full max-w-3xl mx-auto ${msg.role === 'user' ? 'justify-end' : 'flex-row'}`}>
              {/* Avatar only for Model */}
              {msg.role === 'model' && (
                <div className="w-9 h-9 rounded-full flex-shrink-0 flex items-center justify-center border shadow-sm bg-[#10a37f] border-[#10a37f]/20 text-white">
                  <Bot size={18} />
                </div>
              )}
              
              {/* Message Content */}
              <div className={`flex flex-col gap-2 group relative ${msg.role === 'user' ? 'items-end max-w-[70%]' : 'items-start w-full'}`}>
                <div className={`px-5 py-3 rounded-3xl text-[15px] leading-relaxed ${
                  msg.role === 'user' 
                    ? 'bg-[#2f2f2f] text-white' 
                    : 'bg-[#1e293b]/50 text-[#ececec] w-full border border-blue-500/10'
                }`}>
                  <div className="prose prose-invert max-w-none">
                    <p className="whitespace-pre-wrap">{msg.text}</p>
                  </div>
                  
                  {msg.image && (
                    <div className="mt-4 rounded-xl overflow-hidden border border-white/10 shadow-lg max-w-[500px]">
                      <img src={msg.image} alt="Zion Generation" className="w-full h-auto max-h-[500px] object-contain bg-black/20" referrerPolicy="no-referrer" />
                      {msg.isImageGen && (
                        <div className="p-3 bg-black/40 flex items-center justify-between text-[10px] font-mono opacity-60">
                          <div className="flex items-center gap-2">
                            <ImageIcon size={12} />
                            <span>FREQUÊNCIA VISUAL ZION</span>
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                  {msg.grounding && msg.grounding.length > 0 && (
                    <div className="mt-6 pt-4 border-t border-white/10 space-y-3 max-w-2xl">
                      <p className="text-[10px] font-mono uppercase opacity-40 tracking-widest flex items-center gap-2">
                        <Globe size={10} /> Verificação SDR
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {msg.grounding.map((chunk: any, idx: number) => {
                          const link = chunk.web?.uri || chunk.maps?.uri;
                          const title = chunk.web?.title || chunk.maps?.title || "Fonte";
                          if (!link) return null;
                          return (
                            <a 
                              key={idx}
                              href={link}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="flex items-center justify-between gap-3 px-3 py-2 rounded-xl bg-white/5 border border-white/10 text-[11px] hover:bg-white/10 transition-all group/link"
                            >
                              <div className="flex items-center gap-2 truncate">
                                {chunk.web ? <Globe size={12} className="text-blue-400" /> : <MapPin size={12} className="text-red-400" />}
                                <span className="truncate opacity-70 group-hover/link:opacity-100">{title}</span>
                              </div>
                              <ExternalLink size={10} className="opacity-0 group-hover/link:opacity-100 transition-opacity" />
                            </a>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>

                {/* Action Buttons */}
                {msg.role === 'model' && (
                  <div className="flex items-center gap-1 mt-1 ml-5 opacity-0 group-hover:opacity-100 transition-all duration-200">
                    <button 
                      onClick={() => copyToClipboard(msg.text, i)}
                      className="p-2 hover:bg-white/5 rounded-lg text-white/30 hover:text-white transition-colors flex items-center gap-1.5 text-[10px] font-mono uppercase"
                    >
                      {copiedIndex === i ? (
                        <>
                          <Check size={14} className="text-[#00ff00]" />
                          <span className="text-[#00ff00]">Copiado</span>
                        </>
                      ) : (
                        <>
                          <Copy size={14} />
                        </>
                      )}
                    </button>
                    <button 
                      onClick={() => playAudio(msg.text)}
                      className="p-2 hover:bg-white/5 rounded-lg text-white/30 hover:text-white transition-colors flex items-center gap-1.5 text-[10px] font-mono uppercase"
                    >
                      <Volume2 size={14} />
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}

        {isLoading && (
          <div className="flex justify-start">
            <div className="flex gap-4 max-w-[90%]">
              <div className="w-8 h-8 rounded-lg bg-[#00f2ff]/20 border border-[#00f2ff]/30 flex items-center justify-center">
                <Bot size={16} />
              </div>
              <div className="flex items-center gap-1 px-4 py-3">
                <div className="w-1.5 h-1.5 bg-white/40 rounded-full animate-bounce [animation-delay:-0.3s]" />
                <div className="w-1.5 h-1.5 bg-white/40 rounded-full animate-bounce [animation-delay:-0.15s]" />
                <div className="w-1.5 h-1.5 bg-white/40 rounded-full animate-bounce" />
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Input Area */}
      <div className="w-full px-4 pb-8 pt-2">
        <form 
          onSubmit={handleSubmit}
          className="max-w-3xl mx-auto relative group"
        >
            <div className="relative flex items-center bg-[#2f2f2f] rounded-[26px] border border-white/10 focus-within:border-white/20 transition-all shadow-xl px-2">
              <button 
                type="button"
                className="p-2.5 text-white/40 hover:text-white transition-colors"
              >
                <Plus size={20} />
              </button>
              
              <input 
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Envie uma mensagem para o 777IA..."
                className="flex-1 bg-transparent py-4 px-2 text-[15px] focus:outline-none placeholder:text-white/20"
              />

              <div className="flex items-center gap-1">
                <button 
                  type="button"
                  onClick={() => setIsVoiceEnabled(!isVoiceEnabled)}
                  className={`p-2 rounded-full transition-colors ${isVoiceEnabled ? 'text-[#f27d26]' : 'text-white/20 hover:text-white/40'}`}
                  title={isVoiceEnabled ? "Voz Ativada" : "Voz Desativada"}
                >
                  {isVoiceEnabled ? <Volume2 size={20} /> : <VolumeX size={20} />}
                </button>
                <button 
                  type="submit"
                  disabled={!input.trim() || isLoading}
                  className={`p-2 rounded-full transition-all ${
                    input.trim() && !isLoading 
                      ? 'bg-white text-black hover:bg-white/90' 
                      : 'bg-white/5 text-white/10'
                  }`}
                >
                  <Send size={18} />
                </button>
              </div>
            </div>
          <p className="text-[10px] text-center mt-3 text-white/20 font-mono uppercase tracking-widest">
            Protocolo Zion 999·999·999 — Integração Absoluta
          </p>
        </form>
      </div>
    </div>
  </div>
);
};
