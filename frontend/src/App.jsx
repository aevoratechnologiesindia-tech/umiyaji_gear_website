import { lazy, Suspense } from 'react';
import { AnimatePresence } from 'framer-motion';
import { Route, Routes, useLocation } from 'react-router-dom';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import WhatsAppButton from './components/WhatsAppButton.jsx';
import SalesAgentWidget from './components/SalesAgentWidget.jsx';
import PageTransition from './components/PageTransition.jsx';
import SEO from './components/SEO.jsx';
import Home from './pages/Home.jsx';

const Products = lazy(() => import('./pages/Products.jsx'));
const Services = lazy(() => import('./pages/Services.jsx'));
const Projects = lazy(() => import('./pages/Projects.jsx'));
const Contact = lazy(() => import('./pages/Contact.jsx'));

export default function App() {
  const location = useLocation();

  return (
    <div className="page-shell">
      <SEO />
      <Header />
      <main>
        <Suspense fallback={<div className="min-h-[60vh] bg-softmint/40" />}>
          <AnimatePresence mode="wait" initial={false}>
            <Routes location={location} key={location.pathname}>
              <Route path="/" element={<PageTransition><Home /></PageTransition>} />
              <Route path="/products" element={<PageTransition><Products /></PageTransition>} />
              <Route path="/services" element={<PageTransition><Services /></PageTransition>} />
              <Route path="/projects" element={<PageTransition><Projects /></PageTransition>} />
              <Route path="/contact" element={<PageTransition><Contact /></PageTransition>} />
            </Routes>
          </AnimatePresence>
        </Suspense>
      </main>
      <Footer />
      <SalesAgentWidget />
      <WhatsAppButton />
    </div>
  );
}
