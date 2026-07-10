import React, { useRef, useEffect } from 'react';
import { SendHorizontal, Loader2 } from 'lucide-react';

interface ChatInputProps {
  input: string;
  handleInputChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
  handleSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
  isLoading: boolean;
}

export function ChatInput({ input, handleInputChange, handleSubmit, isLoading }: ChatInputProps) {
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Auto-resize textarea
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 200)}px`;
    }
  }, [input]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      if (input.trim() && !isLoading) {
        // Trigger submit
        const form = e.currentTarget.form;
        if (form) form.requestSubmit();
      }
    }
  };

  return (
    <div className="fixed bottom-0 w-full bg-gradient-to-t from-background via-background/90 to-transparent pt-12 pb-6 px-4 z-20 pointer-events-none">
      <div className="max-w-3xl mx-auto pointer-events-auto">
        <form 
          onSubmit={handleSubmit}
          className="relative flex items-end shadow-[0_8px_32px_rgba(0,0,0,0.5)] bg-bot-bg backdrop-blur-xl border border-white/10 rounded-2xl overflow-hidden focus-within:border-blue-500/50 focus-within:shadow-[0_0_20px_rgba(37,99,235,0.2)] transition-all duration-300"
        >
          <textarea
            ref={textareaRef}
            value={input}
            onChange={handleInputChange}
            onKeyDown={handleKeyDown}
            placeholder="Message AI Assistant..."
            className="w-full max-h-[200px] bg-transparent text-foreground placeholder-muted-foreground p-4 pr-14 resize-none outline-none overflow-y-auto leading-relaxed"
            rows={1}
            disabled={isLoading}
          />
          <button
            type="submit"
            disabled={isLoading || !input.trim()}
            className="absolute right-2.5 bottom-2.5 p-2.5 rounded-xl bg-gradient-to-br from-blue-600 to-cyan-500 text-white shadow-[0_0_15px_rgba(37,99,235,0.3)] hover:shadow-[0_0_25px_rgba(37,99,235,0.6)] disabled:opacity-50 disabled:shadow-none hover:scale-105 active:scale-95 transition-all duration-300 flex items-center justify-center"
          >
            {isLoading ? <Loader2 size={18} className="animate-spin" /> : <SendHorizontal size={18} />}
          </button>
        </form>
        <div className="text-center mt-3 text-[11px] font-medium text-muted-foreground tracking-wide opacity-70">
          AI Assistant can make mistakes. Consider verifying important information.
        </div>
      </div>
    </div>
  );
}
