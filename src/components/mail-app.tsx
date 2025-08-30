'use client';
import { useState, useEffect } from 'react';
import type { Email } from '@/lib/types';
import { Sidebar } from '@/components/sidebar';
import { ContactPanel } from '@/components/contact-panel';
import { EmailList } from './email-list';
import { EmailDisplay } from './email-display';
import { dummyEmails } from '@/lib/dummy-data';

export function MailApp() {
  const [selectedEmail, setSelectedEmail] = useState<Email | null>(null);

  // For mobile view, we need to know if we are showing list or detail
  const [mobileView, setMobileView] = useState<'list' | 'detail'>('list');

  useEffect(() => {
    setSelectedEmail(dummyEmails[0]);
  }, []);

  const handleSelectEmail = (email: Email) => {
    setSelectedEmail(email);
    setMobileView('detail');
  };

  const handleBack = () => {
    setMobileView('list');
    setSelectedEmail(null);
  };
  
  return (
    <div className="flex h-screen w-full bg-background font-body text-sm">
      {/* Desktop sidebar */}
      <div className="hidden md:flex">
        <Sidebar />
      </div>

      {/* Main content */}
      <div className="flex flex-1 min-w-0">
        {/* Desktop/Tablet Email List */}
        <div className="hidden md:flex md:w-[320px] lg:w-[380px] border-r bg-card flex-col">
          <EmailList emails={dummyEmails} selectedEmailId={selectedEmail?.id} onSelectEmail={handleSelectEmail} />
        </div>

        {/* Desktop Email Display */}
        <div className="hidden md:flex flex-1 flex-col">
          {selectedEmail ? <EmailDisplay email={selectedEmail} /> : (
            <div className="h-full flex items-center justify-center text-muted-foreground">
              Select an email to view its content.
            </div>
          )}
        </div>

        {/* Mobile View */}
        <div className="w-full md:hidden">
          {mobileView === 'list' ? (
            <EmailList emails={dummyEmails} onSelectEmail={handleSelectEmail} />
          ) : selectedEmail && (
            <EmailDisplay email={selectedEmail} onBack={handleBack} />
          )}
        </div>
      </div>

      {/* Contact Panel */}
      <div className="hidden lg:flex">
        {selectedEmail && <ContactPanel contact={selectedEmail.contact} />}
      </div>
    </div>
  );
}
