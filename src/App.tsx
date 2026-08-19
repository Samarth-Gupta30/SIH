import React, { useState } from 'react';
import { ParkingProvider, useParking } from './context/ParkingContext';
import { Sidebar } from './components/layout/Sidebar';
import { Header } from './components/layout/Header';
import { ToastContainer } from './components/common/Toast';

// Views
import { DashboardView } from './components/views/DashboardView';
import { LiveMonitoringView } from './components/views/LiveMonitoringView';
import { ParkingMapView } from './components/views/ParkingMapView';
import { VehiclesView } from './components/views/VehiclesView';
import { ViolationsView } from './components/views/ViolationsView';
import { BillingView } from './components/views/BillingView';
import { AnalyticsView } from './components/views/AnalyticsView';
import { CamerasView } from './components/views/CamerasView';
import { EvidenceView } from './components/views/EvidenceView';
import { SettingsView } from './components/views/SettingsView';

// Modals & Common Components
import { GlobalSearchModal } from './components/modals/GlobalSearchModal';
import { VehicleDetailsModal } from './components/modals/VehicleDetailsModal';
import { ViolationReviewModal } from './components/modals/ViolationReviewModal';
import { EvidenceViewerModal } from './components/modals/EvidenceViewerModal';
import { ParkingSlotModal } from './components/modals/ParkingSlotModal';
import { AddCameraModal } from './components/modals/AddCameraModal';
import { ReportModal } from './components/modals/ReportModal';
import { SystemHealthModal } from './components/common/SystemHealthModal';
import { DemoSimulatorBar } from './components/common/DemoSimulatorBar';

const AppContent: React.FC = () => {
  const { activeView, isHealthModalOpen, setIsHealthModalOpen } = useParking();
  const [isSidebarOpen, setIsSidebarOpen] = useState<boolean>(false);

  const renderActiveView = () => {
    switch (activeView) {
      case 'dashboard':
        return <DashboardView />;
      case 'monitoring':
        return <LiveMonitoringView />;
      case 'parking':
        return <ParkingMapView />;
      case 'vehicles':
        return <VehiclesView />;
      case 'violations':
        return <ViolationsView />;
      case 'billing':
        return <BillingView />;
      case 'analytics':
        return <AnalyticsView />;
      case 'cameras':
        return <CamerasView />;
      case 'evidence':
        return <EvidenceView />;
      case 'settings':
        return <SettingsView />;
      default:
        return <DashboardView />;
    }
  };

  return (
    <div className="min-h-screen bg-[#080c14] text-slate-100 flex flex-col antialiased font-sans">
      {/* Navigation Sidebar */}
      <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />

      {/* Main Content Area */}
      <div className="lg:pl-72 flex-1 flex flex-col min-w-0">
        {/* Top Header */}
        <Header onToggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)} />

        {/* Dynamic Page Views Container */}
        <main className="flex-1 p-4 lg:p-8 max-w-[1600px] w-full mx-auto">
          {renderActiveView()}
        </main>

        {/* Minimal Footer */}
        <footer className="px-4 lg:px-8 py-4 border-t border-slate-800 bg-[#070a10] text-[11px] text-slate-500 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="font-semibold text-slate-400">SmartPark AI</span>
            <span>&bull;</span>
            <span>Intelligent Real-Time Street Parking Management System</span>
          </div>
          <div className="flex items-center gap-3 font-mono">
            <span className="text-cyan-400">SIH / Hackathon Phase 3 API Foundation</span>
            <span>&bull;</span>
            <span className="text-emerald-400">Service Layer & Real-time Event Mesh Active</span>
          </div>
        </footer>
      </div>

      {/* Global Interactive Modals */}
      <GlobalSearchModal />
      <VehicleDetailsModal />
      <ViolationReviewModal />
      <EvidenceViewerModal />
      <ParkingSlotModal />
      <AddCameraModal />
      <ReportModal />
      <SystemHealthModal 
        isOpen={isHealthModalOpen} 
        onClose={() => setIsHealthModalOpen(false)} 
      />

      {/* Interactive SIH Presentation Demo Simulator */}
      <DemoSimulatorBar />

      {/* Real-time Toast Notifications */}
      <ToastContainer />
    </div>
  );
};

export function App() {
  return (
    <ParkingProvider>
      <AppContent />
    </ParkingProvider>
  );
}

export default App;
