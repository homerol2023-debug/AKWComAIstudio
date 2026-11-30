import {ArrowLeft, ArrowRight} from 'lucide-react';
import {Link, Navigate, useParams} from 'react-router-dom';
import {Breadcrumbs} from '../components/Breadcrumbs';
import {ContactCtaSection} from '../components/ContactCtaSection';
import {SeoHead} from '../components/SeoHead';
import {VisualFrame} from '../components/VisualFrame';
import {getArticleBySlug, INSIGHT_ARTICLES} from '../data/insights';

export function InsightDetailPage() {
  const {slug} = useParams<{slug: string}>();
  const article = slug ? getArticleBySlug(slug) : undefined;

  if (!article) {
    return <Navigate to="/insights" replace />;
  }

  const moreArticles = INSIGHT_ARTICLES.filter((a) => a.slug !== article.slug).slice(0, 3);

  return (
    <>
      <SeoHead
        title={article.seo.title}
        description={article.seo.description}
        path={`/insights/${article.slug}`}
        keywords={article.seo.keywords}
        type="article"
        image={article.image}
        breadcrumbs={[
          {name: 'Home', path: '/'},
          {name: 'Insights', path: '/insights'},
          {name: article.title, path: `/insights/${article.slug}`},
        ]}
        articleSchema={{
          headline: article.title,
          description: article.seo.description,
          datePublished: article.publishedDate,
          authorName: article.author.name,
          image: article.image,
        }}
      />

      <article>
        <header className="bg-[#0B162C] py-14 text-white sm:py-20">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <Breadcrumbs
              items={[
                {label: 'Home', to: '/'},
                {label: 'Insights', to: '/insights'},
                {label: article.category},
              ]}
              dark
            />

            <div className="mt-4 flex flex-wrap items-center gap-2 text-xs text-blue-300">
              <span>{article.category}</span>
              <span aria-hidden="true">·</span>
              <span>{article.publishedDate}</span>
              <span aria-hidden="true">·</span>
              <span>{article.readTime}</span>
            </div>

            <h1 className="mt-3 font-display text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
              {article.title}
            </h1>

            <p className="mt-5 text-base leading-relaxed text-slate-300 sm:text-lg">{article.excerpt}</p>

            <div className="mt-6 border-t border-white/15 pt-5 text-xs text-slate-300">
              <span className="font-semibold text-white">{article.author.name}</span>
              <span className="mx-2 text-slate-500" aria-hidden="true">
                ·
              </span>
              <span>{article.author.role}</span>
            </div>
          </div>
        </header>

        <div className="bg-white py-12 sm:py-16">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            {article.image && (
              <div className="mb-10 overflow-hidden rounded-2xl border border-slate-200 bg-slate-100">
                <VisualFrame
                  src={article.image}
                  alt={article.imageAlt || article.title}
                  fallbackTitle={article.title}
                  className="aspect-[16/9] w-full object-cover"
                  eager
                />
              </div>
            )}

            <div className="space-y-10">
              {article.sections.map((section) => (
                <section key={section.heading}>
                  <h2 className="font-display text-2xl font-bold text-[#0B162C]">
                    {section.heading}
                  </h2>
                  <div className="mt-4 space-y-4 text-base leading-relaxed text-slate-700">
                    {section.paragraphs.map((paragraph, idx) => (
                      <p key={idx}>{paragraph}</p>
                    ))}
                  </div>
                </section>
              ))}
            </div>

            {/* Related Services Internal Linking */}
            <div className="mt-12 rounded-2xl border border-slate-200 bg-[#F6F8FB] p-7">
              <h2 className="font-display text-lg font-bold text-[#0B162C]">
                Related AKW Computers Solutions
              </h2>
              <div className="mt-4 flex flex-wrap gap-4">
                {article.relatedServices.map((rel) => (
                  <Link
                    key={rel.slug}
                    to={`/solutions/${rel.slug}`}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-[#0B162C] hover:border-blue-600 hover:text-blue-700"
                  >
                    <span>{rel.title}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                ))}
              </div>
            </div>

            <div className="mt-8">
              <Link
                to="/insights"
                className="inline-flex items-center gap-2 text-sm font-semibold text-blue-700 hover:underline"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                <span>Back to all insights</span>
              </Link>
            </div>
          </div>
        </div>
      </article>

      <section className="border-t border-slate-200 bg-[#F6F8FB] py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-2xl font-bold text-[#0B162C]">More Articles</h2>
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {moreArticles.map((item) => (
              <div key={item.slug} className="rounded-xl border border-slate-200 bg-white p-6">
                <p className="text-xs text-slate-500">
                  <span className="font-medium text-blue-700">{item.category}</span> · {item.readTime}
                </p>
                <h3 className="mt-2 font-display text-base font-semibold text-[#0B162C]">
                  <Link to={`/insights/${item.slug}`} className="hover:text-blue-700">
                    {item.title}
                  </Link>
                </h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ContactCtaSection />
    </>
  );
}
