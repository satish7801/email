import {
  Inbox,
  Send,
  FileText,
  Archive,
  Trash2,
  Users,
  Calendar,
  Settings,
  Star,
  Mail,
  PlusCircle
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

export function Sidebar() {
  return (
    <aside className="w-64 flex flex-col border-r bg-card h-full">
      <div className="p-4 flex items-center gap-2 border-b">
        <Mail className="h-7 w-7 text-primary" />
        <h1 className="text-xl font-bold font-headline">InboxFlow</h1>
      </div>
      <div className="p-4">
        <Button className="w-full">
          Compose
        </Button>
      </div>
      <nav className="flex-1 px-4 space-y-1">
        <NavItem icon={<Inbox size={18} />} text="Inbox" count={2} active />
        <NavItem icon={<Star size={18} />} text="Starred" />
        <NavItem icon={<Send size={18} />} text="Sent" />
        <NavItem icon={<FileText size={18} />} text="Drafts" />
        <NavItem icon={<Archive size={18} />} text="Archive" />
        <NavItem icon={<Trash2 size={18} />} text="Trash" />
      </nav>
      <div className="px-4 py-2">
        <h2 className="px-2 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
          Labels
        </h2>
        <div className="mt-2 space-y-1">
          <LabelItem color="bg-[hsl(var(--chart-1))]" text="Bug" />
          <LabelItem color="bg-[hsl(var(--chart-2))]" text="Feature" />
          <LabelItem color="bg-[hsl(var(--chart-4))]" text="Enhancement" />
          <a href="#" className="flex items-center gap-3 px-3 py-2 rounded-md text-sm text-muted-foreground hover:bg-accent hover:text-accent-foreground">
            <PlusCircle size={16} />
            <span>Create New</span>
          </a>
        </div>
      </div>
      <div className="mt-auto p-4 border-t">
        <NavItem icon={<Users size={18} />} text="Contacts" />
        <NavItem icon={<Calendar size={18} />} text="Calendar" />
        <NavItem icon={<Settings size={18} />} text="Settings" />
      </div>
    </aside>
  );
}

function NavItem({ icon, text, count, active }: { icon: React.ReactNode, text: string, count?: number, active?: boolean }) {
  return (
    <a
      href="#"
      className={cn(
        "flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors",
        active
          ? 'bg-accent text-accent-foreground'
          : 'text-muted-foreground hover:bg-accent/50 hover:text-foreground'
      )}
    >
      {icon}
      <span className="flex-1">{text}</span>
      {count && (
        <Badge variant={active ? 'default' : 'secondary'} className="rounded-full">
          {count}
        </Badge>
      )}
    </a>
  );
}

function LabelItem({ color, text }: { color: string, text: string }) {
  return (
    <a href="#" className="flex items-center gap-3 px-3 py-2 rounded-md text-sm text-muted-foreground hover:bg-accent/50 hover:text-foreground">
      <span className={cn("h-2.5 w-2.5 rounded-full", color)} />
      <span>{text}</span>
    </a>
  );
}
