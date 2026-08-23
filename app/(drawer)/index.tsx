import * as Haptics from 'expo-haptics';
import { useCallback, useEffect, useRef, useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View, useWindowDimensions } from 'react-native';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';

import { ProgressRing } from '@/components/progress-ring';
import { AppColors } from '@/constants/theme';
import { useApp } from '@/context/app-context';
import type { Session } from '@/context/app-context';
import { showAlert } from '@/lib/alert';
import { cancelScheduledNotification, scheduleCompletionNotification } from '@/lib/notifications';

type Mode = Session['type'];

const SESSIONS_BEFORE_LONG_BREAK = 4;

const MODE_LABEL: Record<Mode, string> = {
    work: 'Odaklanma Zamanı',
    short: 'Kısa Mola',
    long: 'Uzun Mola',
};

const COMPLETION_NOTIFICATION: Record<Mode, { title: string; body: string }> = {
    work: { title: 'Pomodoro tamamlandı! 🎉', body: 'Şimdi biraz mola verme vakti.' },
    short: { title: 'Mola bitti! 💪', body: 'Odaklanmaya devam etmek için hazırsın.' },
    long: { title: 'Mola bitti! 💪', body: 'Odaklanmaya devam etmek için hazırsın.' },
};

const todayStr = () => new Date().toISOString().slice(0, 10);
const formatTime = (totalSeconds: number) => {
    const m = Math.floor(totalSeconds / 60).toString().padStart(2, '0');
    const s = Math.floor(totalSeconds % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
};

export default function PomodoroScreen() {
    const { settings, addSession, theme } = useApp();
    const { width } = useWindowDimensions();
    const isTablet = width >= 768;
    const c = AppColors[theme];

    const [mode, setMode] = useState<Mode>('work');
    const [pomodorosCompleted, setPomodorosCompleted] = useState(0);
    const [isRunning, setIsRunning] = useState(false);
    const [secondsLeft, setSecondsLeft] = useState(settings.workDuration * 60);

    const endTimeRef = useRef<number | null>(null);
    const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

    const durationForMode = useCallback(
        (m: Mode) => {
            const minutes = m === 'work' ? settings.workDuration : m === 'short' ? settings.shortBreak : settings.longBreak;
            return minutes * 60;
        },
        [settings]
    );

    useEffect(() => {
        if (!isRunning) setSecondsLeft(durationForMode(mode));
    }, [mode, durationForMode, isRunning]);

    const stopInterval = () => {
        if (intervalRef.current) {
            clearInterval(intervalRef.current);
            intervalRef.current = null;
        }
    };

    const handleComplete = useCallback(() => {
        stopInterval();
        setIsRunning(false);
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});

        const finishedMode = mode;
        const durationMin = Math.max(1, Math.round(durationForMode(finishedMode) / 60));
        addSession({ date: todayStr(), duration: durationMin, type: finishedMode });

        if (finishedMode === 'work') {
            const nextCount = pomodorosCompleted + 1;
            setPomodorosCompleted(nextCount);
            const nextMode: Mode = nextCount % SESSIONS_BEFORE_LONG_BREAK === 0 ? 'long' : 'short';
            setMode(nextMode);
            showAlert('Harika! 🎉', nextMode === 'long' ? 'Uzun bir mola hak ettin!' : 'Kısa bir mola zamanı!');
        } else {
            setMode('work');
            showAlert('Mola bitti!', 'Odaklanmaya devam etmek için hazırsın.');
        }
    }, [mode, durationForMode, addSession, pomodorosCompleted]);

    useEffect(() => {
        if (!isRunning) return;
        const endTime = Date.now() + secondsLeft * 1000;
        endTimeRef.current = endTime;

        let cancelled = false;
        let notificationId: string | null = null;
        const { title, body } = COMPLETION_NOTIFICATION[mode];
        scheduleCompletionNotification(title, body, new Date(endTime)).then((id) => {
            if (cancelled) {
                if (id) cancelScheduledNotification(id);
            } else {
                notificationId = id;
            }
        });

        intervalRef.current = setInterval(() => {
            const remaining = Math.max(0, Math.round(((endTimeRef.current ?? Date.now()) - Date.now()) / 1000));
            setSecondsLeft(remaining);
            if (remaining <= 0) {
                stopInterval();
                handleComplete();
            }
        }, 250);

        return () => {
            cancelled = true;
            stopInterval();
            if (notificationId) cancelScheduledNotification(notificationId);
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [isRunning]);

    const toggleRunning = () => {
        if (isRunning) {
            setIsRunning(false);
            return;
        }
        if (secondsLeft <= 0) setSecondsLeft(durationForMode(mode));
        setIsRunning(true);
    };

    const resetTimer = () => {
        setIsRunning(false);
        setSecondsLeft(durationForMode(mode));
    };

    const totalSeconds = durationForMode(mode);
    const progress = totalSeconds > 0 ? 1 - secondsLeft / totalSeconds : 0;
    const isWorkMode = mode === 'work';
    const ringSize = isTablet ? 320 : 260;
    const dotsInCycle = pomodorosCompleted % SESSIONS_BEFORE_LONG_BREAK;

    return (
        <View style={[styles.container, { backgroundColor: c.bg }]}>
            <View style={[styles.content, { maxWidth: isTablet ? 560 : 420 }]}>
                <Text style={[styles.modeLabel, { color: isWorkMode ? c.accent : '#1D9E75' }]}>{MODE_LABEL[mode]}</Text>

                <ProgressRing
                    size={ringSize}
                    progress={progress}
                    color={isWorkMode ? c.accent : '#1D9E75'}
                    trackColor={c.border}>
                    <Text style={[styles.timerText, { color: c.text }]}>{formatTime(secondsLeft)}</Text>
                </ProgressRing>

                <View style={styles.dots}>
                    {Array.from({ length: SESSIONS_BEFORE_LONG_BREAK }).map((_, i) => (
                        <View
                            key={i}
                            style={[
                                styles.dot,
                                { borderColor: c.accent },
                                i < dotsInCycle && { backgroundColor: c.accent },
                            ]}
                        />
                    ))}
                </View>

                <View style={styles.controls}>
                    <TouchableOpacity
                        style={[styles.secondaryBtn, { borderColor: c.border }]}
                        onPress={resetTimer}>
                        <MaterialIcons name="refresh" size={26} color={c.muted} />
                    </TouchableOpacity>
                    <TouchableOpacity
                        style={[styles.primaryBtn, { backgroundColor: isWorkMode ? c.accent : '#1D9E75' }]}
                        onPress={toggleRunning}>
                        <MaterialIcons name={isRunning ? 'pause' : 'play-arrow'} size={40} color="#fff" />
                    </TouchableOpacity>
                    <View style={styles.secondaryBtn} />
                </View>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 },
    content: { width: '100%', alignItems: 'center' },
    modeLabel: { fontSize: 16, fontWeight: '600', marginBottom: 24, letterSpacing: 0.5 },
    timerText: { fontSize: 40, fontWeight: '700', fontVariant: ['tabular-nums'] },
    dots: { flexDirection: 'row', gap: 10, marginTop: 32, marginBottom: 36 },
    dot: { width: 10, height: 10, borderRadius: 5, borderWidth: 1.5 },
    controls: { flexDirection: 'row', alignItems: 'center', gap: 24 },
    primaryBtn: { width: 84, height: 84, borderRadius: 42, alignItems: 'center', justifyContent: 'center' },
    secondaryBtn: { width: 52, height: 52, borderRadius: 26, alignItems: 'center', justifyContent: 'center', borderWidth: 1 },
});
