import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';

let handlerConfigured = false;

// Notifications aren't documented/supported for the web target, so every
// function here is a no-op on Platform.OS === 'web'.
export function configureNotificationHandler() {
    if (handlerConfigured || Platform.OS === 'web') return;
    handlerConfigured = true;
    Notifications.setNotificationHandler({
        handleNotification: async () => ({
            shouldPlaySound: true,
            shouldSetBadge: false,
            shouldShowBanner: true,
            shouldShowList: true,
        }),
    });
}

async function ensureNotificationPermission(): Promise<boolean> {
    if (Platform.OS === 'web') return false;
    const current = await Notifications.getPermissionsAsync();
    if (current.granted) return true;
    const requested = await Notifications.requestPermissionsAsync();
    return requested.granted;
}

export async function scheduleCompletionNotification(title: string, body: string, date: Date): Promise<string | null> {
    if (Platform.OS === 'web') return null;
    try {
        const granted = await ensureNotificationPermission();
        if (!granted) return null;
        return await Notifications.scheduleNotificationAsync({
            content: { title, body, sound: true },
            trigger: { type: Notifications.SchedulableTriggerInputTypes.DATE, date },
        });
    } catch {
        return null;
    }
}

export function cancelScheduledNotification(id: string) {
    if (Platform.OS === 'web') return;
    Notifications.cancelScheduledNotificationAsync(id).catch(() => {});
}
