import { MessageCircle } from 'lucide-react';
import { GENERAL_WHATSAPP_URL } from '../data/clinic';

export function StickyWhatsApp() {
  return (
    <a
      href={GENERAL_WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Book on WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex h-12 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#25D366] px-5 text-sm font-bold text-[#052e16] shadow-lg shadow-[#052e16]/25 transition-all duration-150 hover:bg-[#1ec45c] active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#052e16]"
    >
      <MessageCircle className="h-5 w-5" aria-hidden="true" />
      <span className="sm:hidden">WhatsApp</span>
      <span className="hidden sm:inline">Book on WhatsApp</span>
    </a>
  );
}
