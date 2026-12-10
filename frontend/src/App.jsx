import Nav from './components/UI/navigation/nav.jsx';
import Footer from './components/UI/navigation/footer.jsx';
import './App.css';
import { Route, Routes, Navigate, useLocation } from 'react-router-dom';

// pages
import Home from './pages/webpages/Home.jsx';
import About from './pages/webpages/About.jsx';
import Services from './pages/webpages/Services.jsx';
import Knowledge from './pages/webpages/Knowledge.jsx';
import Contact from './pages/webpages/Contact.jsx';
import ArticleDetail from './pages/webpages/ArticleDetail.jsx';
import PrivacyPolicy from './pages/webpages/PrivacyPolicy.jsx';
import RefundPolicy from './pages/webpages/RefundPolicy.jsx';
import TermsOfService from './pages/webpages/TermsOfService.jsx';

const App = () => {
  const { pathname } = useLocation();

  const hideFooterRoutes = [
    '/privacy-policy',
    '/refund-policy',
    '/terms-of-service',
    '/terms',
  ];

  const shouldHideFooter = hideFooterRoutes.includes(pathname.toLowerCase());

  return (
    <div className="flex flex-col min-h-screen">
      <Nav />

      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />

          {/* Knowledge Hub Routes */}
          <Route path="/knowledge-hub" element={<Knowledge />} />
          <Route path="/knowledge-hub/:slug" element={<ArticleDetail />} />

          <Route path="/contact" element={<Contact />} />

          {/* Legal & Policy Routes */}
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/refund-policy" element={<RefundPolicy />} />
          <Route path="/terms-of-service" element={<TermsOfService />} />
          <Route path="/terms" element={<Navigate to="/terms-of-service" replace />} />

          {/* Redirects */}
          <Route path="/Knowledge" element={<Navigate to="/knowledge-hub" replace />} />
          <Route path="/Services" element={<Navigate to="/services" replace />} />
          <Route path="/About" element={<Navigate to="/about" replace />} />
          <Route path="/Contact" element={<Navigate to="/contact" replace />} />

          {/* Catch-all */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      {!shouldHideFooter && <Footer />}
    </div>
  );
};

export default App;