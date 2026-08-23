# 🍅 Pomodoro

Domates temalı bir Pomodoro zamanlayıcı uygulaması. [Expo](https://expo.dev) ve [Expo Router](https://docs.expo.dev/router/introduction/) ile geliştirildi; telefon ve tablette çalışacak şekilde tasarlandı.

## Özellikler

- Çalışma / kısa mola / uzun mola döngüsüyle çalışan Pomodoro zamanlayıcı (4 pomodorodan sonra uzun mola)
- Süre bittiğinde yerel bildirim + ses (uygulama arka planda olsa bile)
- E-posta/şifre ile hesap oluşturma, giriş yapma ve şifre sıfırlama (Firebase Authentication)
- Geçmiş oturumların ve toplam çalışma süresinin görüntülendiği istatistik ekranı
- Süre ayarları ve karanlık/aydınlık tema desteği
- Telefon ve tablet ekranlarına uyumlu, yandan açılan menü (drawer) navigasyonu

## Kullanılan teknolojiler

- [Expo](https://expo.dev) / React Native (SDK 54)
- [Expo Router](https://docs.expo.dev/router/introduction/) — dosya tabanlı yönlendirme, `Stack.Protected` ile auth akışı
- [Firebase Authentication](https://firebase.google.com/docs/auth) (JS SDK)
- [expo-notifications](https://docs.expo.dev/versions/latest/sdk/notifications/) — yerel bildirimler
- TypeScript

## Başlarken

1. Bağımlılıkları kur:

   ```bash
   npm install
   ```

2. Geliştirme sunucusunu başlat:

   ```bash
   npx expo start
   ```

   Çıktıda görünen seçeneklerle uygulamayı açabilirsin:

   - [Expo Go](https://expo.dev/go) ile telefonunda (QR kodu okutarak)
   - Android emülatöründe (`a` tuşu)
   - iOS simülatöründe (`i` tuşu, yalnızca macOS)
   - Tarayıcıda (`w` tuşu)

## Proje yapısı

```
app/                  Expo Router ekranları (dosya tabanlı yönlendirme)
  _layout.tsx          Kök layout — auth durumuna göre yönlendirme
  sign-in.tsx           Giriş / kayıt ekranı
  (drawer)/             Giriş yapılınca gösterilen ana uygulama
    index.tsx             Zamanlayıcı
    stats.tsx              İstatistikler
    settings.tsx            Ayarlar
context/              Uygulama genelinde paylaşılan state (auth, ayarlar, oturumlar)
components/           Yeniden kullanılabilir UI bileşenleri
constants/            Renk paleti, tema sabitleri
lib/                  Firebase hata mesajları, bildirimler, platforma özel alert yardımcıları
firebase.ts           Firebase başlatma ve kimlik doğrulama kurulumu
```

## Komutlar

| Komut | Açıklama |
| --- | --- |
| `npm run start` | Expo geliştirme sunucusunu başlatır |
| `npm run android` | Android üzerinde açar |
| `npm run ios` | iOS üzerinde açar (yalnızca macOS) |
| `npm run web` | Tarayıcıda açar |
| `npm run lint` | ESLint kontrolü çalıştırır |

## Daha fazla bilgi

- [Expo dokümantasyonu](https://docs.expo.dev/)
- [Expo Router](https://docs.expo.dev/router/introduction/)
