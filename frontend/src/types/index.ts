export type OrganizationType = 'NGO' | 'Startup' | 'University' | 'Government';

export interface Coordinates {
  lat: number;
  lng: number;
}

export interface Location {
  city: string;
  state: string;
  country: string;
  coordinates: Coordinates;
}

export interface Organization {
  id: string;
  name: string;
  type: OrganizationType;
  location: Location;
  sdg_focus: number[];
  description: string;
  needs: string[];
  website?: string;
  contact_email?: string;
  logo_url?: string;
  created_at: string;
  updated_at: string;
}

export interface MatchResult {
  organization: Organization;
  match_score: number;
}

export interface DashboardStats {
  total_partnerships: number;
  active_projects: number;
  organizations: number;
  people_impacted: number;
}

export interface SDGDistribution {
  labels: string[];
  data: number[];
}

export interface OrganizationTypeDistribution {
  type: OrganizationType;
  count: number;
}

export interface PartnershipsOverTimePoint {
  month: string;
  partnerships: number;
}

export interface BlockchainTransaction {
  hash: string;
  from_address?: string;
  to_address?: string;
  value_eth?: number;
  block_number?: number;
  timestamp?: string;
  explorer_url: string;
}

export interface Partnership {
  id: string;
  partnership_id: string;
  org_a_id: string;
  org_b_id: string;
  sdg_goal: number;
  project_name: string;
  description?: string;
  status: 'Active' | 'Completed' | 'On Hold';
  blockchain_tx?: string;
  start_date?: string;
  created_at: string;
  verified: boolean;
  transaction?: BlockchainTransaction;
}
