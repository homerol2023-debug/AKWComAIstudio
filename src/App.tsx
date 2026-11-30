import {useEffect} from 'react';
import {BrowserRouter, Navigate, Route, Routes, useLocation} from 'react-router-dom';
import {FloatingPhoneCta} from './components/FloatingPhoneCta';
import {Footer} from './components/Footer';
import {Header} from './components/Header';
import {AboutPage} from './pages/AboutPage';
import {ContactPage} from './pages/ContactPage';
import {HomePage} from './pages/HomePage';
import {IndustriesPage} from './pages/IndustriesPage';
import {InsightDetailPage} from './pages/InsightDetailPage';
import {InsightsPage} from './pages/InsightsPage';
import {PartnersPage} from './pages/PartnersPage';
import {PrivacyPolicyPage} from './pages/PrivacyPolicyPage';
import {ServiceDetailPage} from './pages/ServiceDetailPage';
import {SolutionsPage} from './pages/SolutionsPage';
import {TermsPage} from './pages/TermsPage';

function ScrollManager() {
  const {pathname, hash} = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({behavior: 'smooth'});
        return;
      }
    }
    window.scrollTo({top: 0, behavior: 'auto'});
  }, [pathname, hash]);

  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollManager />
      <div className="flex min-h-screen flex-col bg-white text-slate-900">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-[#0B162C] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to main content
        </a>
        <Header />
        <main id="main-content" className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/solutions" element={<SolutionsPage />} />
            <Route path="/solutions/:slug" element={<ServiceDetailPage />} />
            <Route path="/industries" element={<IndustriesPage />} />
            <Route path="/partners" element={<PartnersPage />} />
            <Route path="/insights" element={<InsightsPage />} />
            <Route path="/insights/:slug" element={<InsightDetailPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
            <Route path="/terms-and-conditions" element={<TermsPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
        <Footer />
        <FloatingPhoneCta />
      </div>
    </BrowserRouter>
  );
}
