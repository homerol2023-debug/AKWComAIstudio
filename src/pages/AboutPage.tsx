import {ArrowRight, CheckCircle2} from 'lucide-react';
import {Link} from 'react-router-dom';
import {Breadcrumbs} from '../components/Breadcrumbs';
import {ContactCtaSection} from '../components/ContactCtaSection';
import {SeoHead} from '../components/SeoHead';
import {VisualFrame} from '../components/VisualFrame';
import {BrandLogo} from '../components/BrandLogo';
import {SITE_CONFIG} from '../data/site';

export function AboutPage() {
  const breadcrumbs = [
    {label: 'Home', to: '/'},
    {label: 'About Us'},
  ];

  return (
    <>
      <SeoHead
        title="About AKW Computers | IT Solutions Company in Delhi"
        description="Learn about AKW Computers Private Limited, led by Abdul Kuddus Warsi in Nehru Place, New Delhi—our vision, mission, values, and end-to-end IT approach."
        path="/about"
        keywords={['IT Solutions Company in Delhi', 'AKW Computers Private Limited', 'Abdul Kuddus Warsi']}
        breadcrumbs={[
          {name: 'Home', path: '/'},
          {name: 'About Us', path: '/about'},
        ]}
      />

      {/* Page Header */}
      <section className="bg-[#0B162C] py-16 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={breadcrumbs} dark />
          <div className="max-w-3xl">
            <h1 className="font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
              Building Dependable IT Foundations for Businesses Across India.
            </h1>
            <p className="mt-5 text-base leading-relaxed text-slate-300 sm:text-lg">
              {SITE_CONFIG.companyName} is an IT services, consulting, and technology infrastructure partner headquartered in Nehru Place, New Delhi.
            </p>
          </div>
        </div>
      </section>

      {/* Who We Are & Our Story */}
      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-stretch gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-wider text-blue-700">Who We Are</p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0B162C]">
                End-to-End Technology Delivery Built Around Practical Business Outcomes
              </h2>
              <div className="mt-6 space-y-4 text-base leading-relaxed text-slate-600">
                <p>
                  AKW Computers Private Limited is a technology solutions and IT services company helping businesses build, manage, secure and scale their technology infrastructure.
                </p>
                <p>
                  We work with startups, SMEs, corporates, enterprises, educational institutions, healthcare organisations and government bodies to deliver reliable, scalable and cost-effective technology solutions.
                </p>
                <p>
                  Our expertise spans IT infrastructure, enterprise hardware, networking, cybersecurity, cloud services, email solutions, ERP and business applications, CCTV surveillance, managed IT services and annual maintenance support.
                </p>
                <p>
                  From planning and procurement to deployment, configuration and ongoing technical assistance, we provide end-to-end technology solutions designed around business requirements. Our commitment is simple: deliver dependable technology, responsive support and long-term business value.
                </p>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="h-full overflow-hidden rounded-2xl border border-slate-200 bg-slate-100">
                <VisualFrame
                  src={SITE_CONFIG.images.infrastructure}
                  alt="Structured enterprise IT server and network deployment"
                  fallbackTitle="AKW Engineering Standards"
                  className="h-72 w-full object-cover lg:h-full"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="border-y border-slate-200 bg-[#F6F8FB] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-white p-8 sm:p-10">
              <p className="text-xs font-semibold uppercase tracking-wider text-blue-700">Our Vision</p>
              <h2 className="mt-3 font-display text-2xl font-bold leading-snug text-[#0B162C]">
                {SITE_CONFIG.vision}
              </h2>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-8 sm:p-10">
              <p className="text-xs font-semibold uppercase tracking-wider text-blue-700">Our Mission</p>
              <h2 className="mt-3 font-display text-2xl font-bold leading-snug text-[#0B162C]">
                {SITE_CONFIG.mission}
              </h2>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-blue-700">Our Values</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0B162C]">
              Principles That Guide Every Client Engagement
            </h2>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {SITE_CONFIG.coreValues.map((value, idx) => (
              <div key={value.title} className="rounded-xl border border-slate-200 bg-[#F6F8FB] p-6">
                <span className="font-mono-tabular text-xs font-semibold text-blue-700">0{idx + 1}.</span>
                <h3 className="mt-2 font-display text-lg font-semibold text-[#0B162C]">{value.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section className="border-y border-slate-200 bg-[#F6F8FB] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <div className="rounded-2xl bg-[#0B162C] p-8 text-white">
                <div className="inline-flex items-center rounded-xl bg-white px-4 py-2 shadow-sm">
                  <BrandLogo size="lg" />
                </div>
                <h3 className="mt-6 font-display text-xl font-bold">{SITE_CONFIG.founder.name}</h3>
                <p className="mt-1 text-sm text-blue-300">{SITE_CONFIG.founder.role}</p>
                <p className="mt-4 text-xs leading-relaxed text-slate-300">{SITE_CONFIG.address}</p>
              </div>
            </div>
            <div className="lg:col-span-8">
              <p className="text-xs font-semibold uppercase tracking-wider text-blue-700">Leadership</p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0B162C]">
                Leadership Driven by Technology and Customer Commitment
              </h2>
              <div className="mt-5 space-y-4 text-base leading-relaxed text-slate-600">
                {SITE_CONFIG.founder.bio.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Approach & Why Businesses Choose Us */}
      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-14 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-blue-700">Our Approach</p>
              <h2 className="mt-2 font-display text-2xl font-bold text-[#0B162C] sm:text-3xl">
                Six Structured Stages of Delivery
              </h2>
              <div className="mt-8 space-y-5">
                {SITE_CONFIG.approachSteps.map((step) => (
                  <div key={step.step} className="flex gap-4 border-b border-slate-100 pb-4">
                    <span className="font-mono-tabular text-sm font-semibold text-blue-700">{step.step}.</span>
                    <div>
                      <h3 className="font-display text-base font-semibold text-[#0B162C]">{step.title}</h3>
                      <p className="mt-1 text-sm text-slate-600">{step.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-blue-700">
                Why Businesses Choose Us
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold text-[#0B162C] sm:text-3xl">
                Accountability Beyond Initial Setup
              </h2>
              <div className="mt-8 space-y-4">
                {SITE_CONFIG.whyChooseUs.map((item) => (
                  <div key={item.number} className="flex items-start gap-3 rounded-xl border border-slate-200 bg-[#F6F8FB] p-4">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-blue-700" aria-hidden="true" />
                    <div>
                      <h3 className="font-display text-sm font-semibold text-[#0B162C]">{item.title}</h3>
                      <p className="mt-1 text-sm text-slate-600">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-6">
                <Link
                  to="/solutions"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 hover:text-blue-900"
                >
                  <span>Explore our 12 service practices</span>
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
