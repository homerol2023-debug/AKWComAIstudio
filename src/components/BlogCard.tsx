import {ArrowRight} from 'lucide-react';
import {Link} from 'react-router-dom';
import type {InsightArticle} from '../data/insights';
import {VisualFrame} from './VisualFrame';

interface BlogCardProps {
  article: InsightArticle;
  showImage?: boolean;
}

export function BlogCard({article, showImage = true}: BlogCardProps) {
  return (
    <article className="group flex flex-col justify-between overflow-hidden rounded-xl border border-slate-200 bg-white transition-colors duration-150 hover:border-blue-300">
      <div>
        {showImage && (
          <div className="aspect-[16/10] w-full overflow-hidden border-b border-slate-100 bg-slate-100">
            <VisualFrame
              src={article.image}
              alt={article.imageAlt || article.title}
              fallbackTitle={article.category}
              fallbackSlug="it-infrastructure-solutions"
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
            />
          </div>
        )}

        <div className="p-6">
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
            <span className="font-medium text-blue-700">{article.category}</span>
            <span aria-hidden="true">·</span>
            <span>{article.publishedDate}</span>
            <span aria-hidden="true">·</span>
            <span>{article.readTime}</span>
          </div>

          <h3 className="mt-3 font-display text-lg font-semibold leading-snug tracking-tight text-[#0B162C]">
            <Link to={`/insights/${article.slug}`} className="hover:text-blue-700 transition-colors">
              {article.title}
            </Link>
          </h3>

          <p className="mt-2.5 text-sm leading-relaxed text-slate-600">{article.excerpt}</p>
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-slate-100 px-6 py-4 text-xs">
        <span className="text-slate-500">{article.author.name}</span>
        <Link
          to={`/insights/${article.slug}`}
          className="inline-flex items-center gap-1 font-semibold text-blue-700 hover:text-blue-900"
        >
          <span>Read article</span>
          <ArrowRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
