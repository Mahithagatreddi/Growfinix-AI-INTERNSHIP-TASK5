import React from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { User, Bot } from 'lucide-react';
import { UIMessage } from 'ai';

interface ChatMessageProps {
  message: UIMessage;
}

export function ChatMessage({ message }: ChatMessageProps) {
  const isUser = message.role === 'user';

  return (
    <div className="py-4 w-full">
      <div className={`max-w-3xl mx-auto flex gap-4 px-4 sm:px-6 w-full group ${isUser ? 'justify-end' : 'justify-start'}`}>
        
        {/* AI Avatar (Left) */}
        {!isUser && (
          <div className="shrink-0 w-9 h-9 rounded-full flex items-center justify-center bg-background border border-border/40 shadow-[0_0_15px_rgba(37,99,235,0.2)] text-blue-400 mt-1">
            <Bot size={18} />
          </div>
        )}

        <div className={`flex flex-col space-y-1.5 min-w-0 max-w-[85%] ${isUser ? 'items-end' : 'items-start'}`}>
          <div className="text-[13px] font-medium text-muted-foreground px-1">
            {isUser ? 'You' : 'AI Assistant'}
          </div>
          
          <div className={`
            px-5 py-3.5 rounded-2xl break-words
            ${isUser 
              ? 'bg-gradient-to-br from-blue-600 to-cyan-500 text-white rounded-tr-sm shadow-[0_4px_20px_rgba(37,99,235,0.25)]' 
              : 'bg-bot-bg backdrop-blur-md border border-white/5 text-foreground rounded-tl-sm shadow-[0_4px_20px_rgba(0,0,0,0.1)]'
            }
          `}>
            <div className={`prose prose-sm sm:prose-base dark:prose-invert max-w-none ${isUser ? 'text-white' : 'text-foreground'}`}>
              {isUser ? (
                <p className="whitespace-pre-wrap m-0">
                  {(message as any).content || (message.parts?.map(part => part.type === 'text' ? part.text : '').join('') || '')}
                </p>
              ) : (
                <ReactMarkdown remarkPlugins={[remarkGfm]}>
                  {(message as any).content || (message.parts?.map(part => part.type === 'text' ? part.text : '').join('') || '')}
                </ReactMarkdown>
              )}
            </div>
          </div>
        </div>

        {/* User Avatar (Right) */}
        {isUser && (
          <div className="shrink-0 w-9 h-9 rounded-full flex items-center justify-center bg-gradient-to-br from-blue-500 to-cyan-400 shadow-[0_0_15px_rgba(37,99,235,0.3)] text-white mt-1">
            <User size={18} />
          </div>
        )}

      </div>
    </div>
  );
}
