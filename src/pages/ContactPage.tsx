import {ArrowUpRight, Clock, MapPin, Phone} from 'lucide-react';
import {Breadcrumbs} from '../components/Breadcrumbs';
import {EnquiryForm} from '../components/EnquiryForm';
import {SeoHead} from '../components/SeoHead';
import {SITE_CONFIG} from '../data/site';

export function ContactPage() {
  return (
    <>
      <SeoHead
        title="Contact AKW Computers | Nehru Place, New Delhi | IT Consultation"
        description="Contact AKW Computers Private Limited at 302, Saraswati House, 27, Nehru Place, New Delhi or call +91 11 4369 1785 for IT infrastructure, hardware, cloud, cybersecurity, and AMC enquiries."
        path="/contact"
        keywords={[
          'IT Solutions Company in Delhi',
          'AKW Computers Nehru Place',
          'IT Services Company in Delhi',
          'IT AMC Services Delhi',
        ]}
        breadcrumbs={[
          {name: 'Home', path: '/'},
          {name: 'Contact Us', path: '/contact'},
        ]}
      />

      <section className="bg-[#0B162C] py-16 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{label: 'Home', to: '/'}, {label: 'Contact Us'}]} dark />
          <div className="max-w-3xl">
            <h1 className="font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
              Let&apos;s Discuss Your IT Requirements
            </h1>
            <p className="mt-5 text-base leading-relaxed text-slate-300 sm:text-lg">
              Whether you are planning a new office IT rollout, upgrading infrastructure, requesting hardware quotations, or evaluating AMC coverage, our team is ready to assist.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#F6F8FB] py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            {/* Office Information */}
            <div className="space-y-6 lg:col-span-5">
              <div className="rounded-2xl border border-slate-200 bg-white p-7 sm:p-8">
                <h2 className="font-display text-xl font-bold text-[#0B162C]">
                  {SITE_CONFIG.companyName}
                </h2>
                <p className="mt-2 text-sm text-slate-600">
                  Serving businesses from Nehru Place, New Delhi across India.
                </p>

                <div className="mt-6 space-y-5 border-t border-slate-100 pt-6 text-sm text-slate-700">
                  <div className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-blue-700" aria-hidden="true" />
                    <div>
                      <p className="font-semibold text-[#0B162C]">Registered Office</p>
                      <p className="mt-1 leading-relaxed text-slate-600">{SITE_CONFIG.address}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Phone className="mt-0.5 h-5 w-5 shrink-0 text-blue-700" aria-hidden="true" />
                    <div>
                      <p className="font-semibold text-[#0B162C]">Phone</p>
                      <a
                        href={SITE_CONFIG.phoneHref}
                        className="mt-1 inline-block font-medium text-blue-700 hover:underline"
                      >
                        {SITE_CONFIG.phone}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock className="mt-0.5 h-5 w-5 shrink-0 text-blue-700" aria-hidden="true" />
                    <div>
                      <p className="font-semibold text-[#0B162C]">Business Hours</p>
                      <p className="mt-1 text-slate-600">Monday – Saturday, 9:30 AM – 6:30 PM IST</p>
                    </div>
                  </div>
                </div>

                <div className="mt-6 border-t border-slate-100 pt-6">
                  <a
                    href={SITE_CONFIG.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 hover:underline"
                  >
                    <span>Connect on LinkedIn</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-[#0B162C] p-7 text-white">
                <h3 className="font-display text-lg font-semibold">Direct Consultation Line</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  Prefer speaking directly with an IT solutions advisor for urgent hardware, network, or AMC requirements? Call our Nehru Place office during business hours.
                </p>
                <a
                  href={SITE_CONFIG.phoneHref}
                  className="mt-5 inline-flex h-11 items-center gap-2 rounded-lg bg-[#1D63FF] px-5 text-sm font-semibold text-white hover:bg-blue-600"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span>Call {SITE_CONFIG.phone}</span>
                </a>
              </div>
            </div>

            {/* Enquiry Form */}
            <div className="lg:col-span-7">
              <div className="rounded-2xl border border-slate-200 bg-white p-7 sm:p-10">
                <h2 className="font-display text-2xl font-bold text-[#0B162C]">
                  Request a Consultation
                </h2>
                <p className="mt-2 text-sm text-slate-600">
                  Complete the enquiry form below. All fields marked with * are required.
                </p>
                <div className="mt-6">
                  <EnquiryForm />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
