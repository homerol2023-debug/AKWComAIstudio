import {Breadcrumbs} from '../components/Breadcrumbs';
import {SeoHead} from '../components/SeoHead';
import {SITE_CONFIG} from '../data/site';

export function PrivacyPolicyPage() {
  return (
    <>
      <SeoHead
        title="Privacy Policy | AKW Computers Private Limited"
        description="Privacy Policy for AKW Computers Private Limited (www.akwcomputers.com) describing how business enquiry information is collected, used, and protected."
        path="/privacy-policy"
        breadcrumbs={[
          {name: 'Home', path: '/'},
          {name: 'Privacy Policy', path: '/privacy-policy'},
        ]}
      />

      <section className="bg-[#0B162C] py-14 text-white">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{label: 'Home', to: '/'}, {label: 'Privacy Policy'}]} dark />
          <h1 className="font-display text-3xl font-bold text-white sm:text-4xl">Privacy Policy</h1>
          <p className="mt-3 text-sm text-slate-300">
            {SITE_CONFIG.companyName} · Last updated: November 2026
          </p>
        </div>
      </section>

      <section className="bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-4xl space-y-8 px-4 text-sm leading-relaxed text-slate-700 sm:px-6 lg:px-8 sm:text-base">
          <div>
            <h2 className="font-display text-xl font-bold text-[#0B162C]">1. Overview</h2>
            <p className="mt-2">
              {SITE_CONFIG.companyName} (&ldquo;AKW Computers&rdquo;, &ldquo;we&rdquo;, &ldquo;our&rdquo;) respects the privacy of visitors and business contacts using {SITE_CONFIG.websiteDisplay}. This Privacy Policy explains how we handle business contact details submitted through our consultation and enquiry forms.
            </p>
          </div>

          <div>
            <h2 className="font-display text-xl font-bold text-[#0B162C]">2. Information We Collect</h2>
            <p className="mt-2">
              When you submit an enquiry form on our website, we collect the details you voluntarily provide, including your full name, company name, business email address, phone number, selected service interest, city/location, and project requirement description.
            </p>
          </div>

          <div>
            <h2 className="font-display text-xl font-bold text-[#0B162C]">3. How We Use Information</h2>
            <p className="mt-2">
              We use submitted information strictly to respond to your IT consultation request, prepare technical proposals or quotations, coordinate project discussions, and provide requested support services. We do not sell, rent, or trade your contact details to third-party marketers.
            </p>
          </div>

          <div>
            <h2 className="font-display text-xl font-bold text-[#0B162C]">4. Data Security &amp; Retention</h2>
            <p className="mt-2">
              We apply reasonable technical and administrative safeguards to protect submitted enquiry records from unauthorized access or disclosure. Information is retained only as long as necessary to fulfil business communication and applicable legal obligations.
            </p>
          </div>

          <div>
            <h2 className="font-display text-xl font-bold text-[#0B162C]">5. Contact Regarding Privacy</h2>
            <p className="mt-2">
              To request access, correction, or deletion of business contact information you have submitted, please contact {SITE_CONFIG.companyName} at {SITE_CONFIG.address} or call {SITE_CONFIG.phone}.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
