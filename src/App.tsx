import React from 'react';
import { useApp } from './context/AppContext';
import { Navbar } from './components/layout/Navbar';
import { Sidebar } from './components/layout/Sidebar';
import { MobileNav } from './components/layout/MobileNav';
import { QuickAddModal } from './components/layout/QuickAddModal';
import { ToastContainer } from './components/common/ToastContainer';
import { ActiveFocusOverlay } from './components/modules/focus/ActiveFocusOverlay';
import { AIAssistantDrawer } from './components/modules/ai/AIAssistantDrawer';
import { VoiceAssistantModal } from './components/modules/ai/VoiceAssistantModal';

// Modules
import { DashboardView } from './components/modules/dashboard/DashboardView';
import { TasksView } from './components/modules/tasks/TasksView';
import { CalendarView } from './components/modules/calendar/CalendarView';
import { AcademicsView } from './components/modules/academics/AcademicsView';
import { GradesView } from './components/modules/grades/GradesView';
import { HabitsView } from './components/modules/habits/HabitsView';
import { FinanceView } from './components/modules/finance/FinanceView';
import { FocusView } from './components/modules/focus/FocusView';
import { AnalyticsView } from './components/modules/analytics/AnalyticsView';
import { ProfileView } from './components/modules/profile/ProfileView';
import { SettingsView } from './components/modules/profile/SettingsView';

export const AppContent: React.FC = () => {
  const { activeTab } = useApp();

  const renderActiveModule = () => {
    switch (activeTab) {
      case 'dashboard': return <DashboardView />;
      case 'tasks': return <TasksView />;
      case 'calendar': return <CalendarView />;
      case 'academics': return <AcademicsView />;
      case 'grades': return <GradesView />;
      case 'habits': return <HabitsView />;
      case 'finance': return <FinanceView />;
      case 'focus': return <FocusView />;
      case 'analytics': return <AnalyticsView />;
      case 'profile': return <ProfileView />;
      case 'settings': return <SettingsView />;
      default: return <DashboardView />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#0b0f19] text-slate-100 transition-colors duration-300">
      {/* Top Universal Navbar */}
      <Navbar />

      <div className="flex-1 flex w-full">
        {/* Collapsible Left Desktop Sidebar */}
        <Sidebar />

        {/* Dynamic Main Workspace Container */}
        <main className="flex-1 p-4 sm:p-8 pb-24 lg:pb-8 overflow-y-auto max-w-[1600px] w-full mx-auto">
          {renderActiveModule()}
        </main>
      </div>

      {/* Mobile Navigation Bar */}
      <MobileNav />

      {/* Global Overlays & Modals */}
      <ActiveFocusOverlay />
      <AIAssistantDrawer />
      <VoiceAssistantModal />
      <QuickAddModal />
      <ToastContainer />
    </div>
  );
};

export default function App() {
  return <AppContent />;
}
