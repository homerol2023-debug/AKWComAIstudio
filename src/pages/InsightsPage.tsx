import {useMemo, useState} from 'react';
import {BlogCard} from '../components/BlogCard';
import {Breadcrumbs} from '../components/Breadcrumbs';
import {ContactCtaSection} from '../components/ContactCtaSection';
import {SeoHead} from '../components/SeoHead';
import {INSIGHT_ARTICLES, INSIGHT_CATEGORIES} from '../data/insights';

export function InsightsPage() {
  const [activeCategory, setActiveCategory] = useState<string>('All Articles');

  const filteredArticles = useMemo(
    () =>
      activeCategory === 'All Articles'
        ? INSIGHT_ARTICLES
        : INSIGHT_ARTICLES.filter((article) => article.category === activeCategory),
    [activeCategory],
  );

  return (
    <>
      <SeoHead
        title="Insights & Technology Blog | IT Infrastructure, Cloud & Security | AKW Computers"
        description="Read practical technical guides on IT infrastructure best practices, cybersecurity awareness, cloud migration strategies, hardware procurement, network management, email security, and AMC."
        path="/insights"
        keywords={[
          'IT Infrastructure Solutions in India',
          'Cybersecurity Services India',
          'Cloud Solutions Provider India',
          'IT AMC Services Delhi',
        ]}
        breadcrumbs={[
          {name: 'Home', path: '/'},
          {name: 'Insights & Blog', path: '/insights'},
        ]}
      />

      <section className="bg-[#0B162C] py-16 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{label: 'Home', to: '/'}, {label: 'Insights'}]} dark />
          <div className="max-w-3xl">
            <h1 className="font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
              Insights &amp; Technology Updates
            </h1>
            <p className="mt-5 text-base leading-relaxed text-slate-300 sm:text-lg">
              Practical perspectives from the AKW Computers engineering and leadership team on infrastructure reliability, security hygiene, cloud adoption, and IT operations.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#F6F8FB] py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Category Filter Controls */}
          <div className="flex flex-wrap items-center gap-2 rounded-xl border border-slate-200 bg-white p-2">
            {INSIGHT_CATEGORIES.map((category) => {
              const active = category === activeCategory;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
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
            {filteredArticles.map((article) => (
              <BlogCard key={article.slug} article={article} />
            ))}
          </div>
        </div>
      </section>

      <ContactCtaSection />
    </>
  );
}
