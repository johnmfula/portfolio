import { Suspense, lazy, useEffect } from 'react';
import { BrowserRouter, Route, Routes, useNavigate } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { Layout } from '@/components/layout/Layout';
import { HomePage } from '@/pages/HomePage';

const InsightsPage = lazy(() =>
  import('@/pages/InsightsPage').then((m) => ({ default: m.InsightsPage }))
);
const CategoryPage = lazy(() =>
  import('@/pages/CategoryPage').then((m) => ({ default: m.CategoryPage }))
);
const ArticlePage = lazy(() =>
  import('@/pages/ArticlePage').then((m) => ({ default: m.ArticlePage }))
);
// Temporarily disabled commercial/consultancy routes:
// const ConsultationPage = lazy(() =>
//   import('@/pages/ConsultationPage').then((m) => ({ default: m.ConsultationPage }))
// );
const AuthorPage = lazy(() =>
  import('@/pages/AuthorPage').then((m) => ({ default: m.AuthorPage }))
);
const PrivacyPolicyPage = lazy(() =>
  import('@/pages/PrivacyPolicyPage').then((m) => ({ default: m.PrivacyPolicyPage }))
);
const ProjectDetailPage = lazy(() =>
  import('@/pages/ProjectDetailPage').then((m) => ({ default: m.ProjectDetailPage }))
);
// const ServiceDetailPage = lazy(() =>
//   import('@/pages/ServiceDetailPage').then((m) => ({ default: m.ServiceDetailPage }))
// );
const NotFoundPage = lazy(() =>
  import('@/pages/NotFoundPage').then((m) => ({ default: m.NotFoundPage }))
);

function RouteFallback() {
  return (
    <div
      className="flex min-h-[60vh] items-center justify-center pt-24"
      role="status"
      aria-label="Loading page"
    >
      <div className="h-8 w-8 animate-spin rounded-full border-2 border-accent/25 border-t-accent" />
    </div>
  );
}

/**
 * Preserves backward compatibility for any legacy hash-routed links such as
 * https://johnmfula.com/#/services/web-development by navigating cleanly to the
 * equivalent BrowserRouter path.
 */
function LegacyHashRedirect() {
  const navigate = useNavigate();

  useEffect(() => {
    const hash = window.location.hash;
    if (hash.startsWith('#/')) {
      const target = hash.slice(1);
      navigate(target, { replace: true });
    }
  }, [navigate]);

  return null;
}

const rawBase = import.meta.env.BASE_URL || '/';
const routerBasename =
  rawBase === './' || rawBase === '/' ? undefined : rawBase.replace(/\/+$/, '');

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter basename={routerBasename}>
        <LegacyHashRedirect />
        <Layout>
          <Suspense fallback={<RouteFallback />}>
            <Routes>
              <Route path="/" element={<HomePage />} />

              {/* Engineering Insights Publication */}
              <Route path="/insights" element={<InsightsPage />} />
              <Route path="/insights/" element={<InsightsPage />} />
              <Route path="/insights/:categorySlug" element={<CategoryPage />} />
              <Route path="/insights/:categorySlug/" element={<CategoryPage />} />
              <Route path="/insights/:categorySlug/:slug" element={<ArticlePage />} />
              <Route path="/insights/:categorySlug/:slug/" element={<ArticlePage />} />

              {/* Commercial Conversion & Author Routes */}
              {/* Temporarily disabled commercial consultation routes:
              <Route path="/consultation" element={<ConsultationPage />} />
              <Route path="/consultation/" element={<ConsultationPage />} />
              */}
              <Route path="/author/john-mfula" element={<AuthorPage />} />
              <Route path="/author/john-mfula/" element={<AuthorPage />} />
              <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
              <Route path="/privacy-policy/" element={<PrivacyPolicyPage />} />

              {/* Portfolio Projects (Services routes temporarily disabled) */}
              {/*
              <Route path="/services/:slug" element={<ServiceDetailPage />} />
              <Route path="/services/:slug/" element={<ServiceDetailPage />} />
              */}
              <Route path="/projects/:slug" element={<ProjectDetailPage />} />
              <Route path="/projects/:slug/" element={<ProjectDetailPage />} />

              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </Suspense>
        </Layout>
      </BrowserRouter>
    </MotionConfig>
  );
}

export default App;
