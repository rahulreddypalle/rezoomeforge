import React from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ResumeProvider } from './context/ResumeContext';
import { AuthPage } from './components/Auth/AuthPage';
import { Dashboard } from './components/Dashboard/Dashboard';
import { ResumeBuilder } from './components/ResumeBuilder/ResumeBuilder';
import { Resume } from './types';

const AppContent: React.FC = () => {
  const { user, loading } = useAuth();
  const [currentView, setCurrentView] = React.useState<'dashboard' | 'builder'>('dashboard');
  const [editingResume, setEditingResume] = React.useState<Resume | null>(null);

  const handleEditResume = (resume: Resume) => {
    setEditingResume(resume);
    setCurrentView('builder');
  };

  const handleBackToDashboard = () => {
    setCurrentView('dashboard');
    setEditingResume(null);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return <AuthPage />;
  }

  return (
    <ResumeProvider>
      {currentView === 'dashboard' ? (
        <Dashboard onEditResume={handleEditResume} />
      ) : (
        <ResumeBuilder onBack={handleBackToDashboard} />
      )}
    </ResumeProvider>
  );
};

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;