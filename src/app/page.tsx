'use client';

import { useChat } from '@ai-sdk/react';
import { useEffect, useRef, useState } from 'react';
import { ChatMessage } from '@/components/ChatMessage';
import { ChatInput } from '@/components/ChatInput';

export default function ChatInterface() {
  const [input, setInput] = useState('');
  const chatObj = useChat();
  const { messages, sendMessage, status } = chatObj;

  const isLoading = status === 'streaming' || status === 'submitted';

  const handleInputChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setInput(e.target.value);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;
    
    // Add user message
    if (sendMessage) {
       // @ts-ignore
       sendMessage({ role: 'user', content: input });
    } else {
       console.error("sendMessage not found on chatObj", Object.keys(chatObj));
    }
    setInput('');
  };

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  return (
    <main className="flex flex-col h-full bg-background relative pb-[140px]">
      {/* Header */}
      <header className="sticky top-0 z-10 bg-background/80 backdrop-blur-md border-b border-border p-4 flex items-center justify-center">
        <h1 className="text-lg font-semibold bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
          AI Assistant
        </h1>
      </header>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto pt-6 pb-[140px] px-2 md:px-0 scroll-smooth">
        {messages.length === 0 ? (
          <div className="h-[80%] flex flex-col items-center justify-center p-8 text-center animate-in fade-in slide-in-from-bottom-8 duration-1000">
            <div className="w-20 h-20 bg-gradient-to-br from-blue-600 to-cyan-500 rounded-3xl flex items-center justify-center mb-8 shadow-[0_0_40px_rgba(37,99,235,0.4)] backdrop-blur-md border border-white/20 hover:scale-105 transition-transform duration-500">
              <svg className="w-10 h-10 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <h2 className="text-3xl font-bold text-foreground mb-4 tracking-tight drop-shadow-sm">How can I help you today?</h2>
            <p className="text-muted-foreground max-w-md text-lg font-light leading-relaxed">
              I can answer questions, help you write code, or just chat. Ask me anything!
            </p>
            {chatObj.error && <p className="text-red-400 mt-6 bg-red-950/30 p-3 rounded-lg border border-red-500/20 backdrop-blur-md">Error: {chatObj.error.message}</p>}
          </div>
        ) : (
          <div className="flex flex-col space-y-2">
            {messages.map((m) => (
              <ChatMessage key={m.id} message={m} />
            ))}
            
            {/* Typing Indicator */}
            {status === 'submitted' && (
              <div className="py-4 w-full flex justify-start animate-in fade-in duration-300">
                <div className="max-w-3xl mx-auto flex gap-4 px-4 sm:px-6 w-full">
                  <div className="shrink-0 w-9 h-9 rounded-full flex items-center justify-center bg-background border border-border/40 shadow-[0_0_15px_rgba(37,99,235,0.2)] text-blue-400 mt-1">
                    <svg className="w-[18px] h-[18px]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div className="flex flex-col space-y-1.5 items-start">
                    <div className="text-[13px] font-medium text-muted-foreground px-1">
                      AI Assistant
                    </div>
                    <div className="px-5 py-4 rounded-2xl rounded-tl-sm bg-bot-bg backdrop-blur-md border border-white/5 shadow-[0_4px_20px_rgba(0,0,0,0.1)] flex items-center gap-1.5 h-[48px]">
                      <div className="w-1.5 h-1.5 rounded-full bg-blue-400 typing-dot"></div>
                      <div className="w-1.5 h-1.5 rounded-full bg-blue-400 typing-dot"></div>
                      <div className="w-1.5 h-1.5 rounded-full bg-blue-400 typing-dot"></div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {chatObj.error && <div className="text-red-400 p-4 text-center mt-2 bg-red-950/20 rounded-xl mx-auto max-w-lg border border-red-500/20 backdrop-blur-sm">Error: {chatObj.error.message}</div>}
            <div ref={messagesEndRef} className="h-6" />
          </div>
        )}
      </div>

      {/* Input Form */}
      <ChatInput 
        input={input} 
        handleInputChange={handleInputChange} 
        handleSubmit={handleSubmit} 
        isLoading={isLoading} 
      />
    </main>
  );
}
