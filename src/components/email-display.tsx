import type { Email } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Separator } from '@/components/ui/separator';
import { Archive, ArrowLeft, MoreVertical, Trash2 } from 'lucide-react';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { RichTextEditor } from './rich-text-editor';
import { ScrollArea } from './ui/scroll-area';
import { suggestReplies } from '@/ai/flows/suggest-replies-flow';
import type { SuggestRepliesOutput } from '@/lib/types';
import React, { useState } from 'react';

interface EmailDisplayProps {
  email: Email;
  onBack?: () => void;
}

export function EmailDisplay({ email: initialEmail, onBack }: EmailDisplayProps) {
  const [email, setEmail] = useState(initialEmail);
  const [suggestedReplies, setSuggestedReplies] = useState<SuggestRepliesOutput | null>(null);
  const [isLoadingSuggestions, setIsLoadingSuggestions] = useState(false);

  const handleSuggestReplies = async () => {
    setIsLoadingSuggestions(true);
    try {
      const replies = await suggestReplies({ emailBody: email.body });
      setSuggestedReplies(replies);
    } catch (error) {
      console.error("Error suggesting replies:", error);
    } finally {
      setIsLoadingSuggestions(false);
    }
  };
  
  const handleSendMessage = (message: string) => {
    const newMessage = `<p>${message}</p>`;
    setEmail(prevEmail => ({
        ...prevEmail,
        body: prevEmail.body + `<div class="flex items-start gap-4 justify-end"><div class="prose prose-sm dark:prose-invert max-w-none text-primary-foreground bg-primary p-3 rounded-lg">${newMessage}</div></div>`
    }));
    setSuggestedReplies(null); 
  };
  
  return (
    <div className="flex flex-col h-full bg-background">
      <div className="p-4 border-b flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          {onBack &&
            <Button variant="ghost" size="icon" className="md:hidden" onClick={onBack}>
              <ArrowLeft className="h-5 w-5" />
            </Button>
          }
          <div className="flex items-center gap-3">
            <Avatar className="h-9 w-9">
              <AvatarImage src={email.contact.avatar} alt={email.contact.name} data-ai-hint="avatar person" />
              <AvatarFallback>{email.contact.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <div>
              <p className="font-semibold">{email.contact.name}</p>
              <p className="text-xs text-muted-foreground">{email.contact.email}</p>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-1">
          <time className="text-sm text-muted-foreground hidden sm:inline-block">{email.date}</time>
          <Button variant="ghost" size="icon" className="hidden sm:inline-flex">
            <Archive className="h-5 w-5" />
          </Button>
          <Button variant="ghost" size="icon" className="hidden sm:inline-flex">
            <Trash2 className="h-5 w-5" />
          </Button>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon">
                <MoreVertical className="h-5 w-5" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem>Mark as unread</DropdownMenuItem>
              <DropdownMenuItem>Star</DropdownMenuItem>
              <DropdownMenuItem>Snooze</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
      <ScrollArea className="flex-1">
        <div className="p-6 space-y-4">
            <h1 className="text-2xl font-bold mb-4">{email.subject}</h1>
            <div className="flex items-start gap-4">
                <Avatar className="h-9 w-9">
                    <AvatarImage src={email.contact.avatar} alt={email.contact.name} data-ai-hint="avatar person" />
                    <AvatarFallback>{email.contact.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <div
                    className="prose prose-sm dark:prose-invert max-w-none text-foreground bg-secondary p-3 rounded-lg"
                    dangerouslySetInnerHTML={{ __html: email.body }}
                />
            </div>
        </div>
      </ScrollArea>
      <Separator />
      <RichTextEditor onSuggestReplies={handleSuggestReplies} suggestedReplies={suggestedReplies} isLoadingSuggestions={isLoadingSuggestions} onSendMessage={handleSendMessage} />
    </div>
  );
}
