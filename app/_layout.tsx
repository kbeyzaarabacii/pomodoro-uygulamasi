import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import 'react-native-reanimated';

import { AppProvider, useApp } from '@/context/app-context';
import { AuthProvider, useAuth } from '@/context/auth-context';
import { configureNotificationHandler } from '@/lib/notifications';

SplashScreen.preventAutoHideAsync().catch(() => {});
configureNotificationHandler();

export const unstable_settings = {
    anchor: '(drawer)',
};

function RootNavigator() {
    const { user, initializing } = useAuth();
    const { theme, ready } = useApp();
    const appReady = !initializing && ready;

    useEffect(() => {
        if (appReady) SplashScreen.hideAsync();
    }, [appReady]);

    if (!appReady) return null;

    return (
        <ThemeProvider value={theme === 'dark' ? DarkTheme : DefaultTheme}>
            <Stack>
                <Stack.Protected guard={!user}>
                    <Stack.Screen name="sign-in" options={{ headerShown: false }} />
                </Stack.Protected>
                <Stack.Protected guard={!!user}>
                    <Stack.Screen name="(drawer)" options={{ headerShown: false }} />
                </Stack.Protected>
            </Stack>
            <StatusBar style="auto" />
        </ThemeProvider>
    );
}

export default function RootLayout() {
    return (
        <GestureHandlerRootView style={{ flex: 1 }}>
            <AuthProvider>
                <AppProvider>
                    <RootNavigator />
                </AppProvider>
            </AuthProvider>
        </GestureHandlerRootView>
    );
}
