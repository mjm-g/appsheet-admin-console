import type { Account, App } from './types';

export const accountsData: Account[] = [
  { id: '1', userName: 'peter@appsheet.com', authProvider: 'Google', team: 'AppSheet Workspace Team', appRole: 'Owner', appsOwned: 364, appsUsed: 0, lastActive: 'Jun 12, 2025', teamOrgRole: 'Org Admin' },
  { id: '2', userName: 'shawn@appsheet.com', authProvider: 'Google', team: 'AppSheet Workspace Team', appRole: 'Owner', appsOwned: 34, appsUsed: 6, lastActive: 'Jul 28, 2025', teamOrgRole: 'Org Admin' },
  { id: '3', userName: 'hughes@appsheet.com', authProvider: 'Google', team: 'AppSheet Workspace Team', appRole: 'Owner', appsOwned: 62, appsUsed: 3, lastActive: 'Jul 30, 2025', teamOrgRole: 'Org Admin' },
  { id: '4', userName: 'gmoothart@appsheet.com', authProvider: 'Google', team: 'AppSheet Workspace Team', appRole: 'Owner', appsOwned: 263, appsUsed: 0, lastActive: 'May 15, 2025', teamOrgRole: 'Org Admin' },
  { id: '5', userName: 'mossm@appsheet.com', authProvider: 'Google', team: 'AppSheet Workspace Team', appRole: 'Owner', appsOwned: 135, appsUsed: 6, lastActive: 'Jul 21, 2025', teamOrgRole: 'Org Admin' },
  { id: '6', userName: 'isdal@appsheet.com', authProvider: 'Google', team: 'AppSheet Workspace Team', appRole: 'Owner', appsOwned: 21, appsUsed: 0, lastActive: 'Apr 26, 2025', teamOrgRole: 'Org Admin' },
  { id: '7', userName: 'macastan@appsheet.com', authProvider: 'Google', team: 'AppSheet Workspace Team', appRole: 'Owner', appsOwned: 465, appsUsed: 0, lastActive: 'Jun 23, 2025', teamOrgRole: 'Org Admin' },
  { id: '8', userName: 'lultb@appsheet.com', authProvider: 'Google', team: 'AppSheet Workspace Team', appRole: 'Owner', appsOwned: 56, appsUsed: 0, lastActive: 'No usage last 30 days', teamOrgRole: 'Org Admin' },
  { id: '9', userName: 'aneeshangar@appsheet.com', authProvider: 'Google', team: 'AppSheet Workspace Team', appRole: 'Owner', appsOwned: 61, appsUsed: 1, lastActive: 'Jul 1, 2025', teamOrgRole: 'Org Admin' },
];

export const appsData: App[] = [
    { id: '1', appName: 'WA Agritourism', owner: 'appsheetsamples@gmail.com', ownerTeam: 'Team at 1track.com', users: 2363, status: 'deployed', licenseRequired: 'Enterprise Plus', lastModified: 'May 6, 2016' },
    { id: '2', appName: 'Sales Reporting', owner: 'appsheetsamples@gmail.com', ownerTeam: 'Team at 1track.com', users: 697, status: 'deployed', licenseRequired: 'Enterprise Plus', lastModified: 'Dec 22, 2020' },
    { id: '3', appName: 'Inventory Management', owner: 'chris@appsheet.com', ownerTeam: 'AppSheet Workspace Team', users: 604, status: 'deployed', licenseRequired: 'Enterprise Plus', lastModified: 'Feb 5, 2021' },
    { id: '4', appName: 'Enum vs EnumList', owner: 'appsheetsamples@gmail.com', ownerTeam: 'Team at 1track.com', users: 419, status: 'deployed', licenseRequired: 'Enterprise Plus', lastModified: 'Nov 20, 2017' },
    { id: '5', appName: 'Interactive Dashboard', owner: 'appsheetsamples@gmail.com', ownerTeam: 'Team at 1track.com', users: 411, status: 'deployed', licenseRequired: 'Enterprise Plus', lastModified: 'Oct 9, 2019' },
    { id: '6', appName: 'Images in sheets', owner: 'appsheetsamples@gmail.com', ownerTeam: 'Team at 1track.com', users: 403, status: 'deployed', licenseRequired: 'Enterprise Plus', lastModified: 'Dec 6, 2024' },
    { id: '7', appName: 'Barcode Sample App', owner: 'demos@appsheet.com', ownerTeam: 'AppSheet Workspace Team', users: 324, status: 'deployed', licenseRequired: 'Enterprise Plus', lastModified: 'Oct 24, 2019' },
    { id: '8', appName: 'Order Capture How-to', owner: 'appsheetsamples@gmail.com', ownerTeam: 'Team at 1track.com', users: 324, status: 'deployed', licenseRequired: 'Enterprise Plus', lastModified: 'Nov 5, 2021' },
    { id: '9', appName: 'PDF Generator', owner: 'hayden@appsheet.com', ownerTeam: 'AppSheet Workspace Team', users: 315, status: 'deployed', licenseRequired: 'Enterprise Plus', lastModified: 'Nov 3, 2020' },
];