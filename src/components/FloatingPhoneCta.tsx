import {Phone} from 'lucide-react';
import {SITE_CONFIG} from '../data/site';

export function FloatingPhoneCta() {
  return (
    <div className="fixed bottom-4 right-4 z-40">
      <a
        href={SITE_CONFIG.phoneHref}
        aria-label={`Call AKW Computers at ${SITE_CONFIG.phone}`}
        className="inline-flex h-11 items-center gap-2.5 rounded-full border border-blue-500/40 bg-[#0B162C] px-4 text-xs font-semibold text-white shadow-lg transition-transform duration-150 hover:-translate-y-0.5 hover:bg-[#132548] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 whitespace-nowrap"
      >
        <Phone className="h-4 w-4 text-blue-400" aria-hidden="true" />
        <span className="hidden sm:inline">Call Us: {SITE_CONFIG.phone}</span>
        <span className="sm:hidden">Call Office</span>
      </a>
    </div>
  );
}
