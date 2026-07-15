# 🔐 Account Security Dashboard

A personal, self-hosted dashboard to manage and monitor your platform sessions in one place. Quickly access each platform's native "log out this device" page when you need to secure your accounts.

## 🎯 Purpose

If your phone is lost or stolen, open this dashboard on your laptop or iPad and quickly navigate to each platform's session management page to sign out the lost device. This is a launcher and checklist tool, not an integration - it never stores passwords or logs into platforms on your behalf.

## ✨ Features

- **Platform Management**: Track multiple platforms (Instagram, Google, Snapchat, etc.)
- **Quick Access**: Direct deep links to each platform's official session management page
- **In-App Instructions**: Step-by-step guides for managing sessions in mobile apps
- **Panic Mode**: Focused workflow to walk through all platforms when you've lost a device
- **Stale Detection**: Alerts for platforms not checked in 90+ days
- **Data Export/Import**: Backup and restore your data as JSON
- **Dark Mode**: Calm, security-focused design with dark theme
- **No Backend**: All data stored locally in your browser's localStorage
- **Privacy First**: No passwords, no OAuth, no third-party API calls

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ and npm

### Installation

1. Install dependencies:
   ```bash
   npm install
   ```

2. Run the development server:
   ```bash
   npm run dev
   ```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

That's it! No API keys or configuration needed.

## 📖 Usage Guide

### Adding Your First Platform

1. Click "Add Platform" on the dashboard
2. Choose from the preset list (Instagram, Google, etc.) or create a custom platform
3. The platform card will appear on your dashboard

### Managing Sessions

Each platform card shows:
- Platform name, icon, and category
- Direct link to the official session management page
- In-app steps for mobile devices
- Last checked timestamp
- Stale warning (if not checked in 90+ days)

Click "Open sign-out page" to launch the platform's official page in a new tab.

### Panic Mode (Lost Device)

1. Click "I Lost a Device" on the dashboard
2. Follow the step-by-step walkthrough for each platform
3. Track your progress with the completion bar
4. Mark each platform as complete after signing out

**Pro tip**: Changing your password on any platform force-signs out all devices.

### Data Backup

- **Export**: Download your data as a JSON file
- **Import**: Restore from a previous backup
- Recommended: Export regularly and store the backup securely

## 🔧 Customization

### Updating Platform URLs

Platform URLs may change over time. To update:

1. Click the edit icon on any platform card
2. Update the "Web Session URL" field
3. Save changes

Or edit `lib/platforms.config.ts` directly to update seed data.

### Adding Custom Platforms

1. Click "Add Platform"
2. Select "Create Custom"
3. Fill in:
   - Name
   - Icon (emoji)
   - Category
   - Web session URL (optional)
   - In-app steps
   - Notes

## 📦 Project Structure

```
security-dashboard/
├── app/
│   ├── layout.tsx          # Root layout with dark mode
│   ├── page.tsx            # Main dashboard
│   ├── panic/
│   │   └── page.tsx        # Panic mode flow
│   └── globals.css         # Global styles
├── components/
│   ├── PlatformCard.tsx    # Platform display card
│   ├── PlatformModal.tsx   # Add/edit platform modal
│   └── ExportImport.tsx    # Data backup controls
├── lib/
│   ├── types.ts            # TypeScript interfaces
│   ├── storage.ts          # localStorage utilities
│   └── platforms.config.ts # Seed platform data
└── package.json
```

## 🛡️ Security & Privacy

**What this app NEVER does:**
- ❌ Store or handle platform passwords
- ❌ Log into platforms on your behalf
- ❌ Call private or unofficial platform APIs
- ❌ Send data to external servers
- ❌ Track analytics or telemetry

**What this app does:**
- ✅ Store your platform list in browser localStorage only
- ✅ Provide deep links to official platform pages
- ✅ Help you remember to audit your sessions
- ✅ Keep everything local and under your control

## 🌐 Platform Coverage

Pre-configured platforms (all URLs verified as of 2024):

- Instagram
- Facebook
- Snapchat
- X (Twitter)
- TikTok
- Google
- Microsoft
- Apple
- LinkedIn
- Spotify
- Reddit

**Note**: Platform URLs and interfaces change frequently. Verify links are current before relying on them.

## 🔄 Data Persistence

- Data is stored in your browser's localStorage
- Survives page refreshes and browser restarts
- Tied to the domain (localhost:3000 or your deployment URL)
- Export regularly to avoid data loss if you clear browser data

## 📱 Mobile-Friendly

The dashboard is fully responsive and works well on:
- Desktop browsers
- Tablets (iPad, etc.)
- Mobile phones

Panic mode is optimized for the scenario where your phone is lost and you're using a tablet or someone else's device.

## 🚢 Production Deployment

To build for production:

```bash
npm run build
npm start
```

Or deploy to Vercel, Netlify, or any static hosting service.

## ⚖️ License

This is a personal tool. Use and modify as needed for your own security management.

## 🤝 Contributing

Found a broken URL or want to add a platform? Edit `lib/platforms.config.ts` and add:
- Platform name and icon
- Official session management URL
- In-app navigation steps
- Any relevant notes

## 📝 Notes

- This tool aggregates links; it doesn't integrate with platforms
- URLs may become outdated as platforms update their interfaces
- Not affiliated with any of the listed platforms
- For personal, single-user use only

## 🆘 Troubleshooting

**Dashboard is empty after refresh**
- Check if browser localStorage is enabled
- Look for browser console errors
- Try exporting and re-importing your data

**Platform URL doesn't work**
- Verify the URL is still correct (platforms change their pages)
- Edit the platform and update the URL
- Check the platform's help documentation for the current URL

**Data lost after closing browser**
- Export your data regularly as a backup
- Check if you're in private/incognito mode (localStorage clears on close)

---

Stay secure! 🔒
