import {Breadcrumbs} from '../components/Breadcrumbs';
import {SeoHead} from '../components/SeoHead';
import {SITE_CONFIG} from '../data/site';

export function TermsPage() {
  return (
    <>
      <SeoHead
        title="Terms & Conditions | AKW Computers Private Limited"
        description="Terms and Conditions governing use of www.akwcomputers.com and general engagement terms for AKW Computers Private Limited."
        path="/terms-and-conditions"
        breadcrumbs={[
          {name: 'Home', path: '/'},
          {name: 'Terms & Conditions', path: '/terms-and-conditions'},
        ]}
      />

      <section className="bg-[#0B162C] py-14 text-white">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{label: 'Home', to: '/'}, {label: 'Terms & Conditions'}]} dark />
          <h1 className="font-display text-3xl font-bold text-white sm:text-4xl">
            Terms &amp; Conditions
          </h1>
          <p className="mt-3 text-sm text-slate-300">
            {SITE_CONFIG.companyName} · Last updated: November 2026
          </p>
        </div>
      </section>

      <section className="bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-4xl space-y-8 px-4 text-sm leading-relaxed text-slate-700 sm:px-6 lg:px-8 sm:text-base">
          <div>
            <h2 className="font-display text-xl font-bold text-[#0B162C]">1. Website Use</h2>
            <p className="mt-2">
              By accessing {SITE_CONFIG.websiteDisplay}, you agree to use this website solely for lawful business inquiry and informational purposes related to the IT solutions and services offered by {SITE_CONFIG.companyName}.
            </p>
          </div>

          <div>
            <h2 className="font-display text-xl font-bold text-[#0B162C]">
              2. Service Proposals &amp; Commercial Agreements
            </h2>
            <p className="mt-2">
              Information published on this website provides a general overview of our IT capabilities. Specific hardware pricing, deployment scopes, service-level commitments, warranties, and Annual Maintenance Contract (AMC) terms are governed exclusively by formal written quotations, purchase orders, or executed service agreements.
            </p>
          </div>

          <div>
            <h2 className="font-display text-xl font-bold text-[#0B162C]">3. Intellectual Property</h2>
            <p className="mt-2">
              All original content, copy, structure, and visual materials on this website belong to {SITE_CONFIG.companyName} and may not be reproduced commercially without prior written consent.
            </p>
          </div>

          <div>
            <h2 className="font-display text-xl font-bold text-[#0B162C]">4. Governing Law</h2>
            <p className="mt-2">
              These terms are governed by the applicable laws of India, with jurisdiction in New Delhi. For any questions regarding these terms, please contact us at {SITE_CONFIG.address} or {SITE_CONFIG.phone}.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
