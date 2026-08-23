import { ScrollView, StyleSheet, Text, View, useWindowDimensions } from 'react-native';

import { AppColors } from '@/constants/theme';
import { useApp } from '@/context/app-context';

export default function StatsScreen() {
    const { sessions, theme } = useApp();
    const { width } = useWindowDimensions();
    const isTablet = width >= 768;
    const c = AppColors[theme];

    const totalWork = sessions.filter((s) => s.type === 'work');
    const totalMinutes = totalWork.reduce((acc, s) => acc + s.duration, 0);
    const totalHours = Math.floor(totalMinutes / 60);
    const remainingMinutes = totalMinutes % 60;

    const groupedByDate = sessions.reduce((acc: Record<string, typeof sessions>, s) => {
        if (!acc[s.date]) acc[s.date] = [];
        acc[s.date].push(s);
        return acc;
    }, {});

    return (
        <View style={[styles.container, { backgroundColor: c.bg }]}>
            <View style={[styles.content, { maxWidth: isTablet ? 640 : '100%', alignSelf: 'center', width: '100%' }]}>
                <View style={styles.statsRow}>
                    <View style={[styles.statCard, { backgroundColor: c.card, borderColor: c.border }]}>
                        <Text style={[styles.statVal, { color: c.accent }]}>{totalWork.length}</Text>
                        <Text style={[styles.statLbl, { color: c.muted }]}>Toplam Seans</Text>
                    </View>
                    <View style={[styles.statCard, { backgroundColor: c.card, borderColor: c.border }]}>
                        <Text style={[styles.statVal, { color: c.accent }]}>{totalHours}s {remainingMinutes}dk</Text>
                        <Text style={[styles.statLbl, { color: c.muted }]}>Çalışma Süresi</Text>
                    </View>
                </View>

                <Text style={[styles.sectionTitle, { color: c.text }]}>Geçmiş</Text>

                <ScrollView showsVerticalScrollIndicator={false}>
                    {Object.keys(groupedByDate).reverse().map((date) => (
                        <View key={date} style={[styles.dateGroup, { backgroundColor: c.card, borderColor: c.border }]}>
                            <Text style={[styles.dateLabel, { color: c.accent }]}>{date}</Text>
                            {groupedByDate[date].map((s, i) => (
                                <View key={i} style={styles.sessionRow}>
                                    <Text style={{ color: s.type === 'work' ? '#8b7fe8' : '#1D9E75', fontSize: 13 }}>
                                        {s.type === 'work' ? '💪 Çalışma' : s.type === 'short' ? '☕ Kısa Mola' : '😴 Uzun Mola'}
                                    </Text>
                                    <Text style={[styles.sessionDur, { color: c.muted }]}>{s.duration} dk</Text>
                                </View>
                            ))}
                        </View>
                    ))}
                    {sessions.length === 0 && (
                        <Text style={[styles.emptyText, { color: c.muted }]}>Henüz tamamlanan seans yok!</Text>
                    )}
                </ScrollView>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, padding: 24 },
    content: { flex: 1 },
    statsRow: { flexDirection: 'row', gap: 12, marginTop: 8, marginBottom: 24 },
    statCard: { flex: 1, borderRadius: 16, padding: 16, alignItems: 'center', borderWidth: 1 },
    statVal: { fontSize: 22, fontWeight: '700', marginBottom: 4 },
    statLbl: { fontSize: 12 },
    sectionTitle: { fontSize: 18, fontWeight: '600', marginBottom: 12 },
    dateGroup: { borderRadius: 16, padding: 16, marginBottom: 12, borderWidth: 1 },
    dateLabel: { fontSize: 14, fontWeight: '600', marginBottom: 8 },
    sessionRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 4 },
    sessionDur: { fontSize: 13 },
    emptyText: { textAlign: 'center', marginTop: 40, fontSize: 15 },
});
