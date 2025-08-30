'use client'
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Bold, Italic, Underline, Strikethrough, Link, List, ListOrdered, Paperclip } from 'lucide-react';
import { Separator } from './ui/separator';

export function RichTextEditor() {
  return (
    <div className="p-4 bg-card">
      <div className="border rounded-lg overflow-hidden">
        <div className="p-2 border-b flex items-center gap-1 flex-wrap bg-background">
          <Button variant="ghost" size="icon"><Bold className="h-4 w-4" /></Button>
          <Button variant="ghost" size="icon"><Italic className="h-4 w-4" /></Button>
          <Button variant="ghost" size="icon"><Underline className="h-4 w-4" /></Button>
          <Button variant="ghost" size="icon"><Strikethrough className="h-4 w-4" /></Button>
          <Separator orientation="vertical" className="h-6 mx-1" />
          <Button variant="ghost" size="icon"><Link className="h-4 w-4" /></Button>
          <Button variant="ghost" size="icon"><List className="h-4 w-4" /></Button>
          <Button variant="ghost" size="icon"><ListOrdered className="h-4 w-4" /></Button>
        </div>
        <Textarea
          placeholder="Reply..."
          className="min-h-[120px] w-full rounded-none border-0 focus-visible:ring-0 p-4 text-base bg-background"
        />
        <div className="p-2 border-t flex justify-between items-center bg-background">
          <Button variant="ghost" size="icon">
            <Paperclip className="h-4 w-4" />
          </Button>
          <Button>Send</Button>
        </div>
      </div>
    </div>
  );
}
