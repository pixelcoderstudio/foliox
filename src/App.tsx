import { BrowserRouter, Route, Routes } from 'react-router';
import { PortfolioProvider } from '@/context/PortfolioContext';
import { ThemeProvider } from '@/context/ThemeContext';
import { ToastProvider } from '@/context/ToastContext';
import SiteLayout from '@/layouts/SiteLayout';
import Home from '@/pages/Home';
import Work from '@/pages/Work';
import CaseStudy from '@/pages/CaseStudy';
import Journal from '@/pages/Journal';
import ArticleDetail from '@/pages/ArticleDetail';
import About from '@/pages/About';
import Experience from '@/pages/Experience';
import Services from '@/pages/Services';
import Skills from '@/pages/Skills';
import Testimonials from '@/pages/Testimonials';
import Contact from '@/pages/Contact';
import Customize from '@/pages/Customize';
import NotFound from '@/pages/NotFound';

export default function App() {
  // Search inputs are controlled by the URL, so their updates must be synchronous.
  return (
    <BrowserRouter useTransitions={false}>
      <ToastProvider>
        <ThemeProvider>
          <PortfolioProvider>
            <SiteLayout>
              <Routes>
                <Route index element={<Home />} />
                <Route path="/work" element={<Work />} />
                <Route path="/work/:slug" element={<CaseStudy />} />
                <Route path="/about" element={<About />} />
                <Route path="/experience" element={<Experience />} />
                <Route path="/services" element={<Services />} />
                <Route path="/skills" element={<Skills />} />
                <Route path="/testimonials" element={<Testimonials />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/customize" element={<Customize />} />
                <Route path="/builder" element={<Customize />} />
                <Route path="/journal" element={<Journal />} />
                <Route path="/journal/:slug" element={<ArticleDetail />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </SiteLayout>
          </PortfolioProvider>
        </ThemeProvider>
      </ToastProvider>
    </BrowserRouter>
  );
}
