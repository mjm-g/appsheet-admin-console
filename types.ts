export type TeamOrgRole = 'Member' | 'Admin' | 'Root' | 'Org Admin';

export interface Account {
  id: string;
  userName: string;
  authProvider: 'Google';
  team: string;
  appRole: 'Owner';
  appsOwned: number;
  appsUsed: number;
  lastActive: string;
  teamOrgRole: TeamOrgRole;
}

export interface App {
  id: string;
  appName: string;
  owner: string;
  ownerTeam: string;
  users: number;
  status: 'deployed' | 'prototype';
  licenseRequired: 'Enterprise Plus' | 'Core';
  lastModified: string;
}