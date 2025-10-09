import { useState, useRef, useEffect } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Send, Bot, User, Dumbbell, Apple, TrendingUp, Sparkles } from 'lucide-react';
import { api } from '../utils/api';
import logoImage from 'figma:asset/68cf0a1ab689a31ac684ae56a30db21d3313e184.png';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

export function Chatbot() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'assistant',
      content: '¡Hola! 👋 Soy tu asistente personal de fitness de GymApp. Puedo ayudarte con rutinas de ejercicio, planes nutricionales, consejos de entrenamiento y mucho más. ¿En qué puedo ayudarte hoy?',
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const suggestedPrompts = [
    { icon: Dumbbell, text: 'Crear rutina de pesas', color: 'bg-blue-500 hover:bg-blue-600' },
    { icon: Apple, text: 'Plan de alimentación', color: 'bg-green-500 hover:bg-green-600' },
    { icon: TrendingUp, text: 'Consejos para ganar músculo', color: 'bg-purple-500 hover:bg-purple-600' },
    { icon: Sparkles, text: 'Ejercicios para principiantes', color: 'bg-orange-500 hover:bg-orange-600' },
  ];

  const handleSendMessage = async () => {
    if (!input.trim() || loading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: input,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setLoading(true);

    try {
      const response = await api.chatWithAI(input);
      
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: response.message,
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, assistantMessage]);
    } catch (error) {
      console.error('Error sending message:', error);
      
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: 'Lo siento, hubo un error al procesar tu mensaje. Por favor, intenta de nuevo.',
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setLoading(false);
    }
  };

  const handlePromptClick = (prompt: string) => {
    setInput(prompt);
  };

  return (
    <div className="flex flex-col h-full max-w-5xl mx-auto">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-t-xl sm:rounded-t-2xl p-3 sm:p-5 flex-shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 sm:w-12 sm:h-12 bg-white rounded-full flex items-center justify-center flex-shrink-0">
            <img src={logoImage} alt="AI Bot" className="w-6 h-6 sm:w-8 sm:h-8 object-contain" />
          </div>
          <div className="flex-1 min-w-0">
            <h2 className="text-white text-base sm:text-xl truncate">Asistente IA de GymApp</h2>
            <p className="text-white/80 text-xs sm:text-sm">Tu coach personal inteligente</p>
          </div>
          <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 bg-green-400 rounded-full animate-pulse flex-shrink-0"></div>
        </div>
      </div>

      {/* Messages Container */}
      <div className="flex-1 overflow-y-auto bg-gradient-to-b from-slate-50 to-white p-3 sm:p-4 space-y-3 sm:space-y-4">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex gap-2 sm:gap-3 ${message.role === 'user' ? 'flex-row-reverse' : 'flex-row'} items-start`}
          >
            {/* Avatar */}
            <div
              className={`w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center flex-shrink-0 ${
                message.role === 'user'
                  ? 'bg-gradient-to-br from-blue-500 to-purple-600'
                  : 'bg-gradient-to-br from-slate-100 to-slate-200'
              }`}
            >
              {message.role === 'user' ? (
                <User className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
              ) : (
                <Bot className="w-4 h-4 sm:w-5 sm:h-5 text-slate-700" />
              )}
            </div>

            {/* Message Bubble */}
            <div
              className={`max-w-[80%] sm:max-w-[75%] rounded-2xl p-3 sm:p-4 shadow-sm ${
                message.role === 'user'
                  ? 'bg-gradient-to-br from-blue-500 to-purple-600 text-white'
                  : 'bg-white border border-slate-200 text-slate-900'
              }`}
            >
              <p className="text-sm sm:text-base whitespace-pre-wrap break-words leading-relaxed">{message.content}</p>
              <p
                className={`text-xs mt-2 ${
                  message.role === 'user' ? 'text-white/70' : 'text-slate-500'
                }`}
              >
                {message.timestamp.toLocaleTimeString('es', {
                  hour: '2-digit',
                  minute: '2-digit',
                })}
              </p>
            </div>
          </div>
        ))}

        {loading && (
          <div className="flex gap-2 sm:gap-3 items-start">
            <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-gradient-to-br from-slate-100 to-slate-200 flex items-center justify-center flex-shrink-0">
              <Bot className="w-4 h-4 sm:w-5 sm:h-5 text-slate-700" />
            </div>
            <div className="bg-white border border-slate-200 rounded-2xl p-3 sm:p-4 shadow-sm">
              <div className="flex gap-2">
                <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce"></div>
                <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
              </div>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Suggested Prompts */}
      {messages.length === 1 && (
        <div className="bg-white border-t border-slate-100 p-3 sm:p-4 flex-shrink-0">
          <p className="text-xs sm:text-sm text-slate-600 mb-2 sm:mb-3">Sugerencias para empezar:</p>
          <div className="grid grid-cols-2 gap-2">
            {suggestedPrompts.map((prompt, index) => (
              <button
                key={index}
                onClick={() => handlePromptClick(prompt.text)}
                className={`flex items-center gap-2 p-2.5 sm:p-3 rounded-lg sm:rounded-xl ${prompt.color} text-white hover:shadow-lg transition-all text-xs sm:text-sm`}
              >
                <prompt.icon className="w-4 h-4 flex-shrink-0" />
                <span className="text-left truncate">{prompt.text}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Input Area */}
      <div className="bg-white border-t border-slate-200 p-3 sm:p-4 rounded-b-xl sm:rounded-b-2xl flex-shrink-0 shadow-lg">
        <div className="flex gap-2">
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && !loading && handleSendMessage()}
            placeholder="Escribe tu mensaje..."
            className="flex-1 h-10 sm:h-12 text-sm sm:text-base border-slate-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
            disabled={loading}
          />
          <Button
            onClick={handleSendMessage}
            disabled={loading || !input.trim()}
            className="h-10 sm:h-12 px-3 sm:px-6 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 disabled:opacity-50 disabled:cursor-not-allowed shadow-md"
          >
            <Send className="w-4 h-4 sm:w-5 sm:h-5" />
          </Button>
        </div>
      </div>
    </div>
  );
}
