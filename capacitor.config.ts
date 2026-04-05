import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'app.lovable.resumeforge',
  appName: 'ResumeForge',
  webDir: 'dist',
  server: {
    url: 'https://527c6af4-3b69-4af2-a8ed-919bcc8ec01a.lovableproject.com?forceHideBadge=true',
    cleartext: true
  }
};

export default config;
