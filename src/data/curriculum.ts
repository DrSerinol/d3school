export type SubjectId = 'SQL' | 'HTML' | 'CSS' | 'JAVASCRIPT' | 'PYTHON';

export interface SubjectMeta {
  id: SubjectId;
  title: string;
  shortTitle: string;
  tagline: string;
  accent: string;
  badgeBg: string;
}

export const SUBJECTS: SubjectMeta[] = [
  {
    id: 'SQL',
    title: 'SQL',
    shortTitle: 'SQL',
    tagline: 'Veritabanı sorgulama ve otomatik tablo yönetimi',
    accent: '#04AA6D',
    badgeBg: '#D9EEE1',
  },
  {
    id: 'HTML',
    title: 'HTML',
    shortTitle: 'HTML',
    tagline: 'Web sayfalarının iskeletini oluşturan işaretleme dili',
    accent: '#E34F26',
    badgeBg: '#FFE7DF',
  },
  {
    id: 'CSS',
    title: 'CSS',
    shortTitle: 'CSS',
    tagline: 'Web arayüzlerini şekillendirme ve modern tasarım',
    accent: '#1572B6',
    badgeBg: '#E1F0FB',
  },
  {
    id: 'JAVASCRIPT',
    title: 'JavaScript',
    shortTitle: 'JS',
    tagline: 'Web sayfalarına etkileşim ve dinamizm kazandırın',
    accent: '#D4A017',
    badgeBg: '#FFF4A3',
  },
  {
    id: 'PYTHON',
    title: 'Python',
    shortTitle: 'Python',
    tagline: 'Okunabilir, güçlü ve veri dostu programlama dili',
    accent: '#3776AB',
    badgeBg: '#E3EFF9',
  },
];

export type TryItMode = 'SQL' | 'WEB_HTML_CSS_JS' | 'PYTHON_OUTPUT';

export interface Lesson {
  id: string;
  subject: SubjectId;
  title: string;
  summary: string;
  explanation: string[];
  syntaxTitle: string;
  syntaxCode: string;
  noteTip: string;
  exampleTitle: string;
  exampleCode: string;
  tryItMode: TryItMode;
  tryItPayload: string;
  expectedOutput?: string;
}

export interface QuizQuestion {
  id: string;
  subject: SubjectId;
  question: string;
  codeSnippet?: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface CodeExercise {
  id: string;
  subject: SubjectId;
  title: string;
  prompt: string;
  codeBeforeBlank: string;
  codeAfterBlank: string;
  acceptedAnswers: string[];
  hint: string;
}

export const LESSONS: Lesson[] = [
  // =========================== SQL ===========================
  {
    id: 'sql_intro',
    subject: 'SQL',
    title: 'SQL Giriş',
    summary:
      'SQL (Structured Query Language), ilişkisel veritabanlarını yönetmek ve sorgulamak için kullanılan standart dildir.',
    explanation: [
      'SQL ile veritabanından veri çekebilir, yeni kayıt ekleyebilir, mevcut kayıtları güncelleyebilir veya silebilirsiniz.',
      'Bir veritabanı bir veya daha fazla tablodan oluşur. Her tablo satırlardan (kayıtlar) ve sütunlardan (sayısal veya metinsel alanlar) meydana gelir.',
      'd3school uygulamasında hem hazır örnek tablolar (musteriler, urunler, siparisler) hem de kendi oluşturduğunuz otomatik veritabanları üzerinde canlı SQLite sorgusu çalıştırabilirsiniz.',
    ],
    syntaxTitle: 'Temel SQL Sorgu Yapısı',
    syntaxCode: 'SELECT sutun1, sutun2\nFROM tablo_adi;',
    noteTip:
      "İpucu: 'DB Oluştur' sekmesinden istediğiniz kadar sayısal ve metinsel alan girerek kendi veritabanınızı saniyeler içinde oluşturabilirsiniz!",
    exampleTitle: 'Tüm Müşterileri Listeleme',
    exampleCode: 'SELECT * FROM musteriler;',
    tryItMode: 'SQL',
    tryItPayload: 'SELECT * FROM musteriler;',
  },
  {
    id: 'sql_select',
    subject: 'SQL',
    title: 'SQL SELECT ve DISTINCT',
    summary:
      'SELECT ifadesi veritabanından belirli sütunları seçmek için kullanılır. DISTINCT ise tekrar eden değerleri tekilleştirir.',
    explanation: [
      'Tablonun tamamını çekmek yerine yalnızca ihtiyacınız olan sütun adlarını virgülle ayırarak yazmak performansı artırır.',
      'SELECT DISTINCT kullanarak bir sütundaki benzersiz şehir veya kategori listesini kolayca elde edebilirsiniz.',
    ],
    syntaxTitle: 'Sözdizimi (Syntax)',
    syntaxCode: 'SELECT DISTINCT sutun_adi\nFROM tablo_adi;',
    noteTip: 'SELECT * ifadesindeki yıldız (*) işareti tablodaki tüm sütunları seç anlamına gelir.',
    exampleTitle: 'Müşteri Adı, Şehir ve Bakiye Seçimi',
    exampleCode: 'SELECT ad_soyad, sehir, bakiye\nFROM musteriler;',
    tryItMode: 'SQL',
    tryItPayload: 'SELECT ad_soyad, sehir, bakiye\nFROM musteriler;',
  },
  {
    id: 'sql_where',
    subject: 'SQL',
    title: 'SQL WHERE Filtreleme',
    summary:
      'WHERE yan tümcesi yalnızca belirli bir koşulu sağlayan kayıtları filtrelemek için kullanılır.',
    explanation: [
      'WHERE ile eşittir (=), büyüktür (>), küçüktür (<), BETWEEN, LIKE ve IN gibi operatörleri kullanabilirsiniz.',
      "Metinsel değerler tek tırnak ('İstanbul') içinde, sayısal değerler ise tırnaksız (yas > 25) yazılır.",
      'Birden fazla koşulu AND veya OR bağlaçları ile birleştirebilirsiniz.',
    ],
    syntaxTitle: 'Sözdizimi (Syntax)',
    syntaxCode: 'SELECT sutun1, sutun2\nFROM tablo_adi\nWHERE kosul;',
    noteTip: 'WHERE yalnızca SELECT sorgularında değil, UPDATE ve DELETE ifadelerinde de kritik rol oynar!',
    exampleTitle: "İstanbul'da Yaşayan veya Bakiyesi 5000 Üstü Müşteriler",
    exampleCode:
      "SELECT ad_soyad, sehir, yas, bakiye\nFROM musteriler\nWHERE sehir = 'İstanbul' OR bakiye > 5000;",
    tryItMode: 'SQL',
    tryItPayload:
      "SELECT ad_soyad, sehir, yas, bakiye\nFROM musteriler\nWHERE sehir = 'İstanbul' OR bakiye > 5000;",
  },
  {
    id: 'sql_orderby',
    subject: 'SQL',
    title: 'SQL ORDER BY ve LIMIT',
    summary:
      'ORDER BY sorgu sonuçlarını artan (ASC) veya azalan (DESC) düzende sıralar; LIMIT dönen satır sayısını sınırlar.',
    explanation: [
      'ORDER BY varsayılan olarak küçükten büyüğe (ASC) sıralama yapar. Büyükten küçüğe sıralamak için DESC anahtar kelimesi kullanılır.',
      'LIMIT ifadesi özellikle en pahalı 4 ürün veya en yüksek puanlı 5 kayıt gibi sorgularda çok kullanışlıdır.',
    ],
    syntaxTitle: 'Sözdizimi (Syntax)',
    syntaxCode: 'SELECT * FROM tablo_adi\nORDER BY sutun_adi DESC\nLIMIT 5;',
    noteTip: 'Sayısal alanlarda ORDER BY büyüklüğe göre, metinsel alanlarda ise alfabetik sıraya göre çalışır.',
    exampleTitle: 'En Pahalı 4 Ürünü Sırala',
    exampleCode: 'SELECT urun_adi, kategori, fiyat, stok\nFROM urunler\nORDER BY fiyat DESC\nLIMIT 4;',
    tryItMode: 'SQL',
    tryItPayload: 'SELECT urun_adi, kategori, fiyat, stok\nFROM urunler\nORDER BY fiyat DESC\nLIMIT 4;',
  },
  {
    id: 'sql_insert',
    subject: 'SQL',
    title: 'SQL INSERT INTO',
    summary: 'INSERT INTO ifadesi bir veritabanı tablosuna yeni kayıt (satır) eklemek için kullanılır.',
    explanation: [
      'Sütun isimlerini belirtip ardından VALUES içinde karşılık gelen değerleri sırasıyla yazmanız önerilir.',
      'Otomatik artan birincil anahtar (id) sütununu yazmanıza gerek yoktur; SQLite otomatik olarak bir sonraki numarayı atar.',
    ],
    syntaxTitle: 'Sözdizimi (Syntax)',
    syntaxCode: "INSERT INTO tablo_adi (sutun1, sutun2)\nVALUES ('deger1', 100);",
    noteTip: 'Canlı editörde INSERT çalıştırdıktan sonra hemen ardından SELECT * FROM tablo_adi yazarak yeni satırı görebilirsiniz.',
    exampleTitle: 'Yeni Ürün Ekle ve Listele',
    exampleCode:
      "INSERT INTO urunler (urun_adi, kategori, fiyat, stok)\nVALUES ('Akıllı Saat', 'Aksesuar', 3250.00, 25);\nSELECT * FROM urunler ORDER BY id DESC;",
    tryItMode: 'SQL',
    tryItPayload:
      "INSERT INTO urunler (urun_adi, kategori, fiyat, stok)\nVALUES ('Akıllı Saat', 'Aksesuar', 3250.00, 25);\nSELECT * FROM urunler ORDER BY id DESC;",
  },
  {
    id: 'sql_update_delete',
    subject: 'SQL',
    title: 'SQL UPDATE ve DELETE',
    summary: 'UPDATE tablodaki mevcut kayıtları günceller, DELETE ise belirli kayıtları siler.',
    explanation: [
      'UPDATE veya DELETE kullanırken WHERE koşulunu mutlaka belirtmelisiniz; aksi halde tablodaki TÜM kayıtlar etkilenir!',
      "Değişiklik yaptıktan sonra SQL Test ekranındaki 'Sıfırla' butonuyla örnek tabloları ilk haline döndürebilirsiniz.",
    ],
    syntaxTitle: 'Sözdizimi (Syntax)',
    syntaxCode: 'UPDATE tablo_adi\nSET sutun1 = yeni_deger\nWHERE kosul;\n\nDELETE FROM tablo_adi\nWHERE kosul;',
    noteTip: 'Uyarı: WHERE koşulu olmayan bir DELETE FROM tablo_adi komutu tablodaki tüm satırları siler.',
    exampleTitle: 'Stok Güncelleme Örneği',
    exampleCode:
      "UPDATE urunler\nSET stok = stok + 10\nWHERE kategori = 'Donanım';\nSELECT urun_adi, kategori, stok FROM urunler;",
    tryItMode: 'SQL',
    tryItPayload:
      "UPDATE urunler\nSET stok = stok + 10\nWHERE kategori = 'Donanım';\nSELECT urun_adi, kategori, stok FROM urunler;",
  },
  {
    id: 'sql_aggregate',
    subject: 'SQL',
    title: 'SQL COUNT, AVG, SUM & GROUP BY',
    summary:
      'Toplama fonksiyonları sayısal veriler üzerinde istatistik hesaplar; GROUP BY sonuçları kategorilere göre gruplar.',
    explanation: [
      'COUNT(*) kayıt sayısını, SUM() toplamı, AVG() ortalamayı, MIN() ve MAX() ise en küçük/en büyük değeri verir.',
      "GROUP BY ifadesi bu fonksiyonlarla birlikte kullanılarak 'her şehirde kaç müşteri var?' gibi sorulara yanıt verir.",
    ],
    syntaxTitle: 'Sözdizimi (Syntax)',
    syntaxCode: 'SELECT kategori_sutunu, COUNT(*), AVG(sayisal_sutun)\nFROM tablo_adi\nGROUP BY kategori_sutunu;',
    noteTip: 'AS anahtar kelimesi ile hesaplanan sütunlara okunabilir takma adlar (alias) verebilirsiniz.',
    exampleTitle: 'Şehirlere Göre Müşteri Sayısı ve Ortalama Bakiye',
    exampleCode:
      'SELECT sehir,\n       COUNT(*) AS musteri_sayisi,\n       ROUND(AVG(bakiye), 2) AS ort_bakiye\nFROM musteriler\nGROUP BY sehir\nORDER BY ort_bakiye DESC;',
    tryItMode: 'SQL',
    tryItPayload:
      'SELECT sehir,\n       COUNT(*) AS musteri_sayisi,\n       ROUND(AVG(bakiye), 2) AS ort_bakiye\nFROM musteriler\nGROUP BY sehir\nORDER BY ort_bakiye DESC;',
  },
  {
    id: 'sql_join',
    subject: 'SQL',
    title: 'SQL INNER JOIN',
    summary: 'JOIN ifadesi iki veya daha fazla tabloyu aralarındaki ortak sütun (ilişki) üzerinden birleştirir.',
    explanation: [
      'İlişkisel veritabanlarında veriler tekrarı önlemek için ayrı tablolarda tutulur (örneğin musteriler, urunler ve siparisler).',
      'INNER JOIN yalnızca her iki tabloda da eşleşen kayıtları tek bir sonuç tablosunda birleştirerek döndürür.',
    ],
    syntaxTitle: 'Sözdizimi (Syntax)',
    syntaxCode: 'SELECT a.sutun, b.sutun\nFROM tablo_a a\nINNER JOIN tablo_b b ON a.id = b.a_id;',
    noteTip: 'Tablolara kısa takma adlar (m, s, u gibi) vermek karmaşık JOIN sorgularını çok daha okunabilir yapar.',
    exampleTitle: 'Siparişleri Müşteri ve Ürün Adıyla Birleştir',
    exampleCode:
      'SELECT s.id AS siparis_no,\n       m.ad_soyad,\n       u.urun_adi,\n       s.adet,\n       s.toplam_tutar\nFROM siparisler s\nINNER JOIN musteriler m ON s.musteri_id = m.id\nINNER JOIN urunler u ON s.urun_id = u.id\nORDER BY s.toplam_tutar DESC;',
    tryItMode: 'SQL',
    tryItPayload:
      'SELECT s.id AS siparis_no,\n       m.ad_soyad,\n       u.urun_adi,\n       s.adet,\n       s.toplam_tutar\nFROM siparisler s\nINNER JOIN musteriler m ON s.musteri_id = m.id\nINNER JOIN urunler u ON s.urun_id = u.id\nORDER BY s.toplam_tutar DESC;',
  },
  {
    id: 'sql_create_table',
    subject: 'SQL',
    title: 'SQL CREATE TABLE',
    summary:
      'CREATE TABLE ifadesi veritabanında sayısal (INTEGER, REAL) ve metinsel (TEXT) sütunlara sahip yeni bir tablo oluşturur.',
    explanation: [
      "Her sütunun bir adı ve veri tipi vardır. SQLite'da tam sayılar için INTEGER, ondalıklı sayılar için REAL, metinler için TEXT kullanılır.",
      "d3school'un 'DB Oluştur' aracı bu süreci tamamen otomatikleştirir: sayısal ve metinsel alan adedini girdiğinizde CREATE TABLE ve örnek INSERT sorgularını sizin için üretip çalıştırır!",
    ],
    syntaxTitle: 'Sözdizimi (Syntax)',
    syntaxCode:
      'CREATE TABLE tablo_adi (\n    id INTEGER PRIMARY KEY AUTOINCREMENT,\n    sayisal_alan INTEGER,\n    metinsel_alan TEXT\n);',
    noteTip: 'Yeni oluşturduğunuz tabloyu aynı sorgu içinde INSERT ve SELECT ile hemen test edebilirsiniz.',
    exampleTitle: 'Örnek Öğrenci Tablosu Oluşturma',
    exampleCode:
      "CREATE TABLE IF NOT EXISTS ders_notlari (\n    id INTEGER PRIMARY KEY AUTOINCREMENT,\n    ogrenci TEXT,\n    vize INTEGER,\n    final INTEGER\n);\nINSERT INTO ders_notlari (ogrenci, vize, final) VALUES ('Ali Kaya', 80, 92);\nINSERT INTO ders_notlari (ogrenci, vize, final) VALUES ('Zeynep Ak', 90, 95);\nSELECT ogrenci, vize, final, (vize*0.4 + final*0.6) AS ortalama FROM ders_notlari;",
    tryItMode: 'SQL',
    tryItPayload:
      "CREATE TABLE IF NOT EXISTS ders_notlari (\n    id INTEGER PRIMARY KEY AUTOINCREMENT,\n    ogrenci TEXT,\n    vize INTEGER,\n    final INTEGER\n);\nINSERT INTO ders_notlari (ogrenci, vize, final) VALUES ('Ali Kaya', 80, 92);\nINSERT INTO ders_notlari (ogrenci, vize, final) VALUES ('Zeynep Ak', 90, 95);\nSELECT ogrenci, vize, final, (vize*0.4 + final*0.6) AS ortalama FROM ders_notlari;",
  },

  // =========================== HTML ===========================
  {
    id: 'html_intro',
    subject: 'HTML',
    title: 'HTML Giriş',
    summary: 'HTML (Hyper Text Markup Language), web sayfalarının yapısını tanımlayan standart işaretleme dilidir.',
    explanation: [
      'HTML belgeleri açılış ve kapanış etiketlerinden (<etiket>içerik</etiket>) oluşur.',
      '<!DOCTYPE html> bildirimi sayfanın HTML5 standardında olduğunu tarayıcıya bildirir. Görünen tüm içerik <body> etiketi içine yazılır.',
    ],
    syntaxTitle: 'Temel HTML5 İskeleti',
    syntaxCode: '<!DOCTYPE html>\n<html>\n<body>\n  <h1>Başlık</h1>\n  <p>Paragraf metni</p>\n</body>\n</html>',
    noteTip: "'Kendin Dene »' butonuna dokunarak bu HTML kodunu canlı WebView editöründe düzenleyip anında sonucunu görebilirsiniz!",
    exampleTitle: 'İlk d3school HTML Sayfası',
    exampleCode:
      '<!DOCTYPE html>\n<html>\n<body style="font-family:sans-serif; padding:16px;">\n  <h1 style="color:#04AA6D;">Merhaba d3school!</h1>\n  <p>Bu benim ilk <b>canlı HTML</b> sayfam.</p>\n  <button onclick="document.getElementById(\'msg\').innerText=\'Harika!\'">Tıkla</button>\n  <p id="msg"></p>\n</body>\n</html>',
    tryItMode: 'WEB_HTML_CSS_JS',
    tryItPayload:
      '<!DOCTYPE html><html><meta name="viewport" content="width=device-width, initial-scale=1.0"><body style="font-family:-apple-system,sans-serif; padding:16px;">\n  <h1 style="color:#04AA6D;margin-top:0;">Merhaba d3school!</h1>\n  <p>Bu benim ilk <b>canlı HTML</b> sayfam.</p>\n  <button onclick="document.getElementById(\'msg\').innerText=\'Butona tıklandı! 🎉\'" style="background:#04AA6D;color:#fff;border:none;padding:12px 20px;border-radius:8px;font-size:16px;font-weight:bold;">Tıkla</button>\n  <p id="msg" style="color:#282A35;font-weight:bold;margin-top:12px;"></p>\n</body></html>',
  },
  {
    id: 'html_tables',
    subject: 'HTML',
    title: 'HTML Tablolar ve Listeler',
    summary: 'HTML tabloları verileri satır (<tr>) ve sütun (<td>, <th>) düzeninde göstermek için kullanılır.',
    explanation: [
      '<table> etiketi tabloyu başlatır. Başlık hücreleri <th>, normal veri hücreleri ise <td> ile tanımlanır.',
      'Sırasız listeler <ul>, numaralı listeler <ol> ve liste elemanları <li> etiketi ile oluşturulur.',
    ],
    syntaxTitle: 'Tablo Sözdizimi',
    syntaxCode: '<table>\n  <tr><th>Ad</th><th>Puan</th></tr>\n  <tr><td>Ayşe</td><td>95</td></tr>\n</table>',
    noteTip: 'Tablolara CSS ile border-collapse: collapse eklemek modern ve keskin kenarlıklar sağlar.',
    exampleTitle: 'Öğrenci Not Tablosu',
    exampleCode:
      '<style>\n  table { width:100%; border-collapse:collapse; }\n  th { background:#04AA6D; color:white; padding:10px; text-align:left; }\n  td { border:1px solid #ddd; padding:9px; }\n</style>\n<table>\n  <tr><th>Öğrenci</th><th>Ders</th><th>Not</th></tr>\n  <tr><td>Ahmet</td><td>SQL</td><td>92</td></tr>\n  <tr><td>Zeynep</td><td>HTML</td><td>98</td></tr>\n</table>',
    tryItMode: 'WEB_HTML_CSS_JS',
    tryItPayload:
      '<!DOCTYPE html><html><meta name="viewport" content="width=device-width, initial-scale=1.0"><body style="font-family:-apple-system,sans-serif;padding:14px;">\n<style>\n  table { width:100%; border-collapse:collapse; }\n  th { background:#04AA6D; color:white; padding:10px; text-align:left; }\n  td { border:1px solid #ddd; padding:9px; }\n  tr:nth-child(even) { background:#f2f2f2; }\n</style>\n<h3 style="margin-top:0;">d3school Not Listesi</h3>\n<table>\n  <tr><th>Öğrenci</th><th>Ders</th><th>Not</th></tr>\n  <tr><td>Ahmet</td><td>SQL</td><td>92</td></tr>\n  <tr><td>Zeynep</td><td>HTML</td><td>98</td></tr>\n  <tr><td>Can</td><td>CSS</td><td>88</td></tr>\n</table>\n</body></html>',
  },
  {
    id: 'html_forms',
    subject: 'HTML',
    title: 'HTML Formlar',
    summary: 'Formlar kullanıcıdan metin, sayı veya seçim bilgisi almak için <form>, <input> ve <button> etiketlerini kullanır.',
    explanation: [
      'type="text" metinsel alan, type="number" sayısal alan oluşturur.',
      '<label> etiketi erişilebilirlik sağlar ve kullanıcı deneyimini iyileştirir.',
    ],
    syntaxTitle: 'Form Sözdizimi',
    syntaxCode: '<form>\n  <label>Ad:</label>\n  <input type="text" placeholder="Adınız">\n  <input type="number" value="3">\n</form>',
    noteTip: 'Doğru input tipini seçmek iOS ve Android cihazlarda otomatik olarak sayısal veya metinsel klavye açılmasını sağlar.',
    exampleTitle: 'Etkileşimli Kayıt Formu',
    exampleCode:
      '<form onsubmit="event.preventDefault(); sonuc.innerText=\'Merhaba \' + ad.value;">\n  <input id="ad" placeholder="Ad Soyad">\n  <button type="submit">Gönder</button>\n</form>\n<p id="sonuc"></p>',
    tryItMode: 'WEB_HTML_CSS_JS',
    tryItPayload:
      '<!DOCTYPE html><html><meta name="viewport" content="width=device-width, initial-scale=1.0"><body style="font-family:-apple-system,sans-serif;padding:16px;">\n<h3 style="color:#282A35;margin-top:0;">Kayıt Formu</h3>\n<form onsubmit="event.preventDefault(); document.getElementById(\'sonuc\').innerText=\'Hoş geldin, \' + document.getElementById(\'ad\').value + \' (Yaş: \' + document.getElementById(\'yas\').value + \')!\';">\n  <input id="ad" placeholder="Ad Soyad" style="padding:10px;width:90%;margin-bottom:10px;border:1px solid #ccc;border-radius:6px;font-size:15px;"><br>\n  <input id="yas" type="number" placeholder="Yaş" value="21" style="padding:10px;width:90%;margin-bottom:10px;border:1px solid #ccc;border-radius:6px;font-size:15px;"><br>\n  <button type="submit" style="background:#04AA6D;color:#fff;border:none;padding:10px 20px;border-radius:6px;font-size:15px;font-weight:bold;">Kaydet</button>\n</form>\n<p id="sonuc" style="color:#04AA6D;font-weight:bold;margin-top:12px;"></p>\n</body></html>',
  },

  // =========================== CSS ===========================
  {
    id: 'css_intro',
    subject: 'CSS',
    title: 'CSS Giriş ve Kutu Modeli',
    summary: 'CSS (Cascading Style Sheets), HTML elemanlarının renk, yazı tipi, kenar boşluğu ve düzenini belirler.',
    explanation: [
      "Her HTML öğesi CSS'de bir kutu olarak düşünülür: içerik (content), iç boşluk (padding), kenarlık (border) ve dış boşluk (margin).",
      'Sınıf seçiciler nokta (.) ile, kimlik seçiciler ise diyez (#) ile tanımlanır.',
    ],
    syntaxTitle: 'CSS Kural Yapısı',
    syntaxCode: '.kart {\n  background-color: #D9EEE1;\n  padding: 16px;\n  border-left: 5px solid #04AA6D;\n  border-radius: 8px;\n}',
    noteTip: 'box-sizing: border-box; kullanmak padding ve border değerlerinin toplam genişliği bozmasını önler.',
    exampleTitle: 'W3Schools Tarzı Bilgi Kartı',
    exampleCode:
      '<style>\n  .kutu {\n    background:#D9EEE1;\n    border-left:6px solid #04AA6D;\n    padding:16px;\n    border-radius:8px;\n  }\n</style>\n<div class="kutu">\n  <h2>CSS Kutu Modeli</h2>\n  <p>padding ve border-left ile tasarlandı.</p>\n</div>',
    tryItMode: 'WEB_HTML_CSS_JS',
    tryItPayload:
      '<!DOCTYPE html><html><meta name="viewport" content="width=device-width, initial-scale=1.0"><body style="padding:16px;background:#f8f9fa;font-family:-apple-system,sans-serif;">\n<style>\n  .kutu {\n    background:#D9EEE1;\n    border-left:6px solid #04AA6D;\n    padding:16px;\n    border-radius:8px;\n    box-shadow:0 2px 8px rgba(0,0,0,0.08);\n  }\n</style>\n<div class="kutu">\n  <h2 style="margin-top:0;color:#282A35;">CSS Kutu Modeli</h2>\n  <p style="margin-bottom:0;">Renkleri veya padding değerini değiştirip yeniden çalıştırın!</p>\n</div>\n</body></html>',
  },
  {
    id: 'css_flexbox',
    subject: 'CSS',
    title: 'CSS Flexbox Düzeni',
    summary: 'Flexbox, öğeleri yatay veya dikey eksende kolayca hizalamak için kullanılan modern CSS modülüdür.',
    explanation: [
      'Kapsayıcıya display: flex; verildiğinde içindeki tüm alt öğeler esnek kutulara dönüşür.',
      'justify-content ana eksendeki hizalamayı, align-items çapraz eksendeki hizalamayı, gap ise öğeler arası boşluğu kontrol eder.',
    ],
    syntaxTitle: 'Flexbox Sözdizimi',
    syntaxCode: '.kapsayici {\n  display: flex;\n  justify-content: space-between;\n  gap: 12px;\n}',
    noteTip: 'flex-wrap: wrap; ekleyerek dar mobil ekranlarda kartların otomatik alt satıra geçmesini sağlayabilirsiniz.',
    exampleTitle: 'Esnek Kart Satırı',
    exampleCode:
      '<style>\n  .row { display:flex; gap:10px; flex-wrap:wrap; }\n  .card { flex:1; background:#282A35; color:#fff; padding:18px; border-radius:10px; text-align:center; }\n</style>\n<div class="row">\n  <div class="card" style="background:#04AA6D;">SQL</div>\n  <div class="card">HTML</div>\n  <div class="card" style="background:#FFF4A3;color:#282A35;">CSS</div>\n</div>',
    tryItMode: 'WEB_HTML_CSS_JS',
    tryItPayload:
      '<!DOCTYPE html><html><meta name="viewport" content="width=device-width, initial-scale=1.0"><body style="padding:16px;font-family:-apple-system,sans-serif;">\n<style>\n  .row { display:flex; gap:10px; flex-wrap:wrap; }\n  .card { flex:1; min-width:85px; background:#282A35; color:#fff; padding:20px; border-radius:10px; text-align:center; font-weight:bold; }\n</style>\n<h3 style="margin-top:0;">Flexbox Kartları</h3>\n<div class="row">\n  <div class="card" style="background:#04AA6D;">SQL</div>\n  <div class="card">HTML</div>\n  <div class="card" style="background:#FFF4A3;color:#282A35;">CSS</div>\n</div>\n</body></html>',
  },

  // =========================== JAVASCRIPT ===========================
  {
    id: 'js_intro',
    subject: 'JAVASCRIPT',
    title: 'JavaScript Giriş ve DOM',
    summary: 'JavaScript, web sayfalarına etkileşim ekleyen ve HTML içeriğini dinamik olarak değiştiren dildir.',
    explanation: [
      "Modern JavaScript'te değişken tanımlamak için let (değişebilir) ve const (sabit) anahtar kelimeleri kullanılır.",
      'document.getElementById() ile sayfadaki bir HTML öğesine erişip içeriğini anlık olarak güncelleyebilirsiniz.',
    ],
    syntaxTitle: 'Değişken ve Fonksiyon',
    syntaxCode: "let sayac = 0;\nfunction artir() {\n  sayac++;\n  document.getElementById('deger').innerText = sayac;\n}",
    noteTip: 'Web Canlı Editör sekmesinde JavaScript kodları iOS üzerinde gerçek zamanlı olarak çalışır!',
    exampleTitle: 'Canlı Sayaç Uygulaması',
    exampleCode:
      '<h2 id="sayi">0</h2>\n<button onclick="artir()">+1 Artır</button>\n<script>\n  let n = 0;\n  function artir() {\n    n++;\n    document.getElementById(\'sayi\').innerText = n;\n  }\n</script>',
    tryItMode: 'WEB_HTML_CSS_JS',
    tryItPayload:
      '<!DOCTYPE html><html><meta name="viewport" content="width=device-width, initial-scale=1.0"><body style="font-family:-apple-system,sans-serif;text-align:center;padding:24px;">\n<h1 id="sayi" style="font-size:48px;color:#04AA6D;margin:8px;">0</h1>\n<button onclick="degistir(-1)" style="padding:12px 22px;font-size:18px;border:none;border-radius:8px;background:#282A35;color:#fff;font-weight:bold;">-1</button>\n<button onclick="degistir(1)" style="padding:12px 22px;font-size:18px;border:none;border-radius:8px;background:#04AA6D;color:#fff;margin-left:10px;font-weight:bold;">+1</button>\n<script>\n  let n = 0;\n  function degistir(fark) {\n    n += fark;\n    document.getElementById(\'sayi\').innerText = n;\n  }\n</script>\n</body></html>',
  },
  {
    id: 'js_arrays',
    subject: 'JAVASCRIPT',
    title: 'JavaScript Diziler ve Filtreleme',
    summary: 'Diziler birden fazla değeri tek bir değişkende saklar; map(), filter() ve reduce() ile güçlü veri işlemleri yapılır.',
    explanation: [
      'Bir sayı dizisinin ortalamasını hesaplamak veya belirli bir eşiğin üstündeki değerleri filtrelemek yalnızca birkaç satır kod alır.',
      'filter() orijinal diziyi bozmadan koşula uyan elemanlardan yeni bir dizi döndürür.',
    ],
    syntaxTitle: 'Dizi İşlemleri',
    syntaxCode: 'const notlar = [70, 85, 92, 60];\nconst gecenler = notlar.filter(n => n >= 70);',
    noteTip: 'reduce() metodu dizideki tüm sayıları tek bir toplam veya ortalama değerine indirgemek için idealdir.',
    exampleTitle: 'Not Ortalaması Hesaplayıcı',
    exampleCode:
      'const notlar = [75, 88, 94, 62, 100];\nconst toplam = notlar.reduce((a, b) => a + b, 0);\nconst ort = (toplam / notlar.length).toFixed(1);',
    tryItMode: 'WEB_HTML_CSS_JS',
    tryItPayload:
      '<!DOCTYPE html><html><meta name="viewport" content="width=device-width, initial-scale=1.0"><body style="font-family:-apple-system,sans-serif;padding:18px;">\n<h3 style="color:#282A35;margin-top:0;">JS Dizi Analizi</h3>\n<div id="rapor" style="background:#D9EEE1;padding:14px;border-radius:8px;line-height:1.7;"></div>\n<script>\n  const notlar = [75, 88, 94, 62, 100];\n  const toplam = notlar.reduce((a, b) => a + b, 0);\n  const ort = (toplam / notlar.length).toFixed(1);\n  const yuksek = notlar.filter(n => n >= 85);\n  document.getElementById(\'rapor\').innerHTML =\n    \'Tüm Notlar: \' + notlar.join(\', \') +\n    \'<br>Ortalama: <b>\' + ort + \'</b>\' +\n    \'<br>85 ve Üstü: <b>\' + yuksek.join(\', \') + \'</b>\';\n</script>\n</body></html>',
  },

  // =========================== PYTHON ===========================
  {
    id: 'py_intro',
    subject: 'PYTHON',
    title: 'Python Giriş ve Döngüler',
    summary: 'Python sade sözdizimi ile veri bilimi, web geliştirme ve otomasyon alanlarında en popüler dillerden biridir.',
    explanation: [
      "Python'da kod blokları süslü parantez yerine girintileme (4 boşluk) ile belirlenir.",
      'List comprehension ve f-string özellikleri sayesinde çok kısa ve okunabilir kodlar yazılabilir.',
    ],
    syntaxTitle: 'Python Döngü ve f-string',
    syntaxCode: "diller = ['SQL', 'HTML', 'Python']\nfor dil in diller:\n    print(f'Öğreniyorum: {dil}')",
    noteTip: "Python'da veri tipleri dinamik olarak atanır; değişken tanımlarken tip yazmanız gerekmez.",
    exampleTitle: 'Liste Filtreleme ve Ortalama',
    exampleCode:
      "puanlar = [78, 92, 85, 64, 96]\nortalama = sum(puanlar) / len(puanlar)\nbasarili = [p for p in puanlar if p >= 80]\n\nprint(f'Ortalama: {ortalama:.1f}')\nprint(f'80+ Puanlar: {basarili}')",
    tryItMode: 'PYTHON_OUTPUT',
    tryItPayload: 'SELECT ROUND(AVG(yas), 1) AS ort_yas, COUNT(*) AS kisi_sayisi FROM musteriler;',
    expectedOutput: 'Ortalama: 83.0\n80+ Puanlar: [92, 85, 96]',
  },
  {
    id: 'py_sqlite',
    subject: 'PYTHON',
    title: 'Python ile Otomatik SQLite',
    summary: "Python'un dahili sqlite3 modülü ile sayısal ve metinsel alanlara göre dinamik tablolar oluşturabilirsiniz.",
    explanation: [
      "sqlite3.connect('d3school.db') komutu tek satırda dosya tabanlı bir SQLite veritabanı açar veya oluşturur.",
      "Sayısal ve metinsel alan sayılarına göre döngüyle sütun listesi üretip CREATE TABLE sorgusunu dinamik oluşturmak mümkündür — tıpkı d3school'un 'DB Oluştur' sekmesindeki motor gibi!",
    ],
    syntaxTitle: 'Python sqlite3 Dinamik Tablo',
    syntaxCode: "import sqlite3\nconn = sqlite3.connect('d3school.db')\ncur = conn.cursor()\ncur.execute('CREATE TABLE ...')",
    noteTip: "Bu dersin SQL karşılığını 'Kendin Dene »' ile hemen SQLite editöründe çalıştırabilirsiniz.",
    exampleTitle: 'Sayısal & Metinsel Alanlarla Otomatik Tablo',
    exampleCode:
      "import sqlite3\n\nconn = sqlite3.connect(':memory:')\ncur = conn.cursor()\ncur.execute('''\n    CREATE TABLE otomatik_veri (\n        id INTEGER PRIMARY KEY AUTOINCREMENT,\n        sayisal_1 INTEGER,\n        metin_1 TEXT\n    )\n''')\ncur.executemany(\n    'INSERT INTO otomatik_veri (sayisal_1, metin_1) VALUES (?, ?)',\n    [(85, 'İstanbul'), (92, 'Ankara'), (78, 'İzmir')]\n)\nprint(cur.execute('SELECT * FROM otomatik_veri').fetchall())",
    tryItMode: 'SQL',
    tryItPayload:
      "CREATE TABLE IF NOT EXISTS py_ornek (\n    id INTEGER PRIMARY KEY AUTOINCREMENT,\n    sayisal_1 INTEGER,\n    metin_1 TEXT\n);\nDELETE FROM py_ornek;\nINSERT INTO py_ornek (sayisal_1, metin_1) VALUES (85, 'İstanbul'), (92, 'Ankara'), (78, 'İzmir');\nSELECT * FROM py_ornek;",
    expectedOutput: "[(1, 85, 'İstanbul'), (2, 92, 'Ankara'), (3, 78, 'İzmir')]",
  },
];

export const QUIZZES: QuizQuestion[] = [
  {
    id: 'q_sql_1',
    subject: 'SQL',
    question: 'Bir tablodan tüm sütunları ve tüm satırları seçmek için hangi SQL sorgusu kullanılır?',
    options: [
      'GET * FROM musteriler;',
      'SELECT * FROM musteriler;',
      'EXTRACT ALL FROM musteriler;',
      'OPEN musteriler;',
    ],
    correctIndex: 1,
    explanation: "SQL'de veri seçmek için SELECT, tüm sütunları seçmek için * (yıldız) kullanılır.",
  },
  {
    id: 'q_sql_2',
    subject: 'SQL',
    question: "SQL'de sorgu sonuçlarını büyükten küçüğe (azalan) sıralamak için hangisi kullanılır?",
    options: ['SORT BY fiyat DOWN', 'ORDER BY fiyat ASC', 'ORDER BY fiyat DESC', 'GROUP BY fiyat DESC'],
    correctIndex: 2,
    explanation: 'ORDER BY ... DESC büyükten küçüğe, ASC ise küçükten büyüğe sıralar.',
  },
  {
    id: 'q_sql_3',
    subject: 'SQL',
    question: "SQLite'da metinsel veriler için hangi sütun veri tipi kullanılır?",
    options: ['INTEGER', 'REAL', 'TEXT', 'BOOLEAN'],
    correctIndex: 2,
    explanation: "SQLite'da metinsel alanlar TEXT, tam sayılar INTEGER, ondalıklı sayılar REAL olarak tanımlanır.",
  },
  {
    id: 'q_sql_4',
    subject: 'SQL',
    question: 'Aşağıdaki sorgu ne döndürür?',
    codeSnippet: 'SELECT sehir, COUNT(*) FROM musteriler GROUP BY sehir;',
    options: [
      'Sadece ilk şehrin adını',
      'Her şehirdeki müşteri sayısını',
      'Tüm müşterilerin yaş toplamını',
      'Müşteri tablosunu siler',
    ],
    correctIndex: 1,
    explanation: 'GROUP BY sehir verileri şehirlere göre gruplar, COUNT(*) her gruptaki kayıt adedini sayar.',
  },
  {
    id: 'q_sql_5',
    subject: 'SQL',
    question: 'Tablodaki mevcut bir kaydı değiştirmek için hangi SQL komutu kullanılır?',
    options: ['MODIFY', 'CHANGE', 'UPDATE', 'INSERT'],
    correctIndex: 2,
    explanation: 'Mevcut kayıtları güncellemek için UPDATE tablo SET sutun = deger WHERE kosul; kullanılır.',
  },
  {
    id: 'q_html_1',
    subject: 'HTML',
    question: "HTML'de en büyük başlık etiketi hangisidir?",
    options: ['<heading>', '<h6>', '<h1>', '<head>'],
    correctIndex: 2,
    explanation: '<h1> en büyük ve en önemli başlık, <h6> ise en küçük başlık düzeyidir.',
  },
  {
    id: 'q_html_2',
    subject: 'HTML',
    question: 'HTML tablosunda yeni bir satır tanımlamak için hangi etiket kullanılır?',
    options: ['<td>', '<tr>', '<th>', '<row>'],
    correctIndex: 1,
    explanation: '<tr> (table row) tablo satırını, <td> ise satır içindeki veri hücresini belirtir.',
  },
  {
    id: 'q_css_1',
    subject: 'CSS',
    question: "CSS'de bir öğenin iç boşluğunu ayarlayan özellik hangisidir?",
    options: ['margin', 'spacing', 'padding', 'border'],
    correctIndex: 2,
    explanation: 'padding içerik ile kenarlık arasındaki iç boşluğu, margin ise dış boşluğu belirler.',
  },
  {
    id: 'q_css_2',
    subject: 'CSS',
    question: 'Bir kapsayıcıyı Flexbox düzenine geçirmek için hangi CSS kuralı yazılır?',
    options: ['layout: flex;', 'display: flex;', 'position: flex;', 'flex: block;'],
    correctIndex: 1,
    explanation: 'display: flex; kapsayıcıyı esnek kutu (Flexbox) düzenine geçirir.',
  },
  {
    id: 'q_js_1',
    subject: 'JAVASCRIPT',
    question: "JavaScript'te değeri sonradan değiştirilemeyecek sabit değişken hangi anahtar kelime ile tanımlanır?",
    options: ['var', 'let', 'const', 'static'],
    correctIndex: 2,
    explanation: 'const ile tanımlanan değişkenlere yeniden atama yapılamaz.',
  },
  {
    id: 'q_py_1',
    subject: 'PYTHON',
    question: "Python'da dahili SQLite veritabanı işlemleri için hangi modül içe aktarılır?",
    options: ['import sql', 'import sqlite3', 'import db_lite', 'import mysql'],
    correctIndex: 1,
    explanation: 'Python standart kütüphanesi sqlite3 modülünü dahili olarak içerir.',
  },
];

export const EXERCISES: CodeExercise[] = [
  {
    id: 'ex_sql_1',
    subject: 'SQL',
    title: 'SQL Alıştırma 1: Veri Seçme',
    prompt: 'musteriler tablosundaki tüm kayıtları getiren eksik anahtar kelimeyi yazın.',
    codeBeforeBlank: '',
    codeAfterBlank: ' * FROM musteriler;',
    acceptedAnswers: ['SELECT'],
    hint: 'Veri seçme komutu S harfi ile başlar.',
  },
  {
    id: 'ex_sql_2',
    subject: 'SQL',
    title: 'SQL Alıştırma 2: Koşullu Filtreleme',
    prompt: "Şehri 'İstanbul' olan müşterileri filtrelemek için boşluğu doldurun.",
    codeBeforeBlank: 'SELECT * FROM musteriler ',
    codeAfterBlank: " sehir = 'İstanbul';",
    acceptedAnswers: ['WHERE'],
    hint: 'Koşul belirtmek için W harfiyle başlayan yan tümce kullanılır.',
  },
  {
    id: 'ex_sql_3',
    subject: 'SQL',
    title: 'SQL Alıştırma 3: Azalan Sıralama',
    prompt: 'Ürünleri fiyata göre büyükten küçüğe sıralamak için eksik kısmı tamamlayın.',
    codeBeforeBlank: 'SELECT * FROM urunler ORDER BY fiyat ',
    codeAfterBlank: ';',
    acceptedAnswers: ['DESC'],
    hint: 'Descending kelimesinin 4 harfli kısaltması.',
  },
  {
    id: 'ex_sql_4',
    subject: 'SQL',
    title: 'SQL Alıştırma 4: Tablo Oluşturma',
    prompt: 'Yeni bir tablo oluşturmak için eksik SQL ifadesini yazın.',
    codeBeforeBlank: '',
    codeAfterBlank: ' ogrenciler (id INTEGER PRIMARY KEY, ad TEXT);',
    acceptedAnswers: ['CREATE TABLE'],
    hint: 'İki kelimeden oluşur: CREATE ...',
  },
  {
    id: 'ex_html_1',
    subject: 'HTML',
    title: 'HTML Alıştırma: Paragraf Etiketi',
    prompt: 'Paragrafı kapatmak için doğru HTML etiketini yazın.',
    codeBeforeBlank: '<p>d3school ile öğreniyorum',
    codeAfterBlank: '',
    acceptedAnswers: ['</p>'],
    hint: 'Kapanış etiketleri eğik çizgi (/) içerir.',
  },
  {
    id: 'ex_css_1',
    subject: 'CSS',
    title: 'CSS Alıştırma: Metin Rengi',
    prompt: 'Metin rengini yeşil yapmak için eksik CSS özelliğini yazın.',
    codeBeforeBlank: 'h1 { ',
    codeAfterBlank: ': #04AA6D; }',
    acceptedAnswers: ['color'],
    hint: "İngilizce 'renk' kelimesi.",
  },
];

export function lessonsForSubject(subject: SubjectId): Lesson[] {
  return LESSONS.filter((l) => l.subject === subject);
}

export function searchLessons(query: string): Lesson[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  return LESSONS.filter(
    (l) =>
      l.title.toLowerCase().includes(q) ||
      l.summary.toLowerCase().includes(q) ||
      l.subject.toLowerCase().includes(q) ||
      l.exampleCode.toLowerCase().includes(q)
  );
}
