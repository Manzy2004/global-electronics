
import React from 'react';

import { buildWhatsAppLink } from '../constants';
import { WhatsApp } from './Icons';

const WhatsAppButton: React.FC = () => {
  const message = 'Hello Global Electronics, I would like to discuss air conditioning solutions.';
  const href = buildWhatsAppLink(message);

  return (
    <div className="fixed bottom-4 right-4 z-[85] flex items-center gap-2 sm:bottom-6 sm:right-6">
      <div className="hidden rounded-lg border border-hairline bg-[var(--surface)] px-3 py-2 text-[10px] font-bold uppercase tracking-[0.14em] text-[var(--text-2)] shadow-[var(--shadow-card)] md:flex">
        Chat on WhatsApp
      </div>
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_22px_44px_-20px_rgba(37,211,102,0.9)] transition-transform hover:-translate-y-0.5 hover:scale-[1.02] active:scale-[0.99]"
        aria-label="Chat on WhatsApp"
        title="Chat on WhatsApp"
        data-cursor="contact"
        data-cursor-label="Chat"
      >
        <WhatsApp className="h-5 w-5" />
      </a>
    </div>
  );
};

export default WhatsAppButton;
