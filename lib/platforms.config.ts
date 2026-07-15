import { Platform } from './types';

/**
 * IMPORTANT: These URLs and in-app paths may change as platforms update their interfaces.
 * Please verify the links are current before relying on them.
 * You can edit these directly in the UI after adding a platform to your dashboard.
 */

export const DEFAULT_PLATFORMS: Platform[] = [
  {
    id: 'instagram',
    name: 'Instagram',
    icon: '📷',
    category: 'social',
    webSessionUrl: 'https://accountscenter.instagram.com/',
    inAppSteps: [
      'Tap your profile picture (bottom right)',
      'Tap the menu icon (three lines, top right)',
      'Tap "Accounts Center"',
      'Tap "Password & security"',
      'Tap "Where you\'re logged in"',
      'Select device and tap "Log out"'
    ],
    notes: 'Navigate to Password & security → Where you\'re logged in',
    isTracked: false,
    lastCheckedAt: null
  },
  {
    id: 'facebook',
    name: 'Facebook',
    icon: '👤',
    category: 'social',
    webSessionUrl: 'https://accountscenter.facebook.com/',
    inAppSteps: [
      'Tap the menu icon (three lines)',
      'Tap "Settings & Privacy" → "Settings"',
      'Tap "Accounts Center"',
      'Tap "Password & security"',
      'Tap "Where you\'re logged in"',
      'Select device and tap "Log out"'
    ],
    notes: 'Navigate to Password & security → Where you\'re logged in',
    isTracked: false,
    lastCheckedAt: null
  },
  {
    id: 'snapchat',
    name: 'Snapchat',
    icon: '👻',
    category: 'social',
    webSessionUrl: 'https://accounts.snapchat.com/',
    inAppSteps: [
      'Tap your profile/Bitmoji (top left)',
      'Tap the settings icon ⚙️ (top right)',
      'Scroll down to "Account Actions"',
      'Tap "Session Management"',
      'Review and remove unwanted sessions'
    ],
    notes: 'Settings → Session Management',
    isTracked: false,
    lastCheckedAt: null
  },
  {
    id: 'twitter',
    name: 'X (Twitter)',
    icon: '𝕏',
    category: 'social',
    webSessionUrl: 'https://x.com/settings/sessions',
    inAppSteps: [
      'Tap your profile icon',
      'Tap "Settings and privacy"',
      'Tap "Security and account access"',
      'Tap "Apps and sessions"',
      'Tap "Connected sessions"',
      'Select session and revoke access'
    ],
    notes: 'Direct link to active sessions',
    isTracked: false,
    lastCheckedAt: null
  },
  {
    id: 'tiktok',
    name: 'TikTok',
    icon: '🎵',
    category: 'social',
    webSessionUrl: null,
    inAppSteps: [
      'Tap "Profile" (bottom right)',
      'Tap the menu icon (three lines, top right)',
      'Tap "Settings and privacy"',
      'Tap "Security"',
      'Tap "Manage devices"',
      'Review and remove unwanted devices'
    ],
    notes: 'No direct web link available. Use app: Profile → Menu → Settings & privacy → Security → Manage devices',
    isTracked: false,
    lastCheckedAt: null
  },
  {
    id: 'google',
    name: 'Google',
    icon: '🔍',
    category: 'email',
    webSessionUrl: 'https://myaccount.google.com/device-activity',
    inAppSteps: [
      'Open Google app or myaccount.google.com',
      'Tap your profile picture',
      'Tap "Manage your Google Account"',
      'Tap "Security"',
      'Scroll to "Your devices"',
      'Review and remove devices'
    ],
    notes: 'Shows all devices with Google account access',
    isTracked: false,
    lastCheckedAt: null
  },
  {
    id: 'microsoft',
    name: 'Microsoft',
    icon: '🪟',
    category: 'email',
    webSessionUrl: 'https://account.microsoft.com/devices',
    inAppSteps: [
      'Open account.microsoft.com',
      'Sign in',
      'Navigate to "Devices"',
      'Select device',
      'Click "Remove device" or "Sign out"'
    ],
    notes: 'Manage all Microsoft-connected devices',
    isTracked: false,
    lastCheckedAt: null
  },
  {
    id: 'apple',
    name: 'Apple',
    icon: '',
    category: 'cloud',
    webSessionUrl: 'https://appleid.apple.com/',
    inAppSteps: [
      'Open Settings app',
      'Tap your name at the top',
      'Scroll down to see device list',
      'Tap a device',
      'Tap "Remove from Account"'
    ],
    notes: 'Sign in → Sign in & Security → Devices',
    isTracked: false,
    lastCheckedAt: null
  },
  {
    id: 'linkedin',
    name: 'LinkedIn',
    icon: '💼',
    category: 'social',
    webSessionUrl: 'https://www.linkedin.com/psettings/sessions',
    inAppSteps: [
      'Tap your profile icon',
      'Tap "Settings"',
      'Tap "Account preferences"',
      'Tap "Active sessions"',
      'Review and sign out of sessions'
    ],
    notes: 'Direct link to active sessions management',
    isTracked: false,
    lastCheckedAt: null
  },
  {
    id: 'spotify',
    name: 'Spotify',
    icon: '🎧',
    category: 'other',
    webSessionUrl: 'https://www.spotify.com/account/overview/',
    inAppSteps: [
      'Open spotify.com/account on browser',
      'Sign in',
      'Scroll to "Sign out everywhere"',
      'Click the button to log out all devices'
    ],
    notes: 'Nuclear option: "Sign out everywhere" button signs out all devices at once',
    isTracked: false,
    lastCheckedAt: null
  },
  {
    id: 'reddit',
    name: 'Reddit',
    icon: '🤖',
    category: 'social',
    webSessionUrl: 'https://www.reddit.com/settings/account',
    inAppSteps: [
      'Tap your profile icon',
      'Tap "Settings"',
      'Tap your username at the top',
      'Tap "Account settings"',
      'Scroll to find active sessions',
      'Review and revoke access'
    ],
    notes: 'Account settings page for session management',
    isTracked: false,
    lastCheckedAt: null
  }
];
