import {ArrowRight} from 'lucide-react';
import {Link} from 'react-router-dom';
import type {ServiceItem} from '../data/services';
import {ServiceIcon} from './ServiceIcon';
import {VisualFrame} from './VisualFrame';

interface ServiceCardProps {
  service: ServiceItem;
  featured?: boolean;
}

export function ServiceCard({service, featured = false}: ServiceCardProps) {
  return (
    <article
      className={`group flex flex-col justify-between overflow-hidden rounded-xl border border-slate-200 bg-white transition-colors duration-150 hover:border-blue-300 ${
        featured ? 'md:col-span-2 lg:grid lg:grid-cols-12' : ''
      }`}
    >
      {featured && service.image && (
        <div className="lg:col-span-5">
          <VisualFrame
            src={service.image}
            alt={service.imageAlt || service.title}
            fallbackTitle={service.title}
            fallbackSlug={service.slug}
            className="h-52 w-full object-cover lg:h-full"
          />
        </div>
      )}

      <div className={`flex flex-1 flex-col justify-between p-6 ${featured && service.image ? 'lg:col-span-7 lg:p-7' : ''}`}>
        <div>
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
              <span className="font-mono-tabular text-blue-700">{service.number}.</span>
              <span aria-hidden="true">·</span>
              <span>{service.category}</span>
            </div>
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#F6F8FB] text-[#0B162C] transition-colors group-hover:bg-blue-50 group-hover:text-blue-700">
              <ServiceIcon slug={service.slug} className="h-4.5 w-4.5" />
            </div>
          </div>

          <h3 className="mt-4 font-display text-lg font-semibold tracking-tight text-[#0B162C]">
            <Link
              to={`/solutions/${service.slug}`}
              className="hover:text-blue-700 transition-colors focus-visible:outline-2 focus-visible:outline-blue-600"
            >
              {service.title}
            </Link>
          </h3>

          <p className="mt-2.5 text-sm leading-relaxed text-slate-600">{service.summary}</p>
        </div>

        <div className="mt-5 pt-4 border-t border-slate-100">
          <Link
            to={`/solutions/${service.slug}`}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700 transition-colors hover:text-blue-900"
          >
            <span>Learn more</span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}
