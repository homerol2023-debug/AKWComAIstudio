import {Phone} from 'lucide-react';
import {Link} from 'react-router-dom';
import {SITE_CONFIG} from '../data/site';

interface ContactCtaSectionProps {
  headline?: string;
  supportingText?: string;
}

export function ContactCtaSection({
  headline = "Let's Build a Smarter Technology Environment for Your Business.",
  supportingText = 'Tell us about your IT requirements. Our team will help you identify the right technology solutions for your business.',
}: ContactCtaSectionProps) {
  return (
    <section className="bg-[#0B162C] py-16 text-white sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 rounded-2xl border border-white/10 bg-[#10203F] p-8 sm:p-12 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <h2 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
              {headline}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-300">{supportingText}</p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center shrink-0">
            <Link
              to="/contact"
              className="inline-flex h-11 items-center justify-center rounded-lg bg-[#1D63FF] px-6 text-sm font-semibold text-white transition-colors hover:bg-blue-600 whitespace-nowrap"
            >
              Request a Consultation
            </Link>
            <a
              href={SITE_CONFIG.phoneHref}
              className="inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-white/20 bg-white/5 px-5 text-sm font-semibold text-white transition-colors hover:bg-white/10 whitespace-nowrap"
            >
              <Phone className="h-4 w-4 text-blue-300" aria-hidden="true" />
              <span>Contact Our Team</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
