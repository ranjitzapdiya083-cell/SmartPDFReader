import {createMMKV} from 'react-native-mmkv';

export const storage = createMMKV({id: 'smart-pdf-storage'});

export const mmkvStorage = {
  getString: (key: string) => storage.getString(key),
  setString: (key: string, value: string) => storage.set(key, value),
  getNumber: (key: string) => storage.getNumber(key),
  setNumber: (key: string, value: number) => storage.set(key, value),
  getBoolean: (key: string) => storage.getBoolean(key),
  setBoolean: (key: string, value: boolean) => storage.set(key, value),
  getObject: <T>(key: string): T | undefined => {
    const value = storage.getString(key);
    if (value) { try { return JSON.parse(value) as T; } catch { return undefined; } }
    return undefined;
  },
  setObject: <T>(key: string, value: T) => storage.set(key, JSON.stringify(value)),
  delete: (key: string) => storage.delete(key),
  clearAll: () => storage.clearAll(),
};