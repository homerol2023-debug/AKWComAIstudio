import {ArrowRight, CheckCircle2, ShieldCheck} from 'lucide-react';
import {Link} from 'react-router-dom';
import {Breadcrumbs} from '../components/Breadcrumbs';
import {ContactCtaSection} from '../components/ContactCtaSection';
import {SeoHead} from '../components/SeoHead';
import {TECHNOLOGY_ECOSYSTEM} from '../data/partners';

export function PartnersPage() {
  return (
    <>
      <SeoHead
        title="Technology Ecosystem & Partner Architecture | AKW Computers"
        description="Explore AKW Computers' technology ecosystem across enterprise computing, networking, cloud & productivity, cybersecurity, surveillance, and collaboration."
        path="/partners"
        keywords={[
          'IT Hardware Supplier in Delhi',
          'Enterprise Networking Solutions',
          'Cloud Solutions Provider India',
          'Cybersecurity Services India',
        ]}
        breadcrumbs={[
          {name: 'Home', path: '/'},
          {name: 'Technology Partners', path: '/partners'},
        ]}
      />

      <section className="bg-[#0B162C] py-16 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{label: 'Home', to: '/'}, {label: 'Technology Partners'}]} dark />
          <div className="max-w-3xl">
            <h1 className="font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
              Technology Built Around the Brands Businesses Trust.
            </h1>
            <p className="mt-5 text-base leading-relaxed text-slate-300 sm:text-lg">
              We take an architecture-first approach—selecting genuine commercial hardware, networking, cloud, cybersecurity, and collaboration platforms aligned to each client&apos;s technical requirements and budget.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-blue-700">
              Vendor-Neutral Integration Philosophy
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold text-[#0B162C] sm:text-3xl">
              Right-Sized Hardware &amp; Software Stacks Without Lock-In
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Rather than pushing one-size-fits-all bundles, AKW Computers evaluates compatibility with your existing environment, warranty serviceability in your city, and long-term total cost of ownership. Every procurement item is sourced through verified commercial distribution channels with transparent warranty documentation.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {TECHNOLOGY_ECOSYSTEM.map((category) => (
              <div key={category.id} className="rounded-2xl border border-slate-200 bg-[#F6F8FB] p-7">
                <span className="font-mono-tabular text-xs font-semibold text-blue-700">
                  {category.number}.
                </span>
                <h3 className="mt-2 font-display text-xl font-bold text-[#0B162C]">{category.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">{category.summary}</p>

                <ul className="mt-5 space-y-2.5 text-sm text-slate-700">
                  {category.capabilities.map((cap) => (
                    <li key={cap} className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-blue-700" aria-hidden="true" />
                      <span>{cap}</span>
                    </li>
                  ))}
                </ul>

                <p className="mt-5 border-t border-slate-200 pt-4 text-xs leading-relaxed text-slate-500">
                  {category.deploymentFocus}
                </p>
              </div>
            ))}

            <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-[#0B162C] p-7 text-white">
              <div>
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-blue-300">
                  <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                  <span>OEM Authorization &amp; Sourcing</span>
                </div>
                <h3 className="mt-3 font-display text-xl font-bold text-white">
                  Need Specific OEM Authorization or MAF Support?
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">
                  For enterprise tenders, institutional purchases, or standardized corporate rate contracts, our procurement team coordinates OEM part validation, warranty verification, and project-specific documentation directly upon request.
                </p>
              </div>

              <div className="mt-6">
                <Link
                  to="/contact"
                  className="inline-flex h-11 items-center gap-2 rounded-lg bg-[#1D63FF] px-5 text-sm font-semibold text-white hover:bg-blue-600"
                >
                  <span>Discuss Procurement Requirements</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ContactCtaSection />
    </>
  );
}
