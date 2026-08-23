const MESSAGES: Record<string, string> = {
    'auth/invalid-credential': 'E-posta veya şifre hatalı. Hesabın yoksa önce "Kayıt ol" ile bir hesap oluştur.',
    'auth/wrong-password': 'E-posta veya şifre hatalı.',
    'auth/user-not-found': 'Bu e-posta ile kayıtlı bir hesap bulunamadı. Önce "Kayıt ol"a dokun.',
    'auth/invalid-email': 'Geçerli bir e-posta adresi gir.',
    'auth/email-already-in-use': 'Bu e-posta adresi zaten kayıtlı. "Giriş yap" ile devam edebilirsin.',
    'auth/weak-password': 'Şifre en az 6 karakter olmalı.',
    'auth/too-many-requests': 'Çok fazla deneme yapıldı. Lütfen biraz sonra tekrar dene.',
    'auth/network-request-failed': 'İnternet bağlantını kontrol et ve tekrar dene.',
};

export function translateAuthError(e: any): string {
    const code: string | undefined = e?.code;
    if (code && MESSAGES[code]) return MESSAGES[code];
    return e?.message ?? 'Bilinmeyen bir hata oluştu.';
}
