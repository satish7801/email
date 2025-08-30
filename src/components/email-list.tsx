'use client'
import type { Email } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Search, PenSquare } from 'lucide-react';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { cn } from '@/lib/utils';
import { Badge } from './ui/badge';
import { ScrollArea } from './ui/scroll-area';

interface EmailListProps {
  emails: Email[];
  selectedEmailId?: string;
  onSelectEmail: (email: Email) => void;
}

export function EmailList({ emails, selectedEmailId, onSelectEmail }: EmailListProps) {
  return (
    <div className="flex flex-col h-full">
      <div className="p-4 space-y-4 border-b">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold font-headline">Inbox</h2>
          <Button variant="ghost" size="icon">
            <PenSquare className="h-5 w-5 text-muted-foreground" />
          </Button>
        </div>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Search" className="pl-10 bg-background" />
        </div>
        <Tabs defaultValue="all" className="w-full">
          <TabsList className="grid w-full grid-cols-4 h-9">
            <TabsTrigger value="all" className="text-xs">All</TabsTrigger>
            <TabsTrigger value="unread" className="text-xs">Unread</TabsTrigger>
            <TabsTrigger value="sent" className="text-xs">Sent</TabsTrigger>
            <TabsTrigger value="drafts" className="text-xs">Drafts</TabsTrigger>
          </TabsList>
        </Tabs>
      </div>
      <ScrollArea className="flex-1">
        <ul className="divide-y divide-border">
          {emails.map((email) => (
            <li
              key={email.id}
              onClick={() => onSelectEmail(email)}
              className={cn(
                "p-4 cursor-pointer hover:bg-accent/50 relative",
                selectedEmailId === email.id && 'bg-accent/80'
              )}
            >
              {!email.isRead && <span className="absolute left-2 top-1/2 -translate-y-1/2 h-2 w-2 rounded-full bg-blue-500"></span>}
              <div className="flex justify-between items-start mb-1">
                <p className={cn("font-semibold text-sm", !email.isRead ? "text-foreground" : "text-muted-foreground" )}>{email.from}</p>
                <time className="text-xs text-muted-foreground">{email.date}</time>
              </div>
              <p className={cn("text-sm font-medium", !email.isRead && "text-foreground")}>{email.subject}</p>
              <p className="text-xs text-muted-foreground truncate">{email.preview}</p>
              <div className="flex gap-1.5 mt-2">
                {email.labels.map(label => <Badge key={label} variant="secondary" className="text-xs">{label}</Badge>)}
              </div>
            </li>
          ))}
        </ul>
      </ScrollArea>
    </div>
  );
}
