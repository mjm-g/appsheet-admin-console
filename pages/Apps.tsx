import * as React from 'react';
import { RefreshIcon, SearchIcon, FilterIcon, MoreIcon, CheckCircleIcon, LockIcon, AppPlaceholderIcon } from '../components/icons';
import { appsData } from '../data';
import type { App } from '../types';

const StatCard: React.FC<{ title: string; value: string | number; subtitle?: React.ReactNode }> = ({ title, value, subtitle }) => (
  <div className="bg-white p-6 rounded-lg border border-gray-200">
    <p className="text-sm text-gray-500">{title}</p>
    <p className="text-3xl font-medium text-gray-900 mt-1">{value}</p>
    {subtitle && <p className="text-sm text-gray-500 mt-1">{subtitle}</p>}
  </div>
);

const Apps: React.FC = () => {
  return (
    <div className="p-8">
      <header className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-medium text-gray-900">Apps</h1>
        <div className="flex items-center text-sm text-gray-500">
          <RefreshIcon />
          <span className="ml-2">Updated 12 hours ago</span>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <StatCard 
          title="Apps" 
          value="16,147" 
          subtitle={
            <>
              1,787 <span className="text-blue-600">deployed</span><br/>
              14,360 <span className="text-blue-600">prototype</span>
            </>
          }
        />
        <StatCard title="Active (last 30 days)" value={531} />
      </div>

      <div className="bg-white rounded-lg border border-gray-200">
        <div className="p-4 flex justify-between items-center border-b border-gray-200">
          <div className="relative w-full max-w-xs">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <SearchIcon />
            </div>
            <input
              type="text"
              placeholder="Search"
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          <div className="flex items-center space-x-2">
            <button className="p-2 rounded-full hover:bg-gray-100">
              <FilterIcon />
            </button>
            <button className="p-2 rounded-full hover:bg-gray-100">
              <MoreIcon />
            </button>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th scope="col" className="px-6 py-3 text-left text-sm font-medium text-gray-500 uppercase tracking-wider">App name</th>
                <th scope="col" className="px-6 py-3 text-left text-sm font-medium text-gray-500 uppercase tracking-wider">Owner</th>
                <th scope="col" className="px-6 py-3 text-left text-sm font-medium text-gray-500 uppercase tracking-wider">Owner's team</th>
                <th scope="col" className="px-6 py-3 text-left text-sm font-medium text-gray-500 uppercase tracking-wider">Users</th>
                <th scope="col" className="px-6 py-3 text-left text-sm font-medium text-gray-500 uppercase tracking-wider">Status</th>
                <th scope="col" className="px-6 py-3 text-left text-sm font-medium text-gray-500 uppercase tracking-wider">License required</th>
                <th scope="col" className="px-6 py-3 text-left text-sm font-medium text-gray-500 uppercase tracking-wider">Last modified</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {appsData.map((app: App) => (
                <tr key={app.id}>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    <div className="flex items-center">
                      <AppPlaceholderIcon />
                      <span className="ml-4">{app.appName}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{app.owner}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{app.ownerTeam}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{app.users}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    <div className="flex items-center space-x-1">
                      <CheckCircleIcon />
                      <LockIcon />
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{app.licenseRequired}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{app.lastModified}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Apps;