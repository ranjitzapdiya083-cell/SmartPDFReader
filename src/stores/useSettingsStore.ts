import {create} from 'zustand';
import {persist, createJSONStorage} from 'zustand/middleware';
import {mmkvStorage} from '../services/storage/MMKVService';

export type FontSize = 'small' | 'medium' | 'large' | 'extra-large';
export type Language = 'en' | 'es' | 'fr' | 'de' | 'zh' | 'ja';
export type ReadingMode = 'normal' | 'sepia' | 'night';

interface SettingsState {
  fontSize: FontSize; readingMode: ReadingMode; language: Language;
  appLockEnabled: boolean; biometricEnabled: boolean;
  googleDriveConnected: boolean; oneDriveConnected: boolean; dropboxConnected: boolean; autoSync: boolean;
  autoEdgeDetection: boolean; autoCrop: boolean; highQualityScan: boolean;
  notificationsEnabled: boolean;
  setFontSize: (size: FontSize) => void; setReadingMode: (mode: ReadingMode) => void;
  setLanguage: (lang: Language) => void; setAppLockEnabled: (enabled: boolean) => void;
  setBiometricEnabled: (enabled: boolean) => void; setGoogleDriveConnected: (connected: boolean) => void;
  setOneDriveConnected: (connected: boolean) => void; setDropboxConnected: (connected: boolean) => void;
  setAutoSync: (enabled: boolean) => void; setAutoEdgeDetection: (enabled: boolean) => void;
  setAutoCrop: (enabled: boolean) => void; setHighQualityScan: (enabled: boolean) => void;
  setNotificationsEnabled: (enabled: boolean) => void;
}

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set) => ({
      fontSize: 'medium', readingMode: 'normal', language: 'en',
      appLockEnabled: false, biometricEnabled: false,
      googleDriveConnected: false, oneDriveConnected: false, dropboxConnected: false, autoSync: false,
      autoEdgeDetection: true, autoCrop: true, highQualityScan: true,
      notificationsEnabled: true,
      setFontSize: (size) => set({fontSize: size}),
      setReadingMode: (mode) => set({readingMode: mode}),
      setLanguage: (lang) => set({language: lang}),
      setAppLockEnabled: (enabled) => set({appLockEnabled: enabled}),
      setBiometricEnabled: (enabled) => set({biometricEnabled: enabled}),
      setGoogleDriveConnected: (connected) => set({googleDriveConnected: connected}),
      setOneDriveConnected: (connected) => set({oneDriveConnected: connected}),
      setDropboxConnected: (connected) => set({dropboxConnected: connected}),
      setAutoSync: (enabled) => set({autoSync: enabled}),
      setAutoEdgeDetection: (enabled) => set({autoEdgeDetection: enabled}),
      setAutoCrop: (enabled) => set({autoCrop: enabled}),
      setHighQualityScan: (enabled) => set({highQualityScan: enabled}),
      setNotificationsEnabled: (enabled) => set({notificationsEnabled: enabled}),
    }),
    {name: 'settings-storage', storage: createJSONStorage(() => mmkvStorage)}
  )
);