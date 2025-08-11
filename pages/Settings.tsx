import * as React from 'react';
import { ExternalLinkIcon, GoogleIcon, ChevronDownIcon } from '../components/icons';

const Toggle: React.FC<{ checked: boolean; onChange: (checked: boolean) => void }> = ({ checked, onChange }) => {
  return (
    <button
      type="button"
      className={`${
        checked ? 'bg-blue-600' : 'bg-gray-200'
      } relative inline-flex flex-shrink-0 h-6 w-11 border-2 border-transparent rounded-full cursor-pointer transition-colors ease-in-out duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500`}
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
    >
      <span
        aria-hidden="true"
        className={`${
          checked ? 'translate-x-5' : 'translate-x-0'
        } pointer-events-none inline-block h-5 w-5 rounded-full bg-white shadow transform ring-0 transition ease-in-out duration-200`}
      />
    </button>
  );
};

const Settings: React.FC = () => {
  const [pooledLicensing, setPooledLicensing] = React.useState(true);
  const [blockExternal, setBlockExternal] = React.useState(true);
  const [pooledLicenseScope, setPooledLicenseScope] = React.useState('any'); // 'any' or 'group'
  const [isScopeDropdownOpen, setIsScopeDropdownOpen] = React.useState(false);
  const scopeDropdownRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (scopeDropdownRef.current && !scopeDropdownRef.current.contains(event.target as Node)) {
        setIsScopeDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <header className="mb-8">
        <h1 className="text-2xl font-medium text-gray-900">Organization Settings</h1>
      </header>
      
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-8 flex items-center">
        <span className="material-symbols-outlined text-blue-600">info</span>
        <p className="ml-3 text-sm text-gray-700">
          Manage team settings in{' '}
          <a href="#" className="font-medium text-blue-600 hover:underline inline-flex items-center">
            My Team <ExternalLinkIcon className="ml-1" />
          </a>
        </p>
      </div>

      <div className="space-y-12">
        <section>
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Licensing</h2>
          <div className="bg-white p-6 rounded-lg border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-base font-medium text-gray-900">Use pooled licensing for AppSheet Enterprise Plus</h3>
                <p className="text-sm text-gray-500 mt-1 max-w-xl">
                  Allow AppSheet Enterprise Plus licenses that have not been assigned in the Google Admin console to be automatically granted to any user or group from your primary or secondary domain on login to AppSheet.{' '}
                  <a href="#" className="text-blue-600 hover:underline inline-flex items-center">
                    Learn more <ExternalLinkIcon className="ml-1" />
                  </a>
                </p>
              </div>
              <Toggle checked={pooledLicensing} onChange={setPooledLicensing} />
            </div>

            {pooledLicensing && (
              <div className="mt-6 border-t border-gray-200 pt-6 grid grid-cols-3">
                <div className="col-span-1">
                  <h3 className="text-base font-medium text-gray-900">Pooled license granting</h3>
                  <p className="text-sm text-gray-500 mt-1">Grant a pooled license to any logged in user, or restrict to a specific user group.</p>
                </div>
                
                <div className="col-span-2 space-y-4">
                    <div ref={scopeDropdownRef}>
                        <label id="listbox-label" className="block text-sm font-medium text-gray-500">Scope</label>
                        <div className="mt-1 relative">
                            <button
                                type="button"
                                className="relative w-full max-w-xs bg-white border border-gray-300 rounded-md pl-3 pr-10 py-2 text-left cursor-default focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                                aria-haspopup="listbox"
                                aria-expanded={isScopeDropdownOpen}
                                onClick={() => setIsScopeDropdownOpen(!isScopeDropdownOpen)}
                            >
                                <span className="block truncate">
                                    {pooledLicenseScope === 'any' ? 'Grant to any app user' : 'Grant only to members of a group'}
                                </span>
                                <span className="absolute inset-y-0 right-0 flex items-center pr-2 pointer-events-none">
                                    <ChevronDownIcon className="h-5 w-5 text-gray-400" />
                                </span>
                            </button>
                            {isScopeDropdownOpen && (
                                <ul
                                    className="absolute z-10 mt-1 w-full max-w-xs bg-white shadow-lg max-h-60 rounded-md py-1 text-base ring-1 ring-black ring-opacity-5 overflow-auto focus:outline-none sm:text-sm"
                                    role="listbox"
                                >
                                    <li
                                        className="text-gray-900 hover:bg-gray-100 cursor-pointer select-none relative py-2 pl-3 pr-9"
                                        role="option"
                                        aria-selected={pooledLicenseScope === 'any'}
                                        onClick={() => { setPooledLicenseScope('any'); setIsScopeDropdownOpen(false); }}
                                    >
                                        <span className="font-normal block truncate">Grant to any app user</span>
                                    </li>
                                    <li
                                         className="text-gray-900 hover:bg-gray-100 cursor-pointer select-none relative py-2 pl-3 pr-9"
                                        role="option"
                                        aria-selected={pooledLicenseScope === 'group'}
                                        onClick={() => { setPooledLicenseScope('group'); setIsScopeDropdownOpen(false); }}
                                    >
                                        <span className="font-normal block truncate">Grant only to members of a group</span>
                                    </li>
                                </ul>
                            )}
                        </div>
                    </div>
                    
                    {pooledLicenseScope === 'group' && (
                        <div className="space-y-4">
                            <div>
                                <label htmlFor="auth-domain" className="block text-sm font-medium text-gray-500">Authentication domain</label>
                                <div className="mt-1 relative">
                                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                        <GoogleIcon className="h-5 w-5" />
                                    </div>
                                    <select
                                        id="auth-domain"
                                        name="auth-domain"
                                        className="appearance-none block w-full max-w-xs bg-white border border-gray-300 rounded-md pl-10 pr-10 py-2 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                                    >
                                        <option>google_cloud_identity-1</option>
                                    </select>
                                    <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-2 text-gray-700">
                                        <ChevronDownIcon className="h-5 w-5 text-gray-400" />
                                    </div>
                                </div>
                            </div>

                            <div>
                                <label htmlFor="group" className="block text-sm font-medium text-gray-500">Group</label>
                                <div className="mt-1 relative">
                                    <select
                                        id="group"
                                        name="group"
                                        disabled
                                        className="appearance-none block w-full max-w-xs bg-gray-100 border border-gray-300 rounded-md pl-3 pr-10 py-2 focus:outline-none sm:text-sm"
                                    >
                                        <option value=""></option>
                                    </select>
                                    <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-2 text-gray-700">
                                        <ChevronDownIcon className="h-5 w-5 text-gray-400" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
              </div>
            )}
          </div>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Security</h2>
          <div className="bg-white p-6 rounded-lg border border-gray-200">
            <div className="flex items-center justify-between">
                <div>
                    <h3 className="text-base font-medium text-gray-900">Block external users from using internal datasources (internal)</h3>
                    <p className="text-sm text-gray-500 mt-1 max-w-xl">
                    Control if users outside your organization can add org-owned datasources (with valid credentials).{' '}
                    <a href="#" className="text-blue-600 hover:underline inline-flex items-center">
                        Learn more <ExternalLinkIcon className="ml-1" />
                    </a>
                    </p>
                </div>
                <Toggle checked={blockExternal} onChange={setBlockExternal} />
            </div>
            
             <div className="mt-6 border-t border-gray-200 pt-6 grid grid-cols-3">
                <div className="col-span-1">
                    <label htmlFor="exceptions" className="block text-base font-medium text-gray-900">Allowed exceptions (domain or email address)</label>
                </div>
                <div className="col-span-2">
                    <input
                        type="text"
                        name="exceptions"
                        id="exceptions"
                        defaultValue="google.com"
                        className="mt-1 block w-full max-w-xs border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500 sm:text-sm bg-gray-50"
                    />
                </div>
             </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Settings;