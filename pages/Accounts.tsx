import * as React from 'react';
import { RefreshIcon, SearchIcon, FilterIcon, MoreIcon, SortIcon, ChevronDownIcon } from '../components/icons';
import { accountsData } from '../data';
import type { Account, TeamOrgRole } from '../types';
import Snackbar from '../components/Snackbar';

const ROLES: TeamOrgRole[] = ['Member', 'Admin', 'Root', 'Org Admin'];

const RoleDropdown: React.FC<{
  account: Account;
  onRoleChange: (accountId: string, newRole: TeamOrgRole) => void;
}> = ({ account, onRoleChange }) => {
  const [isOpen, setIsOpen] = React.useState(false);
  const dropdownRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleSelectRole = (role: TeamOrgRole) => {
    onRoleChange(account.id, role);
    setIsOpen(false);
  };

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center space-x-1 text-blue-600"
        aria-haspopup="true"
        aria-expanded={isOpen}
      >
        <span className="hover:underline">{account.teamOrgRole}</span>
        <ChevronDownIcon className="w-5 h-5" />
      </button>
      {isOpen && (
        <div className="absolute z-10 mt-2 w-48 right-0 origin-top-right rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 focus:outline-none" role="menu" aria-orientation="vertical" aria-labelledby="menu-button">
          <div className="py-1" role="none">
            {ROLES.map((role) => (
              <a
                key={role}
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  handleSelectRole(role);
                }}
                className="text-gray-700 block px-4 py-2 text-sm hover:bg-gray-100 hover:text-gray-900"
                role="menuitem"
              >
                {role}
              </a>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};


const Accounts: React.FC = () => {
  const [searchQuery, setSearchQuery] = React.useState('');
  const [accounts, setAccounts] = React.useState<Account[]>(accountsData);
  const [snackbar, setSnackbar] = React.useState<{ isVisible: boolean; message: string }>({
    isVisible: false,
    message: '',
  });
  const snackbarTimeoutRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);

  React.useEffect(() => {
    // Clear timeout on component unmount
    return () => {
      if (snackbarTimeoutRef.current) {
        clearTimeout(snackbarTimeoutRef.current);
      }
    };
  }, []);

  const handleRoleChange = (accountId: string, newRole: TeamOrgRole) => {
    let changedAccount: Account | undefined;
    setAccounts((prevAccounts) =>
      prevAccounts.map((account) => {
        if (account.id === accountId) {
          changedAccount = { ...account, teamOrgRole: newRole };
          return changedAccount;
        }
        return account;
      })
    );
    
    if (changedAccount) {
      if (snackbarTimeoutRef.current) {
        clearTimeout(snackbarTimeoutRef.current);
      }
      setSnackbar({ isVisible: true, message: `Successfully changed the role for ${changedAccount.userName}` });
      snackbarTimeoutRef.current = setTimeout(() => {
        setSnackbar({ isVisible: false, message: '' });
      }, 3000);
    }
  };

  const filteredAccounts = accounts.filter(account => {
    const searchTerm = searchQuery.toLowerCase();
    return (
      account.userName.toLowerCase().includes(searchTerm) ||
      account.team.toLowerCase().includes(searchTerm) ||
      account.appRole.toLowerCase().includes(searchTerm) ||
      account.teamOrgRole.toLowerCase().includes(searchTerm)
    );
  });

  return (
    <div className="p-8">
      <header className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-medium text-gray-900">Accounts</h1>
        <div className="flex items-center text-sm text-gray-500">
          <RefreshIcon />
          <span className="ml-2">Updated 11 hours ago</span>
        </div>
      </header>

      <div className="inline-block bg-white rounded-lg border border-gray-200 mb-8">
        <div className="flex divide-x divide-gray-200">
          <div className="p-5 text-left">
            <p className="text-sm font-medium text-gray-900 whitespace-nowrap">Accounts</p>
            <p className="text-[22px] font-medium text-gray-900 mt-1 leading-7">354</p>
          </div>
          <div className="p-5 text-left">
            <p className="text-sm font-medium text-gray-900 whitespace-nowrap">Active (last 30 days)</p>
            <p className="text-[22px] font-medium text-gray-900 mt-1 leading-7">32</p>
          </div>
          <div className="p-5 text-left">
            <p className="text-sm font-medium text-gray-900 whitespace-nowrap">App owners</p>
            <p className="text-[22px] font-medium text-gray-900 mt-1 leading-7">251</p>
          </div>
        </div>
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
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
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
                <th scope="col" className="px-6 py-3 text-left text-sm font-medium text-gray-500 uppercase tracking-wider">User name</th>
                <th scope="col" className="px-6 py-3 text-left text-sm font-medium text-gray-500 uppercase tracking-wider">Auth provider</th>
                <th scope="col" className="px-6 py-3 text-left text-sm font-medium text-gray-500 uppercase tracking-wider">Team</th>
                <th scope="col" className="px-6 py-3 text-left text-sm font-medium text-gray-500 uppercase tracking-wider">App role</th>
                <th scope="col" className="px-6 py-3 text-left text-sm font-medium text-gray-500 uppercase tracking-wider">Apps owned</th>
                <th scope="col" className="px-6 py-3 text-left text-sm font-medium text-gray-500 uppercase tracking-wider">Apps used</th>
                <th scope="col" className="px-6 py-3 text-left text-sm font-medium text-gray-500 uppercase tracking-wider">Last active</th>
                <th scope="col" className="px-6 py-3 text-left text-sm font-medium text-gray-500 uppercase tracking-wider">
                  <div className="flex items-center">
                    Team/org role
                    <SortIcon className="ml-1 w-4 h-4" />
                  </div>
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredAccounts.map((account: Account) => (
                <tr key={account.id}>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-blue-600 hover:underline cursor-pointer">{account.userName}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{account.authProvider}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{account.team}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    <span className="px-2 inline-flex text-sm leading-5 font-semibold rounded-full bg-gray-100 text-gray-800">
                      {account.appRole}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{account.appsOwned}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{account.appsUsed}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{account.lastActive}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <RoleDropdown account={account} onRoleChange={handleRoleChange} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filteredAccounts.length === 0 && searchQuery && (
            <div className="text-center py-12">
              <p className="text-gray-500">No results</p>
              <button
                onClick={() => setSearchQuery('')}
                className="mt-2 text-blue-600 hover:underline text-sm font-medium"
              >
                Clear
              </button>
            </div>
          )}
        </div>
      </div>
      <Snackbar message={snackbar.message} isVisible={snackbar.isVisible} />
    </div>
  );
};

export default Accounts;