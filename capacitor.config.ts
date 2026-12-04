import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.leangtalk.app',
  appName: 'Leang-Talk',
  webDir: 'dist',
  android: {
    path: 'mobile/android',
  },
  server: {
    androidScheme: 'https',
    allowNavigation: ['leang-talk.onrender.com', '*.onrender.com'],
  },
  plugins: {
    SplashScreen: {
      launchShowDuration: 1800,
      launchAutoHide: true,
      backgroundColor: '#f0f9ff',
      showSpinner: false,
    },
    StatusBar: {
      style: 'DARK',
      backgroundColor: '#0284c7',
    },
  },
};

export default config;
