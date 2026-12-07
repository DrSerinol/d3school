export type ColumnKind = 'PRIMARY_KEY' | 'NUMERIC_INT' | 'NUMERIC_REAL' | 'TEXT';

export type NamingMode = 'SMART_TURKISH' | 'STANDARD';

export interface ColumnSpec {
  name: string;
  sqlType: string;
  kind: ColumnKind;
  description?: string;
}

export interface AutoDbConfig {
  tableName: string;
  numericCount: number;
  textCount: number;
  rowCount: number;
  namingMode: NamingMode;
  customNumericNames?: string[];
  customTextNames?: string[];
  seed?: number;
}

export interface GeneratedDatabasePlan {
  tableName: string;
  columns: ColumnSpec[];
  numericCount: number;
  textCount: number;
  rowCount: number;
  createTableSql: string;
  insertStatements: string[];
  fullSqlScript: string;
  sampleRows: string[][];
  suggestedQueries: { label: string; sql: string }[];
}

interface NumericTemplate {
  name: string;
  sqlType: 'INTEGER' | 'REAL';
  kind: 'NUMERIC_INT' | 'NUMERIC_REAL';
  description: string;
  generate: (rng: () => number, rowIdx: number) => string;
}

interface TextTemplate {
  name: string;
  description: string;
  generate: (rng: () => number, rowIdx: number) => string;
}

const FIRST_NAMES = [
  'Ahmet', 'Ayşe', 'Mehmet', 'Zeynep', 'Emre', 'Elif', 'Can', 'Selin',
  'Burak', 'Merve', 'Deniz', 'Ece', 'Kaan', 'Buse', 'Oğuz', 'İrem',
  'Arda', 'Ceren', 'Yusuf', 'Defne',
];

const LAST_NAMES = [
  'Yılmaz', 'Kaya', 'Demir', 'Şahin', 'Çelik', 'Yıldız', 'Aydın', 'Öztürk',
  'Arslan', 'Doğan', 'Kılıç', 'Aslan', 'Çetin', 'Kara', 'Koç', 'Kurt',
];

const CITIES = [
  'İstanbul', 'Ankara', 'İzmir', 'Bursa', 'Antalya', 'Eskişehir',
  'Konya', 'Trabzon', 'Adana', 'Samsun', 'Gaziantep', 'Kayseri',
];

const DEPARTMENTS = [
  'Bilgisayar Müh.', 'Yazılım Müh.', 'Veri Bilimi', 'Endüstri Müh.',
  'Elektrik-Elektronik', 'Yönetim Bilişim', 'Yapay Zeka', 'Siber Güvenlik',
];

const CATEGORIES = [
  'Elektronik', 'Yazılım', 'Eğitim', 'Donanım', 'Mobil', 'Bulut', 'Veritabanı', 'Ağ',
];

const STATUSES = ['Aktif', 'Tamamlandı', 'Beklemede', 'Onaylandı', 'İnceleniyor'];

const PROJECTS = [
  'Web Portalı', 'Mobil Uygulama', 'Veri Analizi', 'ERP Sistemi',
  'E-Ticaret API', 'Bulut Yedekleme', 'Yapay Zeka Botu', 'Raporlama Paneli',
];

const COMPANIES = [
  'Anadolu Tech', 'Bosphorus Soft', 'Ege Bilişim', 'Kuzey Veri',
  'Marmara Sistem', 'Atlas Yazılım', 'Yıldız Dijital', 'Pera Cloud',
];

function randInt(rng: () => number, min: number, maxExclusive: number): number {
  return min + Math.floor(rng() * (maxExclusive - min));
}

function createRng(seed?: number): () => number {
  let state = (seed ?? Date.now()) >>> 0;
  if (state === 0) state = 123456789;
  return () => {
    state = (1664525 * state + 1013904223) >>> 0;
    return state / 0x100000000;
  };
}

const NUMERIC_TEMPLATES: NumericTemplate[] = [
  {
    name: 'yas',
    sqlType: 'INTEGER',
    kind: 'NUMERIC_INT',
    description: 'Yaş (18-60)',
    generate: (rng) => String(randInt(rng, 18, 61)),
  },
  {
    name: 'puan',
    sqlType: 'REAL',
    kind: 'NUMERIC_REAL',
    description: 'Performans Puanı (40-100)',
    generate: (rng) => (Math.round((40 + rng() * 60) * 10) / 10).toFixed(1),
  },
  {
    name: 'fiyat',
    sqlType: 'REAL',
    kind: 'NUMERIC_REAL',
    description: 'Tutar / Fiyat (TL)',
    generate: (rng) => (Math.round((50 + rng() * 4950) * 100) / 100).toFixed(2),
  },
  {
    name: 'adet',
    sqlType: 'INTEGER',
    kind: 'NUMERIC_INT',
    description: 'Stok / Adet',
    generate: (rng) => String(randInt(rng, 1, 250)),
  },
  {
    name: 'maas',
    sqlType: 'INTEGER',
    kind: 'NUMERIC_INT',
    description: 'Aylık Maaş (TL)',
    generate: (rng) => String(randInt(rng, 25, 110) * 1000),
  },
  {
    name: 'yil',
    sqlType: 'INTEGER',
    kind: 'NUMERIC_INT',
    description: 'Kayıt Yılı',
    generate: (rng) => String(randInt(rng, 2019, 2027)),
  },
  {
    name: 'sure_dk',
    sqlType: 'INTEGER',
    kind: 'NUMERIC_INT',
    description: 'Süre (Dakika)',
    generate: (rng) => String(randInt(rng, 10, 360)),
  },
  {
    name: 'derece',
    sqlType: 'REAL',
    kind: 'NUMERIC_REAL',
    description: 'Değerlendirme (1.0-5.0)',
    generate: (rng) => (Math.round((1 + rng() * 4) * 10) / 10).toFixed(1),
  },
  {
    name: 'indirim_yuzde',
    sqlType: 'INTEGER',
    kind: 'NUMERIC_INT',
    description: 'İndirim Oranı (%)',
    generate: (rng) => {
      const options = [0, 5, 10, 15, 20, 25, 30];
      return String(options[randInt(rng, 0, options.length)]);
    },
  },
  {
    name: 'kod_no',
    sqlType: 'INTEGER',
    kind: 'NUMERIC_INT',
    description: 'Kayıt Kodu',
    generate: (_rng, idx) => String(1001 + idx),
  },
];

const TEXT_TEMPLATES: TextTemplate[] = [
  {
    name: 'ad_soyad',
    description: 'Ad Soyad',
    generate: (rng, idx) => {
      const first = FIRST_NAMES[(idx + randInt(rng, 0, FIRST_NAMES.length)) % FIRST_NAMES.length];
      const last = LAST_NAMES[(idx * 3 + randInt(rng, 0, LAST_NAMES.length)) % LAST_NAMES.length];
      return `${first} ${last}`;
    },
  },
  {
    name: 'sehir',
    description: 'Şehir',
    generate: (rng) => CITIES[randInt(rng, 0, CITIES.length)],
  },
  {
    name: 'bolum',
    description: 'Bölüm / Departman',
    generate: (rng) => DEPARTMENTS[randInt(rng, 0, DEPARTMENTS.length)],
  },
  {
    name: 'kategori',
    description: 'Kategori',
    generate: (rng) => CATEGORIES[randInt(rng, 0, CATEGORIES.length)],
  },
  {
    name: 'durum',
    description: 'Durum',
    generate: (rng) => STATUSES[randInt(rng, 0, STATUSES.length)],
  },
  {
    name: 'proje',
    description: 'Proje Adı',
    generate: (rng) => PROJECTS[randInt(rng, 0, PROJECTS.length)],
  },
  {
    name: 'sirket',
    description: 'Kurum / Şirket',
    generate: (rng) => COMPANIES[randInt(rng, 0, COMPANIES.length)],
  },
  {
    name: 'eposta',
    description: 'E-posta',
    generate: (_rng, idx) => `kullanici${idx + 1}@d3school.edu.tr`,
  },
  {
    name: 'kod_etiket',
    description: 'Etiket Kodu',
    generate: (rng, idx) => {
      const prefixes = ['TR', 'DB', 'PRJ', 'KOD'];
      return `${prefixes[randInt(rng, 0, prefixes.length)]}-${100 + idx}`;
    },
  },
  {
    name: 'aciklama',
    description: 'Kısa Açıklama',
    generate: (rng, idx) => {
      const notes = [
        'Otomatik oluşturulan örnek kayıt',
        'Test verisi doğrulandı',
        'Örnek analiz satırı',
        'Sorgu testi için hazır',
      ];
      return `${notes[randInt(rng, 0, notes.length)]} #${idx + 1}`;
    },
  },
];

export function sanitizeIdentifier(raw: string, fallback: string): string {
  const mapped = raw
    .trim()
    .toLowerCase()
    .replace(/ç/g, 'c')
    .replace(/ğ/g, 'g')
    .replace(/ı/g, 'i')
    .replace(/i̇/g, 'i')
    .replace(/ö/g, 'o')
    .replace(/ş/g, 's')
    .replace(/ü/g, 'u')
    .replace(/[^a-z0-9_]+/g, '_')
    .replace(/^_+|_+$/g, '');

  if (!mapped) return fallback;
  const safe = /^[0-9]/.test(mapped) ? `t_${mapped}` : mapped;
  if (safe.startsWith('sqlite_') || safe.startsWith('_d3_')) {
    return `tablo_${safe}`;
  }
  return safe;
}

function makeUniqueName(candidate: string, used: Set<string>): string {
  if (!used.has(candidate)) return candidate;
  let suffix = 2;
  while (used.has(`${candidate}_${suffix}`)) {
    suffix++;
  }
  return `${candidate}_${suffix}`;
}

export function generateAutoDatabasePlan(config: AutoDbConfig): GeneratedDatabasePlan {
  const safeNumericCount = Math.max(0, Math.min(15, Math.floor(config.numericCount)));
  const safeTextCount = Math.max(0, Math.min(15, Math.floor(config.textCount)));
  if (safeNumericCount + safeTextCount <= 0) {
    throw new Error('En az 1 adet sayısal veya metinsel alan girmelisiniz.');
  }

  const safeRowCount = Math.max(1, Math.min(100, Math.floor(config.rowCount)));
  const tableName = sanitizeIdentifier(config.tableName, 'otomatik_tablo');
  const rng = createRng(config.seed);

  const usedNames = new Set<string>(['id']);
  const columns: ColumnSpec[] = [
    {
      name: 'id',
      sqlType: 'INTEGER PRIMARY KEY AUTOINCREMENT',
      kind: 'PRIMARY_KEY',
      description: 'Birincil Anahtar',
    },
  ];

  const numericGens: ((rng: () => number, rowIdx: number) => string)[] = [];
  const textGens: ((rng: () => number, rowIdx: number) => string)[] = [];

  for (let i = 0; i < safeNumericCount; i++) {
    const template = NUMERIC_TEMPLATES[i % NUMERIC_TEMPLATES.length];
    const custom = config.customNumericNames?.[i]?.trim();
    const baseName = custom
      ? sanitizeIdentifier(custom, `sayisal_${i + 1}`)
      : config.namingMode === 'STANDARD'
        ? `sayisal_${i + 1}`
        : i < NUMERIC_TEMPLATES.length
          ? template.name
          : `${template.name}_${i + 1}`;
    const uniqueName = makeUniqueName(baseName, usedNames);
    usedNames.add(uniqueName);
    columns.push({
      name: uniqueName,
      sqlType: template.sqlType,
      kind: template.kind,
      description: template.description,
    });
    numericGens.push(template.generate);
  }

  for (let i = 0; i < safeTextCount; i++) {
    const template = TEXT_TEMPLATES[i % TEXT_TEMPLATES.length];
    const custom = config.customTextNames?.[i]?.trim();
    const baseName = custom
      ? sanitizeIdentifier(custom, `metin_${i + 1}`)
      : config.namingMode === 'STANDARD'
        ? `metin_${i + 1}`
        : i < TEXT_TEMPLATES.length
          ? template.name
          : `${template.name}_${i + 1}`;
    const uniqueName = makeUniqueName(baseName, usedNames);
    usedNames.add(uniqueName);
    columns.push({
      name: uniqueName,
      sqlType: 'TEXT',
      kind: 'TEXT',
      description: template.description,
    });
    textGens.push(template.generate);
  }

  const colDefs = columns.map((c) => `    ${c.name} ${c.sqlType}`).join(',\n');
  const createTableSql = `CREATE TABLE IF NOT EXISTS ${tableName} (\n${colDefs}\n);`;

  const insertCols = columns.slice(1);
  const colListStr = insertCols.map((c) => c.name).join(', ');
  const insertStatements: string[] = [];
  const sampleRows: string[][] = [];

  for (let rowIdx = 0; rowIdx < safeRowCount; rowIdx++) {
    const displayRow: string[] = [String(rowIdx + 1)];
    const sqlVals: string[] = [];

    for (let nIdx = 0; nIdx < safeNumericCount; nIdx++) {
      const val = numericGens[nIdx](rng, rowIdx);
      displayRow.push(val);
      sqlVals.push(val);
    }

    for (let tIdx = 0; tIdx < safeTextCount; tIdx++) {
      const val = textGens[tIdx](rng, rowIdx);
      displayRow.push(val);
      sqlVals.push(`'${val.replace(/'/g, "''")}'`);
    }

    sampleRows.push(displayRow);
    insertStatements.push(`INSERT INTO ${tableName} (${colListStr}) VALUES (${sqlVals.join(', ')});`);
  }

  const fullSqlScript = [
    `-- d3school Otomatik Veritabanı Oluşturucu`,
    `-- Tablo: ${tableName} | Sayısal Alan: ${safeNumericCount} | Metinsel Alan: ${safeTextCount} | Kayıt: ${safeRowCount}`,
    createTableSql,
    '',
    ...insertStatements,
  ].join('\n');

  const firstNum = columns.find((c) => c.kind === 'NUMERIC_INT' || c.kind === 'NUMERIC_REAL');
  const firstText = columns.find((c) => c.kind === 'TEXT');

  const suggestedQueries: { label: string; sql: string }[] = [
    { label: 'Tüm Kayıtlar', sql: `SELECT * FROM ${tableName};` },
    { label: 'Kayıt Sayısı', sql: `SELECT COUNT(*) AS toplam_kayit FROM ${tableName};` },
  ];

  if (firstNum) {
    suggestedQueries.push({
      label: `${firstNum.name} Sırala`,
      sql: `SELECT * FROM ${tableName} ORDER BY ${firstNum.name} DESC;`,
    });
    suggestedQueries.push({
      label: `${firstNum.name} İstatistik`,
      sql: `SELECT MIN(${firstNum.name}) AS en_kucuk, MAX(${firstNum.name}) AS en_buyuk, ROUND(AVG(${firstNum.name}), 2) AS ortalama FROM ${tableName};`,
    });
  }
  if (firstText) {
    suggestedQueries.push({
      label: `${firstText.name} Grupla`,
      sql: `SELECT ${firstText.name}, COUNT(*) AS adet FROM ${tableName} GROUP BY ${firstText.name} ORDER BY adet DESC;`,
    });
  }
  suggestedQueries.push({ label: 'İlk 5 Kayıt', sql: `SELECT * FROM ${tableName} LIMIT 5;` });

  return {
    tableName,
    columns,
    numericCount: safeNumericCount,
    textCount: safeTextCount,
    rowCount: safeRowCount,
    createTableSql,
    insertStatements,
    fullSqlScript,
    sampleRows,
    suggestedQueries,
  };
}
