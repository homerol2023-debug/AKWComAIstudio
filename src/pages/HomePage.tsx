import {ArrowRight, Building2, Check, ChevronRight, Phone, ShieldCheck} from 'lucide-react';
import {useState} from 'react';
import {Link} from 'react-router-dom';
import {BlogCard} from '../components/BlogCard';
import {ContactCtaSection} from '../components/ContactCtaSection';
import {SeoHead} from '../components/SeoHead';
import {ServiceCard} from '../components/ServiceCard';
import {VisualFrame} from '../components/VisualFrame';
import {BrandLogo} from '../components/BrandLogo';
import {INDUSTRIES} from '../data/industries';
import {INSIGHT_ARTICLES} from '../data/insights';
import {TECHNOLOGY_ECOSYSTEM} from '../data/partners';
import {SERVICES} from '../data/services';
import {SITE_CONFIG} from '../data/site';

export function HomePage() {
  const [activeStepIndex, setActiveStepIndex] = useState(0);
  const activeStep = SITE_CONFIG.approachSteps[activeStepIndex];

  const featuredServices = SERVICES.slice(0, 6);
  const additionalServices = SERVICES.slice(6);
  const featuredInsights = INSIGHT_ARTICLES.slice(0, 3);

  return (
    <>
      <SeoHead
        title="AKW Computers | Enterprise IT Solutions & Infrastructure Partner India"
        description="AKW Computers Private Limited delivers end-to-end IT infrastructure, enterprise hardware, networking, cloud migration, cybersecurity, and managed IT services across India."
        path="/"
        keywords={[
          'IT Solutions Company in Delhi',
          'IT Infrastructure Solutions in India',
          'IT Services Company in Delhi',
          'Managed IT Services India',
          'Corporate IT Solutions India',
        ]}
      />

      {/* Section 1: Hero Banner */}
      <section className="relative overflow-hidden bg-[#0B162C] text-white">
        <div className="absolute inset-0">
          <VisualFrame
            src={SITE_CONFIG.images.hero}
            alt="Enterprise data center infrastructure corridor with secure server racks and fiber connectivity"
            fallbackTitle="Enterprise IT Infrastructure"
            eager
            className="h-full w-full object-cover opacity-45"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#081122] via-[#0B162C]/90 to-[#0B162C]/55" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#081122] via-transparent to-transparent" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-24 lg:px-8 lg:py-32">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold tracking-wide text-blue-300">
              {SITE_CONFIG.positioning.primaryHeadline}
            </p>
            <h1 className="mt-4 font-display text-4xl font-bold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-6xl">
              {SITE_CONFIG.positioning.heroHeadline}
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
              {SITE_CONFIG.positioning.heroSubheading}
            </p>

            <div className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:items-center">
              <Link
                to="/solutions"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-[#1D63FF] px-6 text-sm font-semibold text-white transition-colors duration-150 hover:bg-blue-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400 whitespace-nowrap"
              >
                <span>Explore Our Solutions</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex h-12 items-center justify-center rounded-lg border border-white/25 bg-white/5 px-6 text-sm font-semibold text-white backdrop-blur-sm transition-colors duration-150 hover:bg-white/15 whitespace-nowrap"
              >
                Talk to Our Experts
              </Link>
            </div>
          </div>

          <div className="mt-14 grid gap-4 border-t border-white/15 pt-8 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <p className="text-xs font-semibold text-blue-300">Headquarters</p>
              <p className="mt-1 text-sm font-medium text-white">Nehru Place, New Delhi</p>
            </div>
            <div>
              <p className="text-xs font-semibold text-blue-300">Core Capabilities</p>
              <p className="mt-1 text-sm font-medium text-white">Infrastructure, Cloud &amp; Security</p>
            </div>
            <div>
              <p className="text-xs font-semibold text-blue-300">Engagement Scope</p>
              <p className="mt-1 text-sm font-medium text-white">Procurement to Managed IT</p>
            </div>
            <div>
              <p className="text-xs font-semibold text-blue-300">Direct Consultation</p>
              <a href={SITE_CONFIG.phoneHref} className="mt-1 inline-block text-sm font-medium text-white hover:text-blue-300">
                {SITE_CONFIG.phone}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Company Introduction */}
      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="flex flex-col justify-center lg:col-span-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-blue-700">
                {SITE_CONFIG.positioning.supportingStatement}
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#0B162C] sm:text-4xl">
                Technology That Works. Solutions That Deliver.
              </h2>
              <div className="mt-6 space-y-4 text-base leading-relaxed text-slate-600">
                <p>
                  At AKW Computers, we believe technology should empower businesses, not complicate them.
                </p>
                <p>
                  We help organisations select, implement and manage the right technology solutions to improve operational efficiency, enhance security and support business growth.
                </p>
                <p>
                  Our team focuses on understanding customer requirements and delivering solutions that align with their business objectives—from planning and procurement to deployment, configuration, and ongoing technical assistance.
                </p>
              </div>
              <div className="mt-8">
                <Link
                  to="/about"
                  className="inline-flex h-11 items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 text-sm font-semibold text-[#0B162C] transition-colors hover:border-blue-600 hover:text-blue-700"
                >
                  <span>Discover AKW Computers</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="h-full overflow-hidden rounded-2xl border border-slate-200 bg-slate-100">
                <VisualFrame
                  src={SITE_CONFIG.images.workspace}
                  alt="AKW Computers enterprise workplace engineering and IT infrastructure consulting"
                  fallbackTitle="Enterprise IT Engineering"
                  className="h-72 w-full object-cover sm:h-96 lg:h-full"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Our Solutions & Services */}
      <section className="border-y border-slate-200/80 bg-[#F6F8FB] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-wider text-blue-700">
                End-to-End Capabilities
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0B162C] sm:text-4xl">
                Our Solutions &amp; Services
              </h2>
              <p className="mt-3 text-base text-slate-600">
                Integrated infrastructure, hardware, cloud, cybersecurity, and managed support tailored for Indian businesses.
              </p>
            </div>
            <Link
              to="/solutions"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 hover:text-blue-900 whitespace-nowrap"
            >
              <span>Explore all 12 services</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featuredServices.map((service, idx) => (
              <ServiceCard key={service.slug} service={service} featured={idx === 0 || idx === 4} />
            ))}
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {additionalServices.map((service) => (
              <ServiceCard key={service.slug} service={service} />
            ))}
          </div>
        </div>
      </section>

      {/* Section 4: Why Choose AKW Computers? */}
      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-blue-700">
              Why Choose AKW Computers
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0B162C] sm:text-4xl">
              More Than an IT Vendor. A Technology Partner You Can Trust.
            </h2>
          </div>

          <div className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {SITE_CONFIG.whyChooseUs.map((item) => (
              <div key={item.number} className="border-t border-slate-200 pt-6">
                <span className="font-mono-tabular text-xs font-semibold text-blue-700">{item.number}.</span>
                <h3 className="mt-2 font-display text-lg font-semibold text-[#0B162C]">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 5: Our Approach */}
      <section className="bg-[#0B162C] py-16 text-white sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-blue-300">Our Approach</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              From Understanding Your Needs to Delivering the Right Technology.
            </h2>
          </div>

          <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-6">
            {SITE_CONFIG.approachSteps.map((step, index) => {
              const isSelected = index === activeStepIndex;
              return (
                <button
                  key={step.step}
                  type="button"
                  onClick={() => setActiveStepIndex(index)}
                  className={`flex flex-col items-start rounded-xl border p-4 text-left transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-blue-400 ${
                    isSelected
                      ? 'border-blue-500 bg-[#14274E] text-white'
                      : 'border-white/10 bg-[#0F1E3A] text-slate-300 hover:border-white/25 hover:text-white'
                  }`}
                >
                  <span className="font-mono-tabular text-xs font-semibold text-blue-300">{step.step}.</span>
                  <span className="mt-2 font-display text-base font-semibold">{step.title}</span>
                </button>
              );
            })}
          </div>

          <div className="mt-6 rounded-xl border border-white/15 bg-[#10203F] p-6 sm:p-8">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
              <div className="max-w-2xl">
                <p className="font-mono-tabular text-xs font-semibold text-blue-300">
                  Stage {activeStep.step} — {activeStep.title}
                </p>
                <p className="mt-2 text-base leading-relaxed text-slate-100">{activeStep.description}</p>
              </div>
              <Link
                to="/contact"
                className="inline-flex h-10 shrink-0 items-center gap-1.5 rounded-lg border border-blue-400/40 bg-blue-600/20 px-4 text-xs font-semibold text-blue-100 hover:bg-blue-600/35 whitespace-nowrap"
              >
                <span>Start Stage 01 Assessment</span>
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Section 6: Industries We Serve */}
      <section className="bg-[#F6F8FB] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-wider text-blue-700">Industries</p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0B162C] sm:text-4xl">
                Industries We Serve
              </h2>
              <p className="mt-3 text-base text-slate-600">
                Tailored infrastructure, compliance-ready security, and dependable IT support adapted to the realities of each sector.
              </p>
            </div>
            <Link
              to="/industries"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 hover:text-blue-900 whitespace-nowrap"
            >
              <span>View sector adaptations</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {INDUSTRIES.map((industry) => (
              <Link
                key={industry.id}
                to={`/industries#${industry.id}`}
                className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 transition-colors duration-150 hover:border-blue-300"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="font-display text-base font-semibold text-[#0B162C] group-hover:text-blue-700 transition-colors">
                      {industry.name}
                    </h3>
                    <Building2 className="h-4 w-4 shrink-0 text-slate-400 group-hover:text-blue-700 transition-colors" aria-hidden="true" />
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">{industry.shortSummary}</p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-blue-700">
                  <span>See how we adapt</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Section 7: Technology Ecosystem */}
      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-wider text-blue-700">
                Technology Ecosystem
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0B162C] sm:text-4xl">
                Technology Built Around the Brands Businesses Trust.
              </h2>
              <p className="mt-3 text-base text-slate-600">
                We recommend and integrate proven enterprise computing, networking, cloud, cybersecurity, and collaboration platforms matched to your workload and budget.
              </p>
            </div>
            <Link
              to="/partners"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 hover:text-blue-900 whitespace-nowrap"
            >
              <span>Explore technology ecosystem</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-5">
            {TECHNOLOGY_ECOSYSTEM.map((item) => (
              <div key={item.id} className="flex flex-col justify-between rounded-xl border border-slate-200 bg-[#F6F8FB] p-6">
                <div>
                  <span className="font-mono-tabular text-xs font-semibold text-blue-700">{item.number}.</span>
                  <h3 className="mt-2 font-display text-base font-semibold text-[#0B162C]">{item.title}</h3>
                  <ul className="mt-4 space-y-2 text-xs leading-relaxed text-slate-600">
                    {item.capabilities.map((cap) => (
                      <li key={cap} className="flex items-start gap-2">
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-blue-700" aria-hidden="true" />
                        <span>{cap}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 8: About Our Leadership */}
      <section className="border-y border-slate-200 bg-[#F6F8FB] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-slate-200 bg-[#0B162C] p-8 text-white sm:p-10">
                <div className="inline-flex items-center rounded-xl bg-white px-4 py-2 shadow-sm">
                  <BrandLogo size="lg" />
                </div>
                <p className="mt-6 text-xs font-semibold uppercase tracking-wider text-blue-300">
                  Leadership
                </p>
                <h3 className="mt-2 font-display text-2xl font-bold text-white">
                  {SITE_CONFIG.founder.name}
                </h3>
                <p className="mt-1 text-sm text-slate-300">{SITE_CONFIG.founder.role}</p>
                <div className="mt-6 border-t border-white/15 pt-6 text-sm text-slate-300">
                  <p>Headquarters: {SITE_CONFIG.city}</p>
                  <p className="mt-1">Direct Line: {SITE_CONFIG.phone}</p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-wider text-blue-700">
                About Our Leadership
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0B162C] sm:text-4xl">
                Leadership Driven by Technology and Customer Commitment.
              </h2>
              <div className="mt-6 space-y-4 text-base leading-relaxed text-slate-600">
                {SITE_CONFIG.founder.bio.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  to="/contact"
                  className="inline-flex h-11 items-center gap-2 rounded-lg bg-[#1D63FF] px-6 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
                >
                  <span>Connect With Our Team</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/about"
                  className="inline-flex h-11 items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 text-sm font-semibold text-[#0B162C] hover:border-blue-600 hover:text-blue-700"
                >
                  <span>Read Our Story &amp; Values</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 9: Our Commitment */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-slate-200 bg-[#F6F8FB] p-8 sm:p-12">
            <div className="grid items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-blue-700">
                  <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                  <span>Our Commitment</span>
                </div>
                <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#0B162C] sm:text-3xl">
                  Empowering Startups. Supporting Corporates. Enabling Enterprises.
                </h2>
                <p className="mt-4 text-base leading-relaxed text-slate-600">
                  We are committed to helping businesses make smarter technology decisions through reliable solutions, professional execution and responsive support. Whether you are setting up a new office, upgrading your IT infrastructure, strengthening cybersecurity or looking for ongoing IT management, AKW Computers is ready to support your journey.
                </p>
              </div>
              <div className="flex flex-col gap-3 lg:col-span-4 lg:items-end">
                <a
                  href={SITE_CONFIG.phoneHref}
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-5 text-sm font-semibold text-[#0B162C] hover:border-blue-600 hover:text-blue-700 whitespace-nowrap"
                >
                  <Phone className="h-4 w-4 text-blue-700" aria-hidden="true" />
                  <span>{SITE_CONFIG.phone}</span>
                </a>
                <Link
                  to="/contact"
                  className="inline-flex h-11 items-center justify-center rounded-lg bg-[#0B162C] px-6 text-sm font-semibold text-white hover:bg-[#14274E] whitespace-nowrap"
                >
                  Schedule an IT Consultation
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 10: Insights & Technology Updates */}
      <section className="border-t border-slate-200 bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-wider text-blue-700">
                Insights &amp; Technology Updates
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0B162C] sm:text-4xl">
                Practical Perspectives on Infrastructure, Cloud &amp; Security
              </h2>
            </div>
            <Link
              to="/insights"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 hover:text-blue-900 whitespace-nowrap"
            >
              <span>View all insights</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featuredInsights.map((article) => (
              <BlogCard key={article.slug} article={article} />
            ))}
          </div>
        </div>
      </section>

      {/* Section 11: Contact CTA */}
      <ContactCtaSection />
    </>
  );
}
