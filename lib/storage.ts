import { AppData, APP_VERSION, STORAGE_KEY } from './types';

/**
 * Load data from localStorage
 * Returns empty platforms array on first load
 */
export function loadData(): AppData {
  if (typeof window === 'undefined') {
    return { platforms: [], version: APP_VERSION };
  }

  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) {
      return { platforms: [], version: APP_VERSION };
    }

    const data = JSON.parse(stored) as AppData;
    return data;
  } catch (error) {
    console.error('Failed to load data from localStorage:', error);
    return { platforms: [], version: APP_VERSION };
  }
}

/**
 * Save data to localStorage
 */
export function saveData(data: AppData): void {
  if (typeof window === 'undefined') return;

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (error) {
    console.error('Failed to save data to localStorage:', error);
  }
}

/**
 * Export current data as JSON string
 */
export function exportToJSON(data: AppData): string {
  return JSON.stringify(data, null, 2);
}

/**
 * Import data from JSON string
 * Validates and returns parsed data
 */
export function importFromJSON(json: string): AppData {
  try {
    const data = JSON.parse(json) as AppData;

    // Basic validation
    if (!data.platforms || !Array.isArray(data.platforms)) {
      throw new Error('Invalid data format: platforms array is required');
    }

    // Ensure version is set
    if (!data.version) {
      data.version = APP_VERSION;
    }

    return data;
  } catch (error) {
    if (error instanceof Error) {
      throw new Error(`Failed to import data: ${error.message}`);
    }
    throw new Error('Failed to import data: Unknown error');
  }
}

/**
 * Download data as JSON file
 */
export function downloadJSON(data: AppData): void {
  const json = exportToJSON(data);
  const blob = new Blob([json], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `security-dashboard-backup-${new Date().toISOString().split('T')[0]}.json`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
