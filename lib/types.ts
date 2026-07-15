export type PlatformCategory = 'social' | 'email' | 'cloud' | 'finance' | 'other';

export interface Platform {
  id: string;
  name: string;
  icon: string; // emoji or URL
  category: PlatformCategory;
  webSessionUrl: string | null;
  inAppSteps: string[];
  notes: string;
  isTracked: boolean;
  lastCheckedAt: string | null; // ISO date string
}

export interface AppData {
  platforms: Platform[];
  version: string;
}

export const APP_VERSION = '1.0.0';
export const STORAGE_KEY = 'security-dashboard-data';
export const STALE_THRESHOLD_DAYS = 90;
