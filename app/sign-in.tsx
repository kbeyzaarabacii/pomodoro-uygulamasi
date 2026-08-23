import { useState } from 'react';
import {
    KeyboardAvoidingView,
    Platform,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
    useWindowDimensions,
} from 'react-native';

import { TomatoIcon } from '@/components/tomato-icon';
import { useAuth } from '@/context/auth-context';
import { showAlert } from '@/lib/alert';
import { translateAuthError } from '@/lib/firebase-errors';

export default function SignInScreen() {
    const { width } = useWindowDimensions();
    const isTablet = width >= 768;
    const { signIn, signUp, resetPassword } = useAuth();

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [isLogin, setIsLogin] = useState(true);
    const [submitting, setSubmitting] = useState(false);

    const handleAuth = async () => {
        if (!email || !password) {
            showAlert('Hata', 'Email ve şifre boş olamaz!');
            return;
        }
        setSubmitting(true);
        try {
            if (isLogin) {
                await signIn(email, password);
            } else {
                await signUp(email, password);
            }
        } catch (e: any) {
            showAlert('Hata', translateAuthError(e));
        } finally {
            setSubmitting(false);
        }
    };

    const handleForgotPassword = async () => {
        if (!email) {
            showAlert('E-posta gerekli', 'Şifre sıfırlama bağlantısı gönderebilmemiz için önce e-posta alanını doldur.');
            return;
        }
        try {
            await resetPassword(email);
            showAlert('E-posta gönderildi', `${email} adresine bir şifre sıfırlama bağlantısı gönderdik. Gelen kutunu kontrol et.`);
        } catch (e: any) {
            showAlert('Hata', translateAuthError(e));
        }
    };

    return (
        <KeyboardAvoidingView style={styles.container} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
            <View style={[styles.inner, { maxWidth: isTablet ? 480 : 420 }]}>
                <View style={styles.logoArea}>
                    <View style={styles.logoCircle}>
                        <TomatoIcon size={44} />
                    </View>
                    <Text style={styles.appName}>Pomodoro</Text>
                    <Text style={styles.tagline}>Odaklan. Dinlen. Tekrarla.</Text>
                </View>
                <View style={styles.card}>
                    <Text style={styles.cardTitle}>{isLogin ? 'Giriş Yap' : 'Hesap Oluştur'}</Text>
                    <TextInput
                        style={styles.input}
                        placeholder="E-posta adresin"
                        placeholderTextColor="#4a4a6a"
                        value={email}
                        onChangeText={setEmail}
                        keyboardType="email-address"
                        autoCapitalize="none"
                    />
                    <TextInput
                        style={styles.input}
                        placeholder="Şifren"
                        placeholderTextColor="#4a4a6a"
                        value={password}
                        onChangeText={setPassword}
                        secureTextEntry
                    />
                    <TouchableOpacity style={[styles.button, submitting && styles.buttonDisabled]} onPress={handleAuth} disabled={submitting}>
                        <Text style={styles.buttonText}>{submitting ? 'Lütfen bekle...' : isLogin ? 'Giriş Yap' : 'Kayıt Ol'}</Text>
                    </TouchableOpacity>
                    {isLogin && (
                        <TouchableOpacity onPress={handleForgotPassword} style={styles.forgotBtn}>
                            <Text style={styles.forgotText}>Şifremi unuttum</Text>
                        </TouchableOpacity>
                    )}
                    <TouchableOpacity onPress={() => setIsLogin(!isLogin)} style={styles.switchBtn}>
                        <Text style={styles.switchText}>
                            {isLogin ? 'Hesabın yok mu? ' : 'Zaten hesabın var mı? '}
                            <Text style={styles.switchHighlight}>{isLogin ? 'Kayıt ol' : 'Giriş yap'}</Text>
                        </Text>
                    </TouchableOpacity>
                </View>
            </View>
        </KeyboardAvoidingView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#07071a' },
    inner: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24, width: '100%', alignSelf: 'center' },
    logoArea: { alignItems: 'center', marginBottom: 40 },
    logoCircle: { width: 80, height: 80, borderRadius: 40, backgroundColor: '#1a1a3e', borderWidth: 1.5, borderColor: '#4b3fa0', alignItems: 'center', justifyContent: 'center', marginBottom: 16 },
    appName: { fontSize: 32, fontWeight: '700', color: '#e8e8ff', letterSpacing: 1, marginBottom: 6 },
    tagline: { fontSize: 14, color: '#6060a0', letterSpacing: 0.5 },
    card: { width: '100%', backgroundColor: '#0e0e2e', borderRadius: 24, padding: 24, borderWidth: 1, borderColor: '#1e1e4e' },
    cardTitle: { fontSize: 20, fontWeight: '600', color: '#c8c8ff', marginBottom: 24, textAlign: 'center' },
    input: { backgroundColor: '#13133a', color: '#e8e8ff', padding: 16, borderRadius: 14, marginBottom: 12, fontSize: 15, borderWidth: 1, borderColor: '#2a2a5a' },
    button: { backgroundColor: '#4b3fa0', padding: 16, borderRadius: 14, alignItems: 'center', marginTop: 8, marginBottom: 4 },
    buttonDisabled: { opacity: 0.6 },
    buttonText: { color: '#fff', fontSize: 16, fontWeight: '600', letterSpacing: 0.5 },
    forgotBtn: { marginTop: 14, alignItems: 'center' },
    forgotText: { color: '#8b7fe8', fontSize: 13, fontWeight: '500' },
    switchBtn: { marginTop: 16, alignItems: 'center' },
    switchText: { color: '#5050a0', fontSize: 14 },
    switchHighlight: { color: '#8b7fe8', fontWeight: '600' },
});
