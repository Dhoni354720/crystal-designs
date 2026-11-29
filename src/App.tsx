import React, { useState } from 'react';
import { Route, Routes } from 'react-router-dom';
import { ConsultationModal } from './components/ConsultationModal';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { ScrollToTop } from './components/ScrollToTop';
import { ShortlistDrawer } from './components/ShortlistDrawer';
import { ShortlistProvider } from './context/ShortlistProvider';
import { ContactPage } from './pages/ContactPage';
import { EstimatePage } from './pages/EstimatePage';
import { HomePage } from './pages/HomePage';
import { LegalPage, NotFoundPage } from './pages/LegalPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { ServicesPage } from './pages/ServicesPage';
import { WarrantyPage } from './pages/WarrantyPage';

export const App: React.FC = () => {
  const [consultationOpen, setConsultationOpen] = useState(false);
  const [shortlistOpen, setShortlistOpen] = useState(false);

  return (
    <ShortlistProvider>
      <ScrollToTop />
      <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', background: 'var(--bg-primary)' }}>
        <Header
          onOpenConsultation={() => setConsultationOpen(true)}
          onOpenShortlist={() => setShortlistOpen(true)}
        />

        <main style={{ flex: 1 }}>
          <Routes>
            <Route path="/" element={<HomePage onOpenConsultation={() => setConsultationOpen(true)} />} />
            <Route path="/services" element={<ServicesPage onOpenConsultation={() => setConsultationOpen(true)} />} />
            <Route path="/projects" element={<ProjectsPage onOpenConsultation={() => setConsultationOpen(true)} />} />
            <Route path="/projects/:slug" element={<ProjectsPage onOpenConsultation={() => setConsultationOpen(true)} />} />
            <Route path="/estimate" element={<EstimatePage />} />
            <Route path="/warranty" element={<WarrantyPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/privacy" element={<LegalPage mode="privacy" />} />
            <Route path="/terms" element={<LegalPage mode="terms" />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </main>

        <Footer onOpenConsultation={() => setConsultationOpen(true)} />

        <ShortlistDrawer
          isOpen={shortlistOpen}
          onClose={() => setShortlistOpen(false)}
          onBookWithShortlist={() => setConsultationOpen(true)}
        />

        <ConsultationModal
          isOpen={consultationOpen}
          onClose={() => setConsultationOpen(false)}
        />
      </div>
    </ShortlistProvider>
  );
};

export default App;
