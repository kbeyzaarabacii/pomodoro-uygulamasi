import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';

type Theme = 'dark' | 'light';

export type Session = {
    date: string;
    duration: number;
    type: 'work' | 'short' | 'long';
};

export type Settings = {
    workDuration: number;
    shortBreak: number;
    longBreak: number;
};

type AppContextType = {
    ready: boolean;
    theme: Theme;
    toggleTheme: () => void;
    sessions: Session[];
    addSession: (s: Session) => void;
    settings: Settings;
    updateSettings: (s: Settings) => void;
};

const defaultSettings: Settings = {
    workDuration: 25,
    shortBreak: 5,
    longBreak: 15,
};

const AppContext = createContext<AppContextType>({} as AppContextType);

export function AppProvider({ children }: { children: ReactNode }) {
    const [ready, setReady] = useState(false);
    const [theme, setTheme] = useState<Theme>('dark');
    const [sessions, setSessions] = useState<Session[]>([]);
    const [settings, setSettings] = useState<Settings>(defaultSettings);

    useEffect(() => {
        const load = async () => {
            try {
                const [t, s, st] = await Promise.all([
                    AsyncStorage.getItem('theme'),
                    AsyncStorage.getItem('sessions'),
                    AsyncStorage.getItem('settings'),
                ]);
                if (t) setTheme(t as Theme);
                if (s) setSessions(JSON.parse(s));
                if (st) setSettings(JSON.parse(st));
            } finally {
                setReady(true);
            }
        };
        load();
    }, []);

    const toggleTheme = async () => {
        const next = theme === 'dark' ? 'light' : 'dark';
        setTheme(next);
        await AsyncStorage.setItem('theme', next);
    };

    const addSession = async (s: Session) => {
        const next = [...sessions, s];
        setSessions(next);
        await AsyncStorage.setItem('sessions', JSON.stringify(next));
    };

    const updateSettings = async (s: Settings) => {
        setSettings(s);
        await AsyncStorage.setItem('settings', JSON.stringify(s));
    };

    return (
        <AppContext.Provider
            value={{
                ready,
                theme,
                toggleTheme,
                sessions,
                addSession,
                settings,
                updateSettings,
            }}>
            {children}
        </AppContext.Provider>
    );
}

export const useApp = () => useContext(AppContext);
