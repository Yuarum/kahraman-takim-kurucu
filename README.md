# Kahraman Takım Kurucu — DOT311 Final Projesi

React Native (Expo) ile geliştirilmiş, kullanıcıların uzak JSON veri kaynağından çekilen kahramanları inceleyip arama/rol filtrelemesi yapabildiği ve kendi takımını kalıcı olarak yönetebildiği mobil uygulama.

## Öğrenci Bilgileri

- **Ad Soyad:** Erke Çağan Keşan
- **Öğrenci Numarası:** `24100011029`
- **Ders:** DOT311 — Mobil Uygulama Geliştirme I

## Tasarım Bağlantısı (Figma)

- **Figma Dosyası:** https://www.figma.com/design/CE3Ev5ycTNjlbtVVAYg4z9
- **Tema:** Kırmızı & Siyah (Koyu karbon arka plan `#0B0B0F`, koyu yüzey `#16161D`, crimson vurgu `#E11D48`)

## Kişisel Takım Kuralı

Öğrenci numarasının son hanesi **`9`** (`8–9` grubu) olduğu için uygulanan kişisel kural:

- **Takım Kapasitesi:** `4` kahraman
- **Ağırlıklı Stat:** `power`
- **Takım Puanı Formülü:**

```text
Takım Puanı = (power + defense + magic + speed toplamı) + (power toplamı)
```

- Aynı kahraman takıma iki kez eklenemez.
- Takım dolduğunda (`4/4`), takımda olmayan kahramanların detay ekranındaki **Takıma Ekle** butonu pasif (`disabled`) olur.

## Teknik Özellikler

- **Tek Seferlik Veri Çekme:** `CharacterContext` içinde uygulama açılışında yalnızca bir kez `useEffect` + `fetch` (GET) ile `game-data.json` çekilir; `Yükleniyor` göstergesi ve hata durumunda tekrar dene ekranı sunulur. Detay ve Takımım ekranlarında yeni istek atılmaz.
- **Navigasyon (Stack & Tab):**
  - `Welcome` (Karşılama) → `MainTabs` (`Kahramanlar` & `Takımım` sekmeleri) → `CharacterDetail`
  - Detay ekranına `route.params` ile yalnızca `id` gönderilir; kahraman bellek içi listeden bulunur.
- **Liste, Arama ve Rol Filtreleme:** `FlatList` üzerinde `TextInput` ile ada göre arama ve `Pressable` rol butonlarıyla filtreleme birlikte çalışır. Takımdaki kahramanlarda `"Takımda"` rozeti görünür.
- **Kalıcı Takım Yönetimi:** `TeamContext` (Context API) + `@react-native-async-storage/async-storage` ile takım verisi cihazda saklanır; uygulama kapatılıp açıldığında korunur.
- **Ayrı Ortak Bileşenler:** `AppButton`, `StatBar`, `CharacterCard`.

## Klasör Yapısı

```text
├── App.js
├── src/
│   ├── components/
│   │   ├── AppButton.js
│   │   ├── CharacterCard.js
│   │   └── StatBar.js
│   ├── constants/
│   │   ├── api.js
│   │   └── theme.js
│   ├── context/
│   │   ├── CharacterContext.js
│   │   └── TeamContext.js
│   ├── navigation/
│   │   ├── MainTabNavigator.js
│   │   └── RootNavigator.js
│   ├── screens/
│   │   ├── WelcomeScreen.js
│   │   ├── CharacterListScreen.js
│   │   ├── CharacterDetailScreen.js
│   │   └── MyTeamScreen.js
│   └── utils/
│       └── teamRules.js
└── README.md
```

## Kurulum ve Çalıştırma (WebStorm + Node.js + Expo)

Gereksinimler: **Node.js (LTS)** ve telefonda **Expo Go** (veya Android/iOS emülatörü).

```bash
# 1. Bağımlılıkları yükle
npm install

# 2. Expo geliştirme sunucusunu başlat
npx expo start
```

WebStorm üzerinden proje klasörünü açıp entegre terminalde `npx expo start` komutunu çalıştırarak QR kodu Expo Go ile okutabilirsiniz.

## Yapay Zekâdan Yararlanılan Kısımlar

- Proje planlama, klasör mimarisi ve 4 günlük geliştirme takviminin oluşturulması.
- Kırmızı-siyah renk paleti seçimi ve Figma ekran/bileşen taslaklarının hazırlanması.
- React Native bileşen stilleri, Context API + AsyncStorage entegrasyon şablonları ve README dokümantasyonunun düzenlenmesi.
