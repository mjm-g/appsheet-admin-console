import * as React from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Accounts from './pages/Accounts';
import Apps from './pages/Apps';
import Settings from './pages/Settings';
import ComingSoon from './pages/ComingSoon';

const App: React.FC = () => {
  const [activePage, setActivePage] = React.useState('Settings');

  const renderPage = () => {
    switch (activePage) {
      case 'Accounts':
        return <Accounts />;
      case 'Apps':
        return <Apps />;
      case 'Settings':
        return <Settings />;
      case 'Overview':
      case 'App usage':
      case 'Gemini usage':
      case 'Licenses':
      case 'Policies':
      case 'Send feedback':
        return <ComingSoon pageName={activePage} />;
      default:
        return <Settings />;
    }
  };

  return (
    <div className="h-screen flex flex-col bg-white text-gray-800">
      <Header />
      <div className="flex flex-1 overflow-hidden">
        <Sidebar activePage={activePage} setActivePage={setActivePage} />
        <main className="flex-1 flex flex-col overflow-hidden bg-gray-50">
          <div className="flex-1 overflow-x-hidden overflow-y-auto">
            {renderPage()}
          </div>
        </main>
      </div>
    </div>
  );
};

export default App;