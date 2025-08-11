import * as React from 'react';
import {
  OverviewIcon,
  AccountsIcon,
  ReportsIcon,
  AppsIcon,
  LicensesIcon,
  PoliciesIcon,
  SettingsIcon,
  SendFeedbackIcon,
  GoogleAdminConsoleIcon,
  ExternalLinkIcon,
  ChevronDownIcon,
  ChevronRightIcon,
  GeminiIcon,
} from './icons';

interface SidebarProps {
  activePage: string;
  setActivePage: (page: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activePage, setActivePage }) => {
  const [reportsOpen, setReportsOpen] = React.useState(true);

  const NavLink: React.FC<{
    pageName: string;
    icon: React.ReactNode;
    children: React.ReactNode;
    isSub?: boolean;
    badge?: string;
  }> = ({ pageName, icon, children, isSub = false, badge }) => {
    const isActive = activePage === pageName;
    return (
      <a
        href="#"
        onClick={(e) => {
          e.preventDefault();
          setActivePage(pageName);
        }}
        className={`flex items-center w-full px-3 py-2 text-sm font-medium rounded-md ${
          isSub ? 'pl-10' : ''
        } ${
          isActive
            ? 'bg-blue-100 text-blue-700'
            : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
        }`}
      >
        {icon}
        <span className="flex-1 ml-3 whitespace-nowrap">{children}</span>
        {badge && (
          <span className="inline-flex items-center justify-center px-2 py-0.5 ml-3 text-xs font-medium text-blue-800 bg-blue-200 rounded-full">
            {badge}
          </span>
        )}
      </a>
    );
  };

  return (
    <aside className="w-64 flex flex-col flex-shrink-0 h-full bg-white border-r border-gray-200">
      <div className="px-6 py-4">
        <div className="font-semibold text-lg">Admin Console</div>
        <div className="text-sm text-gray-500">AppSheet</div>
      </div>

      <nav className="flex-1 px-4 py-2 space-y-1">
        <NavLink pageName="Overview" icon={<OverviewIcon />}>
          Overview
        </NavLink>
        <NavLink pageName="Accounts" icon={<AccountsIcon />}>
          Accounts
        </NavLink>
        
        <div>
          <button
            onClick={() => setReportsOpen(!reportsOpen)}
            className="flex items-center w-full px-3 py-2 text-sm font-medium text-gray-600 rounded-md hover:bg-gray-100 hover:text-gray-900"
          >
            <ReportsIcon />
            <span className="flex-1 ml-3 text-left whitespace-nowrap">Reports</span>
            {reportsOpen ? <ChevronDownIcon /> : <ChevronRightIcon />}
          </button>
          {reportsOpen && (
            <div className="mt-1 space-y-1">
              <NavLink pageName="App usage" icon={<span className="w-5 h-5"/>} isSub>
                App usage
              </NavLink>
              <NavLink pageName="Gemini usage" icon={<GeminiIcon />} isSub badge="New">
                Gemini usage
              </NavLink>
            </div>
          )}
        </div>

        <NavLink pageName="Apps" icon={<AppsIcon />}>
          Apps
        </NavLink>
        <NavLink pageName="Licenses" icon={<LicensesIcon />}>
          Licenses
        </NavLink>
        <NavLink pageName="Policies" icon={<PoliciesIcon />}>
          Policies
        </NavLink>
        <NavLink pageName="Settings" icon={<SettingsIcon />}>
          Settings
        </NavLink>
        <NavLink pageName="Send feedback" icon={<SendFeedbackIcon />}>
          Send feedback
        </NavLink>
      </nav>

      <div className="mt-auto p-4 border-t border-gray-200">
        <a href="#" className="flex items-center w-full px-3 py-2 text-sm font-medium text-gray-600 rounded-md hover:bg-gray-100 hover:text-gray-900">
          <GoogleAdminConsoleIcon />
          <span className="ml-3">Google Admin Console</span>
          <ExternalLinkIcon className="ml-auto" />
        </a>
      </div>
    </aside>
  );
};

export default Sidebar;