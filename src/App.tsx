import React, { useEffect } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Navbar } from './components/common/Navbar';
import { Footer } from './components/common/Footer';
import { HomePage } from './components/frontend/HomePage';
import { AboutPage } from './components/frontend/AboutPage';
import { PortfolioPage } from './components/frontend/PortfolioPage';
import { ServicesPage } from './components/frontend/ServicesPage';
import { ContactPage } from './components/frontend/ContactPage';
import { CostCalculatorPage } from './components/frontend/CostCalculatorPage';
import { AdminDashboard } from './components/admin/AdminDashboard';
import { LaravelBlueprintModal } from './components/laravel/LaravelBlueprintModal';
import { EventDetailModal } from './components/frontend/EventDetailModal';
import { QuoteRequestModal } from './components/frontend/QuoteRequestModal';

const AppContent: React.FC = () => {
  const { activeTab } = useApp();

  // Scroll to top on tab change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activeTab]);

  const isAdminTab = activeTab === 'admin';

  return (
    <div className="min-h-screen bg-[#0A1128] text-slate-100 flex flex-col font-sans selection:bg-[#D4AF37]/30 selection:text-amber-200">
      {/* Public Navbar (rendered on public tabs) */}
      {!isAdminTab && <Navbar />}

      {/* Main View Area */}
      <main className="flex-1">
        {activeTab === 'home' && <HomePage />}
        {activeTab === 'about' && <AboutPage />}
        {activeTab === 'portfolio' && <PortfolioPage />}
        {activeTab === 'services' && <ServicesPage />}
        {activeTab === 'calculator' && <CostCalculatorPage />}
        {activeTab === 'contact' && <ContactPage />}
        {activeTab === 'admin' && <AdminDashboard />}
        {activeTab === 'laravel-blueprint' && <LaravelBlueprintModal />}
      </main>

      {/* Public Footer */}
      {!isAdminTab && <Footer />}

      {/* Global Interactive Modals */}
      <EventDetailModal />
      <QuoteRequestModal />
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
