import {ArrowRight, CheckCircle2} from 'lucide-react';
import {Link} from 'react-router-dom';
import {Breadcrumbs} from '../components/Breadcrumbs';
import {ContactCtaSection} from '../components/ContactCtaSection';
import {SeoHead} from '../components/SeoHead';
import {INDUSTRIES} from '../data/industries';

export function IndustriesPage() {
  return (
    <>
      <SeoHead
        title="Industries We Serve | Enterprise IT Across Sectors | AKW Computers"
        description="Discover how AKW Computers adapts IT infrastructure, networking, cybersecurity, cloud, and managed IT services for startups, SMEs, enterprises, BFSI, healthcare, education, manufacturing, retail, and government."
        path="/industries"
        keywords={[
          'Corporate IT Solutions India',
          'IT Solutions Company in Delhi',
          'Enterprise IT Support',
          'Managed IT Services India',
        ]}
        breadcrumbs={[
          {name: 'Home', path: '/'},
          {name: 'Industries We Serve', path: '/industries'},
        ]}
      />

      <section className="bg-[#0B162C] py-16 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{label: 'Home', to: '/'}, {label: 'Industries We Serve'}]} dark />
          <div className="max-w-3xl">
            <h1 className="font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
              Technology Adapted to How Your Industry Operates
            </h1>
            <p className="mt-5 text-base leading-relaxed text-slate-300 sm:text-lg">
              Every sector balances distinct uptime demands, security obligations, and physical site constraints. We tailor architecture and support models accordingly.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#F6F8FB] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="space-y-6">
            {INDUSTRIES.map((industry, idx) => (
              <article
                id={industry.id}
                key={industry.id}
                className="scroll-mt-24 rounded-2xl border border-slate-200 bg-white p-7 sm:p-9"
              >
                <div className="grid gap-8 lg:grid-cols-12">
                  <div className="lg:col-span-7">
                    <span className="font-mono-tabular text-xs font-semibold text-blue-700">
                      0{idx + 1}.
                    </span>
                    <h2 className="mt-2 font-display text-2xl font-bold text-[#0B162C]">
                      {industry.name}
                    </h2>
                    <p className="mt-2 text-sm font-medium text-slate-500">{industry.shortSummary}</p>
                    <p className="mt-4 text-base leading-relaxed text-slate-600">{industry.adaptation}</p>
                  </div>

                  <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-[#F6F8FB] p-6 lg:col-span-5">
                    <div>
                      <h3 className="font-display text-sm font-semibold text-[#0B162C]">
                        Core Focus Areas
                      </h3>
                      <ul className="mt-3 space-y-2.5 text-sm text-slate-700">
                        {industry.keyFocus.map((focus) => (
                          <li key={focus} className="flex items-start gap-2.5">
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-blue-700" aria-hidden="true" />
                            <span>{focus}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-6 border-t border-slate-200 pt-4">
                      <p className="text-xs font-semibold text-slate-500">Relevant Services</p>
                      <div className="mt-2 flex flex-wrap gap-x-4 gap-y-2">
                        {industry.recommendedServices.map((service) => (
                          <Link
                            key={service.slug}
                            to={`/solutions/${service.slug}`}
                            className="inline-flex items-center gap-1 text-xs font-semibold text-blue-700 hover:underline"
                          >
                            <span>{service.label}</span>
                            <ArrowRight className="h-3 w-3" aria-hidden="true" />
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <ContactCtaSection />
    </>
  );
}
