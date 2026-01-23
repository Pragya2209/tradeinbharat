'use client';

import { useState } from 'react';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import SearchModal from '@/components/ui/SearchModal';
import { NewsletterModal } from '@/components/ui/NewsletterSubscribe';
import ScrollToTop from '@/components/ui/ScrollToTop';

export default function ClientLayout({ children }: { children: React.ReactNode }) {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isSubscribeOpen, setIsSubscribeOpen] = useState(false);

  return (
    <>
      <ScrollToTop />
      <Header 
        onSearchClick={() => setIsSearchOpen(true)}
        onSubscribeClick={() => setIsSubscribeOpen(true)}
      />
      <main className="flex-1">{children}</main>
      <Footer />
      
      {/* Modals */}
      <SearchModal 
        isOpen={isSearchOpen} 
        onClose={() => setIsSearchOpen(false)} 
      />
      <NewsletterModal 
        isOpen={isSubscribeOpen} 
        onClose={() => setIsSubscribeOpen(false)} 
      />
    </>
  );
}
