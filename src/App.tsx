import React, { useState } from 'react';
import { Header } from './components/Header';
import { HeroCarousel } from './components/HeroCarousel';
import { OneStopShop } from './components/OneStopShop';
import { TechBadges } from './components/TechBadges';
import { WhyChooseUs } from './components/WhyChooseUs';
import { DesignIdeasShowcase } from './components/DesignIdeasShowcase';
import { BeforeAfterSlider } from './components/BeforeAfterSlider';
import { BOQExplorer } from './components/BOQExplorer';
import { MaterialAnatomy } from './components/MaterialAnatomy';
import { LiveSitePortal } from './components/LiveSitePortal';
import { CostEstimator } from './components/CostEstimator';
import { DeliveryGuarantee } from './components/DeliveryGuarantee';
import { TurnkeyServices } from './components/TurnkeyServices';
import { FactoryCraftsmanship } from './components/FactoryCraftsmanship';
import { Portfolio } from './components/Portfolio';
import { WarrantyRegistry } from './components/WarrantyRegistry';
import { ConsultationModal } from './components/ConsultationModal';
import { Footer } from './components/Footer';
import { FloatingElements } from './components/FloatingElements';

// Dedicated Sub-Pages
import { OfferingsPage } from './pages/OfferingsPage';
import { KitchenHub } from './pages/KitchenHub';
import { WardrobeHub } from './pages/WardrobeHub';
import { CalculatorsPage } from './pages/CalculatorsPage';
import { DesignIdeasPage } from './pages/DesignIdeasPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { CityPage } from './pages/CityPage';
import { ProjectTrackerPage } from './pages/ProjectTrackerPage';
import { MagazinePage } from './pages/MagazinePage';
import { VideoHubPage } from './pages/VideoHubPage';
import { ShopPage } from './pages/ShopPage';
import { AdminPage } from './pages/AdminPage';
import { CompanyPages } from './pages/CompanyPages';

export const App: React.FC = () => {
  const [currentRoute, setCurrentRoute] = useState<string>('home');
  const [consultationModalOpen, setConsultationModalOpen] = useState(false);
  const [wishlist, setWishlist] = useState<any[]>([
    {
      id: 'k-base-01',
      title: 'Tandembox Cutlery Drawer (40kg)',
      price: '₹14,500',
      image: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?w=600&auto=format&fit=crop&q=80'
    }
  ]);

  const handleOpenConsultation = () => {
    setConsultationModalOpen(true);
  };

  const handleOpenEstimator = () => {
    if (currentRoute === 'home') {
      const el = document.getElementById('estimator');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    setCurrentRoute('tool-home-calc');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigate = (route: string) => {
    setCurrentRoute(route);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAddToWishlist = (item: any) => {
    if (!wishlist.some(w => w.id === item.id)) {
      setWishlist([...wishlist, item]);
    }
  };

  const handleRemoveFromWishlist = (id: string) => {
    setWishlist(wishlist.filter(w => w.id !== id));
  };

  const handleClearWishlist = () => {
    setWishlist([]);
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', background: 'var(--bg-primary)' }}>
      {/* 1. Global Sticky Header with Mega-Menu & Theme Controls */}
      <Header
        currentRoute={currentRoute}
        onNavigate={handleNavigate}
        onOpenConsultation={handleOpenConsultation}
        onOpenEstimator={handleOpenEstimator}
      />

      {/* 2. Main Dynamic Content Area */}
      <main style={{ flex: 1, width: '100%' }}>
        {/* VIEW 1: HOME PAGE UNION */}
        {currentRoute === 'home' && (
          <div>
            {/* Hero Carousel */}
            <HeroCarousel
              onOpenConsultation={handleOpenConsultation}
              onOpenEstimator={handleOpenEstimator}
              onNavigate={handleNavigate}
            />

            {/* One-Stop Shop (5 Offering Cards) */}
            <OneStopShop
              onNavigate={handleNavigate}
              onOpenConsultation={handleOpenConsultation}
            />

            {/* Proprietary Technology Badges with Explainer Modals */}
            <TechBadges />

            {/* Why Choose Us Strip (7 Config Stats & 3 Estimator Widgets) */}
            <WhyChooseUs
              onNavigate={handleNavigate}
              onOpenEstimator={handleOpenEstimator}
            />

            {/* 27 Categories Inspiration & Design Ideas Showcase */}
            <DesignIdeasShowcase
              onNavigate={handleNavigate}
              onOpenConsultation={handleOpenConsultation}
              onAddToWishlist={handleAddToWishlist}
              wishlist={wishlist.map(w => w.id)}
            />

            {/* Before vs Handover Interactive Split Slider */}
            <BeforeAfterSlider />

            {/* "Zero-Surprise" Transparent BOQ Demo */}
            <BOQExplorer />

            {/* Material Anatomy Visual Inspector */}
            <MaterialAnatomy />

            {/* Live Site Client Portal with WhatsApp simulation */}
            <LiveSitePortal />

            {/* Instant Scope & Cost Estimator Wizard */}
            <CostEstimator />

            {/* 45-Day Delivery Guarantee & Delay Penalty Pledge */}
            <DeliveryGuarantee />

            {/* Turnkey Contracting Services Breakdown */}
            <TurnkeyServices />

            {/* In-House Manufacturing Workshop */}
            <FactoryCraftsmanship />

            {/* Filterable Delivered Projects */}
            <Portfolio />

            {/* 10-Year Warranty Registry Lookup */}
            <WarrantyRegistry />
          </div>
        )}

        {/* VIEW 2: OFFERINGS PAGES */}
        {currentRoute.startsWith('offerings') && (
          <OfferingsPage
            offeringType={
              currentRoute === 'offerings-full-home' ? 'full-home' :
              currentRoute === 'offerings-luxury' ? 'luxury' :
              currentRoute === 'offerings-value' ? 'value' :
              currentRoute === 'offerings-renovation' ? 'renovation' :
              currentRoute === 'offerings-how-it-works' ? 'how-it-works' : 'modular'
            }
            onOpenConsultation={handleOpenConsultation}
            onOpenEstimator={handleOpenEstimator}
            onNavigate={handleNavigate}
          />
        )}

        {/* VIEW 3: KITCHEN HUB */}
        {currentRoute === 'kitchen' && (
          <KitchenHub
            onOpenConsultation={handleOpenConsultation}
            onOpenEstimator={handleOpenEstimator}
            onNavigate={handleNavigate}
            onAddToWishlist={handleAddToWishlist}
            wishlist={wishlist.map(w => w.id)}
          />
        )}

        {/* VIEW 4: WARDROBE HUB */}
        {currentRoute === 'wardrobe' && (
          <WardrobeHub
            onOpenConsultation={handleOpenConsultation}
            onOpenEstimator={handleOpenEstimator}
            onNavigate={handleNavigate}
            onAddToWishlist={handleAddToWishlist}
            wishlist={wishlist.map(w => w.id)}
          />
        )}

        {/* VIEW 5: PRICE CALCULATORS */}
        {currentRoute.startsWith('tool-') && (
          <CalculatorsPage
            initialTab={
              currentRoute === 'tool-kitchen-calc' ? 'kitchen' :
              currentRoute === 'tool-wardrobe-calc' ? 'wardrobe' : 'home'
            }
            onOpenConsultation={handleOpenConsultation}
            onNavigate={handleNavigate}
          />
        )}

        {/* VIEW 6: DESIGN IDEAS (27 Categories) */}
        {currentRoute === 'design-ideas' && (
          <DesignIdeasPage
            onOpenConsultation={handleOpenConsultation}
            onOpenEstimator={handleOpenEstimator}
            onNavigate={handleNavigate}
            onAddToWishlist={handleAddToWishlist}
            wishlist={wishlist.map(w => w.id)}
          />
        )}

        {/* VIEW 7: PROJECTS PORTFOLIO */}
        {currentRoute === 'projects' && (
          <ProjectsPage
            onOpenConsultation={handleOpenConsultation}
            onOpenEstimator={handleOpenEstimator}
            onNavigate={handleNavigate}
          />
        )}

        {/* VIEW 8: CITY PAGES */}
        {(currentRoute.startsWith('city-') || currentRoute === 'cities') && (
          <CityPage
            citySlug={currentRoute.replace('city-', '')}
            onOpenConsultation={handleOpenConsultation}
            onOpenEstimator={handleOpenEstimator}
            onNavigate={handleNavigate}
          />
        )}

        {/* VIEW 9: PROJECT TRACKER DEMO */}
        {currentRoute === 'project-tracker' && (
          <ProjectTrackerPage
            onOpenConsultation={handleOpenConsultation}
            onNavigate={handleNavigate}
          />
        )}

        {/* VIEW 10: MAGAZINE */}
        {currentRoute === 'magazine' && (
          <MagazinePage
            onOpenConsultation={handleOpenConsultation}
            onNavigate={handleNavigate}
          />
        )}

        {/* VIEW 11: VIDEO HUB */}
        {currentRoute === 'tv' && (
          <VideoHubPage
            onOpenConsultation={handleOpenConsultation}
            onNavigate={handleNavigate}
          />
        )}

        {/* VIEW 12: FURNISHINGS SHOP */}
        {currentRoute === 'shop' && (
          <ShopPage
            onOpenConsultation={handleOpenConsultation}
            onNavigate={handleNavigate}
            onAddToWishlist={handleAddToWishlist}
            wishlist={wishlist.map(w => w.id)}
          />
        )}

        {/* VIEW 13: ADMIN PANEL */}
        {currentRoute === 'admin' && (
          <AdminPage onNavigate={handleNavigate} />
        )}

        {/* VIEW 14: COMPANY & GROWTH PAGES */}
        {['about', 'careers', 'reviews', 'refer', 'franchise', 'contact', 'policies'].includes(currentRoute) && (
          <CompanyPages
            initialView={currentRoute as any}
            onOpenConsultation={handleOpenConsultation}
            onNavigate={handleNavigate}
          />
        )}
      </main>

      {/* 3. Global Rich Footer */}
      <Footer onNavigate={handleNavigate} />

      {/* 4. Floating Action Dock, Wishlist Drawer & Cookie Consent */}
      <FloatingElements
        onOpenConsultation={handleOpenConsultation}
        wishlist={wishlist}
        onRemoveFromWishlist={handleRemoveFromWishlist}
        onClearWishlist={handleClearWishlist}
      />

      {/* 5. Consultation Booking Modal with Step Validation */}
      <ConsultationModal
        isOpen={consultationModalOpen}
        onClose={() => setConsultationModalOpen(false)}
      />
    </div>
  );
};

export default App;
