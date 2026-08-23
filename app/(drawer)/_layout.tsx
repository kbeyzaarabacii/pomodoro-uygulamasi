import { Drawer } from 'expo-router/drawer';

import { IconSymbol } from '@/components/ui/icon-symbol';
import { AppColors } from '@/constants/theme';
import { useApp } from '@/context/app-context';

export default function DrawerLayout() {
    const { theme } = useApp();
    const c = AppColors[theme];

    return (
        <Drawer
            screenOptions={{
                headerStyle: { backgroundColor: c.bg, elevation: 0, shadowOpacity: 0 },
                headerTintColor: c.text,
                headerTitleStyle: { fontWeight: '600' },
                sceneStyle: { backgroundColor: c.bg },
                drawerStyle: { backgroundColor: c.card, width: 260 },
                drawerActiveTintColor: c.accent,
                drawerActiveBackgroundColor: c.bg,
                drawerInactiveTintColor: c.muted,
                drawerLabelStyle: { fontSize: 15, fontWeight: '500' },
            }}>
            <Drawer.Screen
                name="index"
                options={{
                    title: 'Zamanlayıcı',
                    drawerIcon: ({ color, size }) => <IconSymbol size={size} name="timer" color={color} />,
                }}
            />
            <Drawer.Screen
                name="stats"
                options={{
                    title: 'İstatistik',
                    drawerIcon: ({ color, size }) => <IconSymbol size={size} name="chart.bar.fill" color={color} />,
                }}
            />
            <Drawer.Screen
                name="settings"
                options={{
                    title: 'Ayarlar',
                    drawerIcon: ({ color, size }) => <IconSymbol size={size} name="gearshape.fill" color={color} />,
                }}
            />
        </Drawer>
    );
}
