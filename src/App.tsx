import { useState } from 'react';
import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { Dashboard } from './components/pages/Dashboard';
import { Agents } from './components/pages/Agents';
import { Pipelines } from './components/pages/Pipelines';
import { Logs } from './components/pages/Logs';
import { Analytics } from './components/pages/Analytics';
import { Settings } from './components/pages/Settings';

export default function App() {
  const [currentPage, setCurrentPage] = useState('dashboard');

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <Dashboard />;
      case 'agents':
        return <Agents />;
      case 'pipelines':
        return <Pipelines />;
      case 'logs':
        return <Logs />;
      case 'analytics':
        return <Analytics />;
      case 'settings':
        return <Settings />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-[#0A0F1C] text-white">
      <Header />
      
      <div className="flex">
        <Sidebar currentPage={currentPage} onNavigate={setCurrentPage} />
        
        <main className="flex-1 p-8 ml-20">
          <div className="max-w-[1800px] mx-auto">
            {renderPage()}
          </div>
        </main>
      </div>
    </div>
  );
}
