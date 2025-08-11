import * as React from 'react';

const Icon: React.FC<React.SVGProps<SVGSVGElement> & { className?: string }> = ({ className, ...props }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    {...props}
  />
);

export const AppSheetLogo: React.FC = () => (
    <img src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAACXBIWXMAAAsTAAALEwEAmpwYAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAKeSURBVHgB7VZNbtNQEJ75tBAQhAdIm05A0h5w+AekDkgohaS0HqQDBBwIqSBxBAgIeAAp3QFJgjsQEBCQPvSce+M8M6+8dWJbPDM/M9/M/jNnZ0Rz/l1zcHBA5fN5uVwusVisSqUS6/U6e/bsqbUvtm3z9PQ08/n8V+v1+g2A3W7X4XAodgHg9/tNo9GgWq0yGAwKBoOSTqd1uVwA/v95enqanZ0dAIaHhxkaGgJAa2trmb/p7u4mFotlMBg8f/58GABMTEwwPz8fgMXFxZLfz/z8PE9PTwE4PT39p+kGg0E6nS4ajSoQCAj4eX5+VqvVMDMzk52dHeZgMLi6ujqXGgBMRkYGk8lkvwPI5XLJ5XLL5TJw9+7du2o1GhgEAgEymczvAbBYLAaDARqN5veAWCyWzWZTqVQEQgGA0WgUg8Fgs9lUKhV2u53ZbJZer0cgEADg5+fn79+/A+AnJyfs7OwAYGNjI8vlMrFYLCsri3k8nkajQafTGY1G/g9wOp1arVa/B3A6nVKpVO/3uVwuT09P8/b2BiAxiMPhkM/n2dzclIuLi2R/PwxA/gBCoZDP52tpaSEajeZyubRaLRqNBgqFApvNhkgkQqlUotfr9Xq9GIZBIpEwmUw4nU42m81kMojH4yEIBCiVSrFYLPv7+18bAENDQxSDQYVCsVwuS6VSrFarUCikVCrF4/EACASCRCL5rYHBYNDb24uqqtBut2u1WjQazR8gSRaLRbvdDkVR2u/3W61WVVVV/g9gsVhUKhXb7XY0GvV6vXq9XrPZ/N+4oKAgGo3mq6urHh4e/uN6vV4ymXRzc/Mf0n+P/91/ATc222uFBCRQAAAAAElFTkSuQmCC" alt="AppSheet Logo" width="32" height="32" />
);


export const OverviewIcon: React.FC<{ className?: string }> = (props) => (
    <span className="material-symbols-outlined">auto_awesome_mosaic</span>
);
export const AccountsIcon: React.FC<{ className?: string }> = (props) => (
    <span className="material-symbols-outlined">people</span>
);
export const ReportsIcon: React.FC<{ className?: string }> = (props) => (
    <span className="material-symbols-outlined">assessment</span>
);
export const AppsIcon: React.FC<{ className?: string }> = (props) => (
    <span className="material-symbols-outlined">apps</span>
);
export const LicensesIcon: React.FC<{ className?: string }> = (props) => (
    <span className="material-symbols-outlined">key</span>
);
export const PoliciesIcon: React.FC<{ className?: string }> = (props) => (
    <span className="material-symbols-outlined">shield</span>
);
export const SettingsIcon: React.FC<{ className?: string }> = (props) => (
    <span className="material-symbols-outlined">settings</span>
);
export const SendFeedbackIcon: React.FC<{ className?: string }> = (props) => (
    <span className="material-symbols-outlined">feedback</span>
);
export const GoogleAdminConsoleIcon: React.FC<{ className?: string }> = (props) => (
    <span className="material-symbols-outlined">manage_accounts</span>
);

export const ExternalLinkIcon: React.FC<{ className?: string }> = (props) => (
  <Icon {...props}>
    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
    <polyline points="15 3 21 3 21 9"></polyline>
    <line x1="10" y1="14" x2="21" y2="3"></line>
  </Icon>
);

export const ChevronDownIcon: React.FC<{ className?: string }> = (props) => (
  <Icon {...props}>
    <path d="m6 9 6 6 6-6"/>
  </Icon>
);

export const ChevronRightIcon: React.FC<{ className?: string }> = (props) => (
  <Icon {...props}>
    <path d="m9 18 6-6-6-6"/>
  </Icon>
);

export const GeminiIcon: React.FC<{ className?: string }> = (props) => (
    <span className="material-symbols-outlined">auto_awesome</span>
);

export const RefreshIcon: React.FC<{ className?: string }> = (props) => (
  <Icon {...props}>
    <path d="M21 12a9 9 0 1 1-6.219-8.56"/>
  </Icon>
);

export const SearchIcon: React.FC<{ className?: string }> = (props) => (
  <Icon className="text-gray-400" {...props}>
    <circle cx="11" cy="11" r="8"></circle>
    <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
  </Icon>
);

export const FilterIcon: React.FC<{ className?: string }> = (props) => (
  <Icon {...props}>
    <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"></polygon>
  </Icon>
);

export const MoreIcon: React.FC<{ className?: string }> = (props) => (
  <Icon {...props}>
    <circle cx="12" cy="12" r="1"></circle>
    <circle cx="19" cy="12" r="1"></circle>
    <circle cx="5" cy="12" r="1"></circle>
  </Icon>
);

export const SortIcon: React.FC<{ className?: string }> = (props) => (
  <Icon {...props}>
    <path d="M8 3v18l-3-3m-1 3 3 3 3-3"/>
    <path d="M16 21V3l3 3m1-3-3-3-3 3"/>
  </Icon>
);

export const CheckCircleIcon: React.FC<{ className?: string }> = (props) => (
    <span className="material-symbols-outlined text-green-600">check_circle</span>
);

export const LockIcon: React.FC<{ className?: string }> = (props) => (
    <span className="material-symbols-outlined text-gray-500">lock</span>
);

export const AppPlaceholderIcon: React.FC<{ className?: string }> = (props) => (
    <div className="w-8 h-8 bg-gray-200 rounded flex items-center justify-center">
        <span className="material-symbols-outlined text-gray-500">apps</span>
    </div>
);

export const GoogleIcon: React.FC<{ className?: string }> = (props) => (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
        <path d="M19.6 10.2041C19.6 9.50816 19.536 8.83673 19.424 8.18776H10V11.9633H15.424C15.2 13.2408 14.464 14.3306 13.336 15.0265V17.5347H16.896C18.648 15.9347 19.6 13.2898 19.6 10.2041Z" fill="#4285F4"/>
        <path d="M10 19.8C12.688 19.8 14.968 18.9102 16.52 17.5347L13.336 15.0265C12.448 15.6245 11.328 16 10 16C7.544 16 5.456 14.4 4.64 12.1878H1.2V14.7714C2.784 17.7633 6.136 19.8 10 19.8Z" fill="#34A853"/>
        <path d="M4.64 12.1878C4.448 11.5898 4.336 10.9592 4.336 10.3C4.336 9.64082 4.448 9.0102 4.64 8.41224V5.82857H1.2C0.423999 7.23673 0 8.70612 0 10.3C0 11.8939 0.423999 13.3633 1.2 14.7714L4.64 12.1878Z" fill="#FBBC05"/>
        <path d="M10 4.6C11.448 4.6 12.72 5.10204 13.72 6.05306L16.584 3.19592C14.96 1.58776 12.68 0.6 10 0.6C6.136 0.6 2.784 2.63673 1.2 5.82857L4.64 8.41224C5.456 6.2 7.544 4.6 10 4.6Z" fill="#EA4335"/>
    </svg>
);