// src/utils/userStorage.ts
import AsyncStorage from '@react-native-async-storage/async-storage';

const USER_KEY = '@app_userinfo';

export const saveUserInfo = async (user: any): Promise<void> => {
  try {
    const serialized = JSON.stringify(user);
    await AsyncStorage.setItem(USER_KEY, serialized);
  } catch (err) {
    console.warn('saveUserInfo error', err);
  }
};

export const loadUserInfo = async (): Promise<any | null> => {
  try {
    const str = await AsyncStorage.getItem(USER_KEY);
    if (!str) return null;
    return JSON.parse(str) as any;
  } catch (err) {
    console.warn('loadUserInfo error', err);
    return null;
  }
};

export const clearUserInfo = async (): Promise<void> => {
  try {
    await AsyncStorage.removeItem(USER_KEY);
  } catch (err) {
    console.warn('clearUserInfo error', err);
  }
};
