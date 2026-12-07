<div align="center">

# d3school

**W3Schools Klonu Mobil Eğitim, Otomatik Veritabanı Oluşturucu ve Canlı Test Uygulaması**

[![Expo](https://img.shields.io/badge/Expo-SDK%2058-000020?logo=expo&logoColor=white)](https://expo.dev/)
[![React Native](https://img.shields.io/badge/React%20Native-0.88-61DAFB?logo=react&logoColor=black)](https://reactnative.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-Strict-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![SQLite](https://img.shields.io/badge/SQLite-expo--sqlite-04AA6D?logo=sqlite&logoColor=white)](https://docs.expo.dev/versions/latest/sdk/sqlite/)
[![License: MIT](https://img.shields.io/badge/Lisans-MIT-04AA6D.svg)](./LICENSE)

</div>

---

## Proje Hakkında

**d3school**, [W3Schools](https://www.w3schools.com/) deneyimini mobil cihazlara (iOS & Android) taşıyan, tamamen **Türkçe** ve açık kaynaklı bir kodlama öğrenme ve canlı test uygulamasıdır.

Uygulama; **konu anlatımı**, **örnek kodlar**, **dışarıdan kullanıcıların canlı test yapabilmesi** ve **sayısal/metinsel alan adetlerine göre içinde örnek verilerle otomatik SQLite veritabanı oluşturma** özelliklerini tek bir mobil uygulamada birleştirir.

---

## Öne Çıkan Özellikler

### 1. Otomatik Veritabanı Oluşturucu (`DB Oluştur`)
- Kullanıcının girdiği **Sayısal Alan Adedi** (`INTEGER` / `REAL`), **Metinsel Alan Adedi** (`TEXT`), **Örnek Kayıt Sayısı** (1–50) ve **Tablo Adı** parametrelerine göre cihaz üzerinde gerçek bir **SQLite** tablosu (`CREATE TABLE`) oluşturur.
- Tablonun içini gerçekçi Türkçe örnek verilerle (`INSERT INTO`) otomatik olarak doldurur.
- İki isimlendirme modu destekler:
  - **Akıllı Türkçe Alanlar** (`yas`, `puan`, `fiyat`, `ad_soyad`, `sehir`, `bolum` vb.)
  - **Standart Mod** (`sayisal_1`, `sayisal_2`, `metin_1`, `metin_2` vb.)
- İsteğe bağlı olarak tüm alan adları oluşturma öncesinde manuel özelleştirilebilir.
- Oluşturulan tablo verilerini sütun tip etiketleriyle (`PK`, `SAYISAL`, `METİN`) canlı gösterir, üretilen tam **SQL betiğini (`CREATE TABLE` + `INSERT`)** kopyalamaya sunar ve tek dokunuşla **Canlı SQL Test Alanı**na aktarır.

### 2. Konu Anlatımı ve Örnek Kodlar (`Dersler`)
- **SQL, HTML, CSS, JavaScript ve Python** için W3Schools yapısında kapsamlı Türkçe dersler.
- Her derste: özet kutusu, maddeli konu anlatımı, sözdizimi (Syntax) kutusu, ipucu/not kartları, kopyalanabilir örnek kodlar ve **"❮ Önceki / Sonraki ❯"** gezintisi.
- Her örnek kodun altındaki **"Kendin Dene »"** butonu ilgili kodu tek dokunuşla canlı editöre yükler ve çalıştırır.

### 3. Dışarıdan Kullanıcı Test ve Uygulama Alanı (`Test Et`)
- **Canlı SQLite Playground**: Hazır örnek tablolar (`musteriler`, `urunler`, `siparisler`) ve kullanıcının oluşturduğu tüm otomatik tablolar üzerinde gerçek `SELECT`, `WHERE`, `ORDER BY`, `GROUP BY`, `JOIN`, `INSERT`, `UPDATE`, `DELETE` sorguları çalıştırma, sonuç tablosu ve milisaniye bazlı süre ölçümü.
- **Canlı Web Editörü (HTML / CSS / JS)**: W3Schools "Tryit Editor" deneyimini `react-native-webview` ile mobilde sunar; düzenle ve anında canlı önizle.
- **Quiz & Boşluk Doldurma Alıştırmaları**: Dışarıdan gelen kullanıcıların adını girerek konu bazlı çoktan seçmeli testleri ve W3Schools tarzı boşluk doldurma kod egzersizlerini anlık skor ve açıklamalarla çözebilmesi.

### 4. W3Schools Tasarım Dili ve Tema Desteği
- W3Schools'un ikonik renk paleti (`#04AA6D` yeşil, `#282A35` koyu lacivert, `#D9EEE1` nane, `#FFF4A3` sarı).
- Anlık ders arama çubuğu ve **Aydınlık / Karanlık Mod** geçişi.

---

## Kullanılan Teknolojiler

| Teknoloji | Amaç |
| --- | --- |
| **React Native & Expo (SDK 58)** | iOS ve Android çapraz platform mobil geliştirme |
| **TypeScript** | Tip güvenli kod mimarisi |
| **expo-sqlite** | Cihaz içi gerçek ilişkisel SQLite veritabanı motoru |
| **react-native-webview** | Canlı HTML, CSS ve JavaScript önizleme editörü |
| **expo-clipboard** | Tek dokunuşla kod ve SQL betiği kopyalama |
| **@expo/vector-icons** | Alt menü ve arayüz ikonları |

---

## Proje Yapısı

```text
d3school/
├── App.tsx                             # Ana uygulama, alt sekmeler ve durum yönetimi
├── app.json                            # Expo uygulama ve paket yapılandırması
├── package.json                        # Proje bağımlılıkları ve betikler
└── src/
    ├── theme/
    │   └── colors.ts                   # W3Schools aydınlık / karanlık renk paleti
    ├── db/
    │   ├── autoDbGenerator.ts          # Sayısal/metinsel alana göre şema & örnek veri üreteci
    │   └── databaseManager.ts          # expo-sqlite sorgu çalıştırıcı ve tablo yöneticisi
    ├── data/
    │   └── curriculum.ts               # SQL, HTML, CSS, JS, Python dersleri, quiz ve alıştırmalar
    ├── components/
    │   ├── D3Header.tsx                # Marka başlığı, tema anahtarı ve üst konu şeridi
    │   ├── CodeCard.tsx                # Kopyalanabilir W3Schools kod kartı ve not kutusu
    │   └── SqlTable.tsx                # Tip etiketli yatay kaydırılabilir SQL sonuç tablosu
    └── screens/
        ├── HomeScreen.tsx              # Ana sayfa, canlı arama ve ders vitrini
        ├── TutorialsScreen.tsx         # Konu anlatımı ve "Kendin Dene" ekranı
        ├── AutoDbScreen.tsx            # Otomatik Veritabanı Oluşturucu ekranı
        └── TestPlaygroundScreen.tsx    # SQL Test, Web Editör ve Quiz/Alıştırma ekranı
```

---

## Kurulum ve Çalıştırma

### 1. Geliştirme Ortamında Çalıştırma (Expo Go — iOS & Android)

Gereksinimler: **Node.js (LTS)** ve telefonunuzda **Expo Go** uygulaması.

```bash
# Depoyu klonlayın
git clone https://github.com/DrSerinol/d3school.git
cd d3school

# Bağımlılıkları kurun
npm install

# Expo geliştirme sunucusunu başlatın
npx expo start
```

Terminalde görünen **QR kodu** iPhone Kamerası veya Android Expo Go uygulaması ile okutarak uygulamayı canlı olarak açabilirsiniz.

### 2. Hazır Android APK ile Kurulum

Android cihazlara doğrudan kurulum yapmak için deponun **[Releases](../../releases)** bölümünden en güncel `d3school.apk` dosyasını indirip kurabilirsiniz (sunucu veya Expo Go gerektirmez).

---

## Katkıda Bulunma

Bu proje açık kaynaklıdır. Hata bildirimleri (Issue) açabilir veya yeni ders/özellik eklemek için Pull Request gönderebilirsiniz.

## Lisans

Bu proje **MIT Lisansı** altında lisanslanmıştır. Ayrıntılar için [LICENSE](./LICENSE) dosyasına göz atabilirsiniz.
