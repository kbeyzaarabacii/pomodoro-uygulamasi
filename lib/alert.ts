import { Alert, Platform } from 'react-native';

type AlertButton = {
    text: string;
    onPress?: () => void;
    style?: 'default' | 'cancel' | 'destructive';
};

// react-native-web's Alert.alert() is a no-op (see node_modules/react-native-web/src/exports/Alert),
// so on web we fall back to window.alert/window.confirm to actually show something.
export function showAlert(title: string, message?: string, buttons?: AlertButton[]) {
    if (Platform.OS !== 'web') {
        Alert.alert(title, message, buttons);
        return;
    }

    const fullMessage = [title, message].filter(Boolean).join('\n\n');

    if (!buttons || buttons.length <= 1) {
        window.alert(fullMessage);
        buttons?.[0]?.onPress?.();
        return;
    }

    const confirmButton = buttons.find((b) => b.style !== 'cancel') ?? buttons[buttons.length - 1];
    const cancelButton = buttons.find((b) => b.style === 'cancel');

    if (window.confirm(fullMessage)) {
        confirmButton.onPress?.();
    } else {
        cancelButton?.onPress?.();
    }
}
