'use client';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Send, Sparkles } from 'lucide-react';
import React from 'react';
import type { SuggestRepliesOutput } from '@/lib/types';
import { Skeleton } from './ui/skeleton';

interface RichTextEditorProps {
  onSuggestReplies: () => void;
  suggestedReplies: SuggestRepliesOutput | null;
  isLoadingSuggestions: boolean;
  onSendMessage: (message: string) => void;
}

export function RichTextEditor({ onSuggestReplies, suggestedReplies, isLoadingSuggestions, onSendMessage }: RichTextEditorProps) {
  const [message, setMessage] = React.useState('');

  const handleSuggestionClick = (suggestion: string) => {
    setMessage(suggestion);
  };
  
  const handleSend = () => {
    if (message.trim()) {
      onSendMessage(message.trim());
      setMessage('');
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="p-4 bg-card">
       {isLoadingSuggestions && (
          <div className="p-2 space-y-2">
            <Skeleton className="h-8 w-1/3" />
            <Skeleton className="h-8 w-2/5" />
            <Skeleton className="h-8 w-1/4" />
          </div>
        )
      }
      {suggestedReplies && (
        <div className="p-2 flex flex-wrap gap-2">
          {suggestedReplies.suggestions.map((suggestion, index) => (
            <Button key={index} variant="outline" size="sm" onClick={() => handleSuggestionClick(suggestion)}>
              {suggestion}
            </Button>
          ))}
        </div>
      )}
      <div className="border rounded-lg overflow-hidden flex items-center">
        <Textarea
          placeholder="Reply..."
          className="min-h-[20px] w-full rounded-none border-0 focus-visible:ring-0 p-4 text-base bg-background resize-none"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyDown={handleKeyDown}
          rows={1}
        />
        <Button variant="ghost" size="icon" onClick={onSuggestReplies}>
          <Sparkles className="h-5 w-5" />
        </Button>
        <Button variant="ghost" size="icon" onClick={handleSend}>
          <Send className="h-5 w-5" />
        </Button>
      </div>
    </div>
  );
}
