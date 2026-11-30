import {ArrowLeft, CheckCircle2, ChevronDown} from 'lucide-react';
import {useState} from 'react';
import {Link, Navigate, useParams} from 'react-router-dom';
import {Breadcrumbs} from '../components/Breadcrumbs';
import {ContactCtaSection} from '../components/ContactCtaSection';
import {EnquiryForm} from '../components/EnquiryForm';
import {SeoHead} from '../components/SeoHead';
import {ServiceIcon} from '../components/ServiceIcon';
import {VisualFrame} from '../components/VisualFrame';
import {getServiceBySlug, SERVICES} from '../data/services';

export function ServiceDetailPage() {
  const {slug} = useParams<{slug: string}>();
  const service = slug ? getServiceBySlug(slug) : undefined;
  const [openFaq, setOpenFaq] = useState<number>(0);

  if (!service) {
    return <Navigate to="/solutions" replace />;
  }

  const otherServices = SERVICES.filter((s) => s.slug !== service.slug).slice(0, 4);

  return (
    <>
      <SeoHead
        title={service.seo.title}
        description={service.seo.description}
        path={`/solutions/${service.slug}`}
        keywords={service.seo.keywords}
        image={service.image}
        breadcrumbs={[
          {name: 'Home', path: '/'},
          {name: 'Solutions & Services', path: '/solutions'},
          {name: service.title, path: `/solutions/${service.slug}`},
        ]}
        serviceSchema={{
          name: service.title,
          description: service.summary,
          serviceType: service.category,
        }}
        faqSchema={service.faqs}
      />

      {/* Hero Header */}
      <section className="bg-[#0B162C] py-16 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              {label: 'Home', to: '/'},
              {label: 'Solutions', to: '/solutions'},
              {label: service.shortTitle},
            ]}
            dark
          />
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-2.5 text-xs font-semibold text-blue-300">
                <span className="font-mono-tabular">{service.number}.</span>
                <span aria-hidden="true">·</span>
                <span>{service.category}</span>
              </div>
              <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
                {service.title}
              </h1>
              <p className="mt-5 text-base leading-relaxed text-slate-300 sm:text-lg">
                {service.summary}
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href="#service-enquiry"
                  className="inline-flex h-11 items-center justify-center rounded-lg bg-[#1D63FF] px-6 text-sm font-semibold text-white hover:bg-blue-600"
                >
                  Request a Proposal
                </a>
                <Link
                  to="/solutions"
                  className="inline-flex h-11 items-center gap-2 rounded-lg border border-white/20 bg-white/5 px-5 text-sm font-semibold text-white hover:bg-white/10"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  <span>All Solutions</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-2xl border border-white/15 bg-[#10203F]">
                <VisualFrame
                  src={service.image}
                  alt={service.imageAlt || service.title}
                  fallbackTitle={service.title}
                  fallbackSlug={service.slug}
                  className="aspect-[4/3] w-full object-cover"
                  eager
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Overview & Business Challenges */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h2 className="font-display text-2xl font-bold text-[#0B162C] sm:text-3xl">
                Service Overview
              </h2>
              <div className="mt-5 space-y-4 text-base leading-relaxed text-slate-600">
                {service.overview.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-slate-200 bg-[#F6F8FB] p-7">
                <h2 className="font-display text-lg font-bold text-[#0B162C]">
                  Common Business Challenges
                </h2>
                <ul className="mt-5 space-y-3.5 text-sm leading-relaxed text-slate-700">
                  {service.challenges.map((challenge, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <span className="font-mono-tabular text-xs font-semibold text-blue-700 mt-0.5">
                        0{idx + 1}.
                      </span>
                      <span>{challenge}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Solution & Key Benefits */}
      <section className="border-y border-slate-200 bg-[#F6F8FB] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-2.5 text-blue-700">
                <ServiceIcon slug={service.slug} className="h-5 w-5" />
                <span className="text-xs font-semibold uppercase tracking-wider">Our Solution</span>
              </div>
              <h2 className="mt-2 font-display text-2xl font-bold text-[#0B162C] sm:text-3xl">
                What AKW Computers Delivers
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                {service.solution.summary}
              </p>
              <ul className="mt-6 space-y-3">
                {service.solution.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-slate-700">
                    <CheckCircle2 className="mt-0.5 h-4.5 w-4.5 shrink-0 text-blue-700" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-slate-200 bg-white p-7">
                <h2 className="font-display text-lg font-bold text-[#0B162C]">Key Business Benefits</h2>
                <ul className="mt-5 space-y-4">
                  {service.benefits.map((benefit) => (
                    <li key={benefit} className="flex items-start gap-3 border-b border-slate-100 pb-3.5 last:border-b-0 last:pb-0 text-sm leading-relaxed text-slate-700">
                      <CheckCircle2 className="mt-0.5 h-4.5 w-4.5 shrink-0 text-blue-700" aria-hidden="true" />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Implementation Approach */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-blue-700">
              Implementation Approach
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold text-[#0B162C] sm:text-3xl">
              Structured Execution From Audit to Handover
            </h2>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {service.implementationApproach.map((stage) => (
              <div key={stage.phase} className="rounded-xl border border-slate-200 bg-[#F6F8FB] p-6">
                <h3 className="font-display text-base font-semibold text-[#0B162C]">{stage.phase}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">{stage.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Visible FAQs (matching FAQPage Schema) */}
      <section className="border-t border-slate-200 bg-[#F6F8FB] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-blue-700">
                Frequently Asked Questions
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold text-[#0B162C] sm:text-3xl">
                Questions About {service.shortTitle}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                Have specific site requirements or procurement questions? Speak directly with our technical consulting team.
              </p>

              <div className="mt-8 border-t border-slate-200 pt-6">
                <h3 className="font-display text-sm font-semibold text-[#0B162C]">Related Services</h3>
                <ul className="mt-3 space-y-2 text-sm">
                  {otherServices.map((rel) => (
                    <li key={rel.slug}>
                      <Link to={`/solutions/${rel.slug}`} className="text-blue-700 hover:underline">
                        {rel.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="space-y-3 lg:col-span-7">
              {service.faqs.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={faq.question} className="rounded-xl border border-slate-200 bg-white">
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left"
                    >
                      <span className="font-display text-sm font-semibold text-[#0B162C] sm:text-base">
                        {faq.question}
                      </span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-slate-500 transition-transform duration-150 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    {isOpen && (
                      <div className="border-t border-slate-100 px-6 py-4 text-sm leading-relaxed text-slate-600">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Pre-filled Service Enquiry Section */}
      <section id="service-enquiry" className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-slate-200 bg-[#F6F8FB] p-6 sm:p-10">
            <h2 className="font-display text-2xl font-bold text-[#0B162C] sm:text-3xl">
              Enquire About {service.title}
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Share your requirements below and our engineering team will prepare a tailored assessment and proposal.
            </p>
            <div className="mt-6">
              <EnquiryForm defaultService={service.title} compact />
            </div>
          </div>
        </div>
      </section>

      <ContactCtaSection />
    </>
  );
}
