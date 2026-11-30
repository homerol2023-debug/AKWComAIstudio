import {useMemo, useState} from 'react';
import {Breadcrumbs} from '../components/Breadcrumbs';
import {ContactCtaSection} from '../components/ContactCtaSection';
import {SeoHead} from '../components/SeoHead';
import {ServiceCard} from '../components/ServiceCard';
import {SERVICES} from '../data/services';

export function SolutionsPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All Solutions');

  const categories = useMemo(
    () => ['All Solutions', ...Array.from(new Set(SERVICES.map((s) => s.category)))],
    [],
  );

  const filteredServices = useMemo(
    () =>
      selectedCategory === 'All Solutions'
        ? SERVICES
        : SERVICES.filter((service) => service.category === selectedCategory),
    [selectedCategory],
  );

  return (
    <>
      <SeoHead
        title="Solutions & Services | IT Infrastructure, Cloud & Security | AKW Computers"
        description="Explore all 12 enterprise IT services from AKW Computers: IT infrastructure, hardware supply, networking, cloud, cybersecurity, email, AMC, managed IT, ERP, CCTV, and conferencing."
        path="/solutions"
        keywords={[
          'IT Infrastructure Solutions in India',
          'Managed IT Services India',
          'Corporate IT Solutions India',
          'Cybersecurity Services India',
        ]}
        breadcrumbs={[
          {name: 'Home', path: '/'},
          {name: 'Solutions & Services', path: '/solutions'},
        ]}
      />

      <section className="bg-[#0B162C] py-16 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{label: 'Home', to: '/'}, {label: 'Solutions & Services'}]} dark />
          <div className="max-w-3xl">
            <h1 className="font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
              End-to-End Enterprise IT Solutions &amp; Services
            </h1>
            <p className="mt-5 text-base leading-relaxed text-slate-300 sm:text-lg">
              From core server rooms, structured networking, and hardware supply to cloud migrations, cybersecurity, and ongoing managed support—delivered by one accountable partner.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#F6F8FB] py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Interactive Filter Controls */}
          <div className="flex flex-wrap items-center gap-2 rounded-xl border border-slate-200 bg-white p-2">
            {categories.map((category) => {
              const active = category === selectedCategory;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-[#0B162C] text-white'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-[#0B162C]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredServices.map((service) => (
              <ServiceCard key={service.slug} service={service} />
            ))}
          </div>
        </div>
      </section>

      <ContactCtaSection />
    </>
  );
}
