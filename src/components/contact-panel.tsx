import type { Contact } from '@/lib/types';
import Image from 'next/image';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Mail, Phone, Video } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Separator } from './ui/separator';
import { ScrollArea } from './ui/scroll-area';

interface ContactPanelProps {
  contact: Contact;
}

export function ContactPanel({ contact }: ContactPanelProps) {
  const statusColor = {
    Online: 'bg-green-500', // Using direct color for status is common
    Offline: 'bg-gray-400',
    Away: 'bg-yellow-500',
  };

  return (
    <aside className="w-80 border-l bg-card flex flex-col h-full">
      <div className="p-6 flex flex-col items-center text-center border-b">
        <div className="relative mb-4">
          <Avatar className="w-24 h-24 text-4xl">
            <AvatarImage src={contact.avatar} alt={contact.name} data-ai-hint="avatar person" />
            <AvatarFallback>{contact.name.charAt(0)}</AvatarFallback>
          </Avatar>
          <span className={cn('absolute bottom-1 right-1 block h-4 w-4 rounded-full border-2 border-card', statusColor[contact.status])} />
        </div>
        <h3 className="text-xl font-bold font-headline">{contact.name}</h3>
        <p className="text-sm text-muted-foreground">{contact.email}</p>
        <div className="flex gap-2 mt-4">
          <Button size="icon" variant="outline"><Mail className="h-4 w-4" /></Button>
          <Button size="icon" variant="outline"><Phone className="h-4 w-4" /></Button>
          <Button size="icon" variant="outline"><Video className="h-4 w-4" /></Button>
        </div>
      </div>
      <ScrollArea className="flex-1">
        <div className="p-6 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">On a team with</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {contact.team.length > 0 ? contact.team.map(member => (
                <div key={member.name} className="flex items-center gap-3">
                  <Avatar className="h-9 w-9">
                    <AvatarImage src={member.avatar} alt={member.name} data-ai-hint="avatar person" />
                    <AvatarFallback>{member.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-medium text-sm">{member.name}</p>
                  </div>
                </div>
              )) : <p className="text-sm text-muted-foreground">No team members to show.</p>}
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Attachments</CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-2 gap-2">
              <Image src="https://picsum.photos/100/100?random=1" data-ai-hint="document" alt="Attachment" width={100} height={100} className="rounded-md object-cover" />
              <Image src="https://picsum.photos/100/100?random=2" data-ai-hint="spreadsheet" alt="Attachment" width={100} height={100} className="rounded-md object-cover" />
              <Image src="https://picsum.photos/100/100?random=3" data-ai-hint="presentation" alt="Attachment" width={100} height={100} className="rounded-md object-cover" />
              <Image src="https://picsum.photos/100/100?random=4" data-ai-hint="image" alt="Attachment" width={100} height={100} className="rounded-md object-cover" />
            </CardContent>
          </Card>
        </div>
      </ScrollArea>
    </aside>
  );
}
