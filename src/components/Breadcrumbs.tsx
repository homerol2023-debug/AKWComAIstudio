import {Link} from 'react-router-dom';

export interface BreadcrumbItem {
  label: string;
  to?: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  dark?: boolean;
}

export function Breadcrumbs({items, dark = false}: BreadcrumbsProps) {
  return (
    <nav aria-label="Breadcrumb" className="mb-4">
      <ol
        className={`flex flex-wrap items-center gap-2 text-xs font-medium ${
          dark ? 'text-slate-300' : 'text-slate-600'
        }`}
      >
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={`${item.label}-${idx}`} className="flex items-center gap-2">
              {idx > 0 && (
                <span aria-hidden="true" className={dark ? 'text-slate-500' : 'text-slate-400'}>
                  /
                </span>
              )}
              {item.to && !isLast ? (
                <Link
                  to={item.to}
                  className={`transition-colors hover:underline ${
                    dark ? 'hover:text-white' : 'hover:text-blue-700'
                  }`}
                >
                  {item.label}
                </Link>
              ) : (
                <span aria-current="page" className={dark ? 'text-white' : 'text-slate-900'}>
                  {item.label}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
