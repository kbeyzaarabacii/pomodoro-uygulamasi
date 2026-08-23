import { ScrollView, StyleSheet, Switch, Text, TextInput, TouchableOpacity, View, useWindowDimensions } from 'react-native';

import { AppColors } from '@/constants/theme';
import { useApp } from '@/context/app-context';
import { useAuth } from '@/context/auth-context';
import { showAlert } from '@/lib/alert';
import { translateAuthError } from '@/lib/firebase-errors';

export default function SettingsScreen() {
    const { theme, toggleTheme, settings, updateSettings } = useApp();
    const { signOut, deleteAccount } = useAuth();
    const { width } = useWindowDimensions();
    const isTablet = width >= 768;
    const isDark = theme === 'dark';
    const c = AppColors[theme];

    const handleDeleteAccount = () => {
        showAlert(
            'Hesabı Sil',
            'Bu işlem geri alınamaz! Emin misin?',
            [
                { text: 'İptal', style: 'cancel' },
                {
                    text: 'Sil',
                    style: 'destructive',
                    onPress: async () => {
                        try {
                            await deleteAccount();
                        } catch (e: any) {
                            showAlert('Hata', translateAuthError(e));
                        }
                    },
                },
            ]
        );
    };

    const updateDuration = (key: keyof typeof settings, val: string) => {
        const num = parseInt(val, 10);
        if (!isNaN(num) && num > 0 && num <= 60) {
            updateSettings({ ...settings, [key]: num });
        }
    };

    return (
        <ScrollView style={[styles.container, { backgroundColor: c.bg }]} contentContainerStyle={{ alignItems: 'center' }}>
            <View style={{ width: '100%', maxWidth: isTablet ? 640 : '100%' }}>
                <View style={[styles.section, { backgroundColor: c.card, borderColor: c.border }]}>
                    <Text style={[styles.sectionTitle, { color: c.text }]}>Süreler (dakika)</Text>

                    <View style={styles.row}>
                        <Text style={[styles.label, { color: c.muted }]}>Pomodoro</Text>
                        <TextInput
                            style={[styles.durationInput, { backgroundColor: c.input, color: c.text, borderColor: c.border }]}
                            value={String(settings.workDuration)}
                            onChangeText={(v) => updateDuration('workDuration', v)}
                            keyboardType="number-pad"
                            maxLength={2}
                        />
                    </View>

                    <View style={styles.row}>
                        <Text style={[styles.label, { color: c.muted }]}>Kısa Mola</Text>
                        <TextInput
                            style={[styles.durationInput, { backgroundColor: c.input, color: c.text, borderColor: c.border }]}
                            value={String(settings.shortBreak)}
                            onChangeText={(v) => updateDuration('shortBreak', v)}
                            keyboardType="number-pad"
                            maxLength={2}
                        />
                    </View>

                    <View style={styles.row}>
                        <Text style={[styles.label, { color: c.muted }]}>Uzun Mola</Text>
                        <TextInput
                            style={[styles.durationInput, { backgroundColor: c.input, color: c.text, borderColor: c.border }]}
                            value={String(settings.longBreak)}
                            onChangeText={(v) => updateDuration('longBreak', v)}
                            keyboardType="number-pad"
                            maxLength={2}
                        />
                    </View>
                </View>

                <View style={[styles.section, { backgroundColor: c.card, borderColor: c.border }]}>
                    <Text style={[styles.sectionTitle, { color: c.text }]}>Görünüm</Text>
                    <View style={styles.row}>
                        <Text style={[styles.label, { color: c.muted }]}>Karanlık Tema</Text>
                        <Switch
                            value={isDark}
                            onValueChange={toggleTheme}
                            trackColor={{ false: '#ccc', true: '#4b3fa0' }}
                            thumbColor={isDark ? '#8b7fe8' : '#fff'}
                        />
                    </View>
                </View>

                <View style={[styles.section, { backgroundColor: c.card, borderColor: c.border }]}>
                    <Text style={[styles.sectionTitle, { color: c.text }]}>Hesap</Text>
                    <TouchableOpacity style={[styles.btn, { borderColor: c.border }]} onPress={signOut}>
                        <Text style={[styles.btnText, { color: c.accent }]}>Çıkış Yap</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={[styles.btn, { borderColor: '#f87171' }]} onPress={handleDeleteAccount}>
                        <Text style={[styles.btnText, { color: '#f87171' }]}>Hesabı Sil</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, padding: 24 },
    section: { borderRadius: 16, padding: 16, marginBottom: 16, borderWidth: 1 },
    sectionTitle: { fontSize: 16, fontWeight: '600', marginBottom: 12 },
    row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 8 },
    label: { fontSize: 15 },
    durationInput: { width: 56, textAlign: 'center', padding: 8, borderRadius: 10, borderWidth: 1, fontSize: 15 },
    btn: { padding: 14, borderRadius: 12, borderWidth: 1, alignItems: 'center', marginTop: 8 },
    btnText: { fontSize: 15, fontWeight: '500' },
});
