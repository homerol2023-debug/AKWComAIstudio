import {ArrowUpRight, MapPin, Phone} from 'lucide-react';
import {Link} from 'react-router-dom';
import {INDUSTRIES} from '../data/industries';
import {SERVICES} from '../data/services';
import {SITE_CONFIG} from '../data/site';
import {BrandLogo} from './BrandLogo';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-800 bg-[#081122] text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Brand & Introduction */}
          <div className="lg:col-span-4">
            <Link
              to="/"
              aria-label="AKW Computers Home"
              className="inline-flex items-center rounded-xl bg-white px-4 py-2 shadow-sm"
            >
              <BrandLogo size="lg" />
            </Link>
            <p className="mt-3 text-xs font-medium text-blue-300">{SITE_CONFIG.companyName}</p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-300">
              End-to-end IT infrastructure, enterprise hardware, networking, cybersecurity, cloud solutions, and managed IT support serving organisations across India.
            </p>
            <div className="mt-6 space-y-3 text-sm text-slate-300">
              <div className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-blue-400" aria-hidden="true" />
                <span>{SITE_CONFIG.address}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-blue-400" aria-hidden="true" />
                <a href={SITE_CONFIG.phoneHref} className="hover:text-white transition-colors">
                  {SITE_CONFIG.phone}
                </a>
              </div>
              <div>
                <a
                  href={SITE_CONFIG.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-300 hover:text-white transition-colors"
                >
                  <span>LinkedIn Company Profile</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h2 className="font-display text-sm font-semibold text-white">Company</h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link to="/" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/solutions" className="hover:text-white transition-colors">
                  Solutions &amp; Services
                </Link>
              </li>
              <li>
                <Link to="/industries" className="hover:text-white transition-colors">
                  Industries We Serve
                </Link>
              </li>
              <li>
                <Link to="/partners" className="hover:text-white transition-colors">
                  Technology Partners
                </Link>
              </li>
              <li>
                <Link to="/insights" className="hover:text-white transition-colors">
                  Insights &amp; Blog
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-white transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <h2 className="font-display text-sm font-semibold text-white">Solutions &amp; Services</h2>
            <ul className="mt-4 space-y-2 text-sm">
              {SERVICES.slice(0, 8).map((service) => (
                <li key={service.slug}>
                  <Link to={`/solutions/${service.slug}`} className="hover:text-white transition-colors">
                    {service.title}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/solutions" className="font-medium text-blue-300 hover:text-white transition-colors">
                  View all 12 services →
                </Link>
              </li>
            </ul>
          </div>

          {/* Industries */}
          <div className="lg:col-span-3">
            <h2 className="font-display text-sm font-semibold text-white">Industries Served</h2>
            <ul className="mt-4 space-y-2 text-sm">
              {INDUSTRIES.slice(0, 7).map((industry) => (
                <li key={industry.id}>
                  <Link to={`/industries#${industry.id}`} className="hover:text-white transition-colors">
                    {industry.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/industries" className="font-medium text-blue-300 hover:text-white transition-colors">
                  Explore all industries →
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-slate-800/90 pt-8 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} {SITE_CONFIG.companyName}. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-6">
            <Link to="/privacy-policy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms-and-conditions" className="hover:text-white transition-colors">
              Terms &amp; Conditions
            </Link>
            <span>{SITE_CONFIG.websiteDisplay}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
