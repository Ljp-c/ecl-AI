import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Send, Smile, Paperclip, Trash2, Bot, User } from 'lucide-react';
import { cn } from '@/utils/cn';

interface Message {
  id: number;
  type: 'user' | 'ai';
  text: string;
  timestamp: string;
}

export const ChatInterface = () => {
  const [messages, setMessages] = useState<Message[]>([
    { 
      id: 1, 
      type: 'ai', 
      text: 'Hello! I am your AI assistant. How can I help you optimize your workflow today?',
      timestamp: '10:00 AM'
    }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSend = () => {
    if (!input.trim()) return;

    const newMsg: Message = { 
      id: Date.now(), 
      type: 'user', 
      text: input,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, newMsg]);
    setInput('');
    setIsTyping(true);

    // Simulate AI response
    setTimeout(() => {
      setIsTyping(false);
      setMessages(prev => [...prev, { 
        id: Date.now() + 1, 
        type: 'ai', 
        text: 'I have analyzed your request. Based on the current dataset, I recommend running the batch optimization process for better efficiency.',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }]);
    }, 1500);
  };

  const clearChat = () => {
    setMessages([]);
  };

  return (
    <div className="flex flex-col h-full bg-gray-50">
      {/* Header */}
      <div className="h-16 px-6 bg-white border-b border-gray-200 flex items-center justify-between shadow-sm flex-shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center">
            <Bot className="w-5 h-5 text-[#165DFF]" />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-[#333]">AI Assistant</h2>
            <p className="text-xs text-green-600 flex items-center">
              <span className="w-2 h-2 rounded-full bg-green-500 mr-1" />
              Online
            </p>
          </div>
        </div>
        <button 
          onClick={clearChat}
          className="p-2 text-gray-500 hover:bg-gray-100 rounded-full transition-colors"
          title="Clear Chat"
        >
          <Trash2 className="w-5 h-5" />
        </button>
      </div>

      {/* Messages Area */}
      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-6 space-y-6 custom-scrollbar"
      >
        {messages.map((msg) => (
          <motion.div
            key={msg.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className={cn(
              "flex gap-4 max-w-[80%]",
              msg.type === 'user' ? "ml-auto flex-row-reverse" : ""
            )}
          >
            <div className={cn(
              "w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 shadow-sm",
              msg.type === 'user' ? "bg-[#165DFF]" : "bg-white border border-gray-200"
            )}>
              {msg.type === 'user' ? (
                <User className="w-5 h-5 text-white" />
              ) : (
                <Bot className="w-5 h-5 text-[#165DFF]" />
              )}
            </div>
            
            <div className="flex flex-col gap-1">
              <div className={cn(
                "p-4 rounded-2xl text-sm leading-relaxed shadow-sm",
                msg.type === 'user' 
                  ? "bg-[#165DFF] text-white rounded-tr-none" 
                  : "bg-white border border-gray-200 text-[#333] rounded-tl-none"
              )}>
                {msg.text}
              </div>
              <span className={cn(
                "text-xs text-gray-400",
                msg.type === 'user' ? "text-right" : "text-left"
              )}>
                {msg.timestamp}
              </span>
            </div>
          </motion.div>
        ))}

        {isTyping && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex gap-4 max-w-[80%]"
          >
            <div className="w-10 h-10 rounded-full bg-white border border-gray-200 flex items-center justify-center flex-shrink-0 shadow-sm">
              <Bot className="w-5 h-5 text-[#165DFF]" />
            </div>
            <div className="bg-white border border-gray-200 p-4 rounded-2xl rounded-tl-none flex gap-1 items-center h-12 shadow-sm">
              <span className="w-2 h-2 bg-[#165DFF] rounded-full animate-bounce [animation-delay:-0.3s]" />
              <span className="w-2 h-2 bg-[#165DFF] rounded-full animate-bounce [animation-delay:-0.15s]" />
              <span className="w-2 h-2 bg-[#165DFF] rounded-full animate-bounce" />
            </div>
          </motion.div>
        )}
      </div>

      {/* Input Area */}
      <div className="p-6 bg-white border-t border-gray-200 flex-shrink-0">
        <div className="max-w-4xl mx-auto relative">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                handleSend();
              }
            }}
            placeholder="Type your message here..."
            className="w-full bg-gray-50 border border-gray-300 rounded-xl py-4 pl-4 pr-32 text-sm text-[#333] placeholder:text-gray-400 focus:outline-none focus:border-[#165DFF] focus:ring-1 focus:ring-[#165DFF] transition-all resize-none h-[80px]"
          />
          
          <div className="absolute bottom-4 right-4 flex items-center gap-2">
            <button className="p-2 text-gray-400 hover:text-[#165DFF] transition-colors rounded-full hover:bg-gray-100">
              <Paperclip className="w-5 h-5" />
            </button>
            <button className="p-2 text-gray-400 hover:text-[#165DFF] transition-colors rounded-full hover:bg-gray-100">
              <Smile className="w-5 h-5" />
            </button>
            <button 
              onClick={handleSend}
              disabled={!input.trim()}
              className="p-2 bg-[#165DFF] text-white rounded-lg hover:bg-blue-600 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-sm"
            >
              <Send className="w-5 h-5" />
            </button>
          </div>
        </div>
        <p className="text-center text-xs text-gray-400 mt-2">
          Press Enter to send, Shift + Enter for new line
        </p>
      </div>
    </div>
  );
};
