import AsyncStorage from '@react-native-async-storage/async-storage';
import { getApp, getApps, initializeApp } from 'firebase/app';
import { Auth, getAuth, getReactNativePersistence, initializeAuth } from 'firebase/auth';
import { Platform } from 'react-native';

const firebaseConfig = {
    apiKey: "AIzaSyBghlILvZQ42kgNJTqoz1V7NJ4QnUxIhyk",
    authDomain: "pomodoro-c1953.firebaseapp.com",
    projectId: "pomodoro-c1953",
    storageBucket: "pomodoro-c1953.firebasestorage.app",
    messagingSenderId: "935000785394",
    appId: "1:935000785394:web:632aa5a35f849a30a5ab6b",
};

const app = getApps().length ? getApp() : initializeApp(firebaseConfig);

let auth: Auth;
if (Platform.OS === 'web') {
    auth = getAuth(app);
} else {
    try {
        auth = initializeAuth(app, { persistence: getReactNativePersistence(AsyncStorage) });
    } catch {
        // Fast Refresh can re-run this module while auth is already initialized.
        auth = getAuth(app);
    }
}

export { auth };
