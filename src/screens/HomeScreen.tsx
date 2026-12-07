import React, { useMemo, useState } from 'react';
import {
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { Lesson, SUBJECTS, SubjectId, lessonsForSubject, searchLessons } from '../data/curriculum';
import { D3Palette } from '../theme/colors';

interface Props {
  palette: D3Palette;
  autoTableCount: number;
  onOpenLesson: (lesson: Lesson) => void;
  onOpenSubject: (subject: SubjectId) => void;
  onOpenAutoDb: () => void;
  onOpenTestSql: (sql: string) => void;
  onOpenTestWeb: (html: string) => void;
  onOpenQuiz: () => void;
}

const MONO_FONT = Platform.OS === 'ios' ? 'Menlo' : 'monospace';

export function HomeScreen({
  palette,
  autoTableCount,
  onOpenLesson,
  onOpenSubject,
  onOpenAutoDb,
  onOpenTestSql,
  onOpenTestWeb,
  onOpenQuiz,
}: Props) {
  const [searchQuery, setSearchQuery] = useState('');
  const results = useMemo(() => searchLessons(searchQuery), [searchQuery]);

  const subjectCards: {
    subject: SubjectId;
    bg: string;
    sample: string;
    onTry: () => void;
  }[] = [
    {
      subject: 'SQL',
      bg: palette.sky,
      sample:
        "SELECT ad_soyad, sehir, bakiye\nFROM musteriler\nWHERE sehir = 'İstanbul'\nORDER BY bakiye DESC;",
      onTry: () =>
        onOpenTestSql(
          "SELECT ad_soyad, sehir, bakiye\nFROM musteriler\nWHERE sehir = 'İstanbul'\nORDER BY bakiye DESC;"
        ),
    },
    {
      subject: 'HTML',
      bg: palette.cream,
      sample:
        '<!DOCTYPE html>\n<html>\n<body>\n  <h1>d3school HTML</h1>\n  <p>Canlı düzenle ve test et!</p>\n</body>\n</html>',
      onTry: () => onOpenTestWeb(lessonsForSubject('HTML')[0].tryItPayload),
    },
    {
      subject: 'CSS',
      bg: palette.pink,
      sample:
        '.kutu {\n  background: #D9EEE1;\n  border-left: 6px solid #04AA6D;\n  padding: 16px;\n}',
      onTry: () => onOpenTestWeb(lessonsForSubject('CSS')[0].tryItPayload),
    },
    {
      subject: 'JAVASCRIPT',
      bg: palette.softGray,
      sample:
        "let sayac = 0;\nfunction artir() {\n  sayac++;\n  document.getElementById('sayi').innerText = sayac;\n}",
      onTry: () => onOpenTestWeb(lessonsForSubject('JAVASCRIPT')[0].tryItPayload),
    },
    {
      subject: 'PYTHON',
      bg: '#E2E8F0',
      sample:
        "import sqlite3\nconn = sqlite3.connect('d3school.db')\n# Dinamik sayısal & metinsel alanlar",
      onTry: () => {
        const pyLessons = lessonsForSubject('PYTHON');
        onOpenTestSql(pyLessons[pyLessons.length - 1].tryItPayload);
      },
    },
  ];

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: palette.background }}
      contentContainerStyle={{ paddingBottom: 24 }}
      keyboardShouldPersistTaps="handled"
    >
      {/* W3Schools Iconic Dark Hero */}
      <View style={[styles.hero, { backgroundColor: palette.darkNavy }]}>
        <Text style={styles.heroTitle}>Kodlamayı Öğren</Text>
        <Text style={[styles.heroSubtitle, { color: palette.cream }]}>
          d3school — Konu Anlatımı, Örnek Kod, Otomatik Veritabanı ve Canlı Test Platformu
        </Text>

        <TextInput
          value={searchQuery}
          onChangeText={setSearchQuery}
          placeholder="Ders ara: SELECT, JOIN, HTML, Flexbox..."
          placeholderTextColor="#6B7280"
          style={styles.searchInput}
          returnKeyType="search"
        />

        {searchQuery.trim().length > 0 ? (
          results.length > 0 ? (
            <View style={styles.searchDropdown}>
              {results.slice(0, 5).map((lesson) => {
                const meta = SUBJECTS.find((s) => s.id === lesson.subject)!;
                return (
                  <TouchableOpacity
                    key={lesson.id}
                    onPress={() => {
                      setSearchQuery('');
                      onOpenLesson(lesson);
                    }}
                    style={styles.searchRow}
                    activeOpacity={0.75}
                  >
                    <View style={{ flex: 1, marginRight: 8 }}>
                      <Text style={styles.searchRowTitle}>{lesson.title}</Text>
                      <Text style={styles.searchRowSub} numberOfLines={1}>
                        {lesson.summary}
                      </Text>
                    </View>
                    <View style={[styles.subjectPill, { backgroundColor: meta.badgeBg }]}>
                      <Text style={styles.subjectPillText}>{meta.shortTitle}</Text>
                    </View>
                  </TouchableOpacity>
                );
              })}
            </View>
          ) : (
            <Text style={styles.noResultText}>"{searchQuery}" için ders bulunamadı.</Text>
          )
        ) : null}

        <View style={styles.heroBtnRow}>
          <TouchableOpacity
            onPress={onOpenAutoDb}
            style={[styles.heroBtn, { backgroundColor: palette.green }]}
            activeOpacity={0.85}
          >
            <Text style={styles.heroBtnWhiteText}>⚡ Otomatik DB</Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={onOpenQuiz}
            style={[styles.heroBtn, { backgroundColor: palette.cream }]}
            activeOpacity={0.85}
          >
            <Text style={[styles.heroBtnDarkText, { color: palette.darkNavy }]}>
              🧪 Test & Quiz
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Featured Star Card: Otomatik Veritabanı Oluşturucu */}
      <View style={[styles.autoDbCard, { backgroundColor: palette.mint }]}>
        <View style={[styles.tagChip, { backgroundColor: palette.darkNavy }]}>
          <Text style={[styles.tagChipText, { color: palette.cream }]}>
            ÖNE ÇIKAN ARAÇ • GERÇEK SQLITE
          </Text>
        </View>
        <Text style={[styles.autoDbTitle, { color: palette.darkNavy }]}>
          Otomatik Veritabanı Oluşturucu
        </Text>
        <Text style={[styles.autoDbDesc, { color: palette.darkNavy }]}>
          Sayısal ve metinsel alan adetlerini girin; d3school sizin için otomatik SQLite tablosu
          oluştursun, içine gerçekçi örnek veriler eklesin ve canlı SQL testine hazır hale getirsin!
        </Text>

        <View style={styles.pillRow}>
          {['Sayısal Alan (INT/REAL)', 'Metinsel Alan (TEXT)', 'Otomatik Örnek Veri'].map(
            (label) => (
              <View key={label} style={styles.featurePill}>
                <Text style={[styles.featurePillText, { color: palette.darkNavy }]}>{label}</Text>
              </View>
            )
          )}
        </View>

        <TouchableOpacity
          onPress={onOpenAutoDb}
          style={[styles.primaryCta, { backgroundColor: palette.green }]}
          activeOpacity={0.85}
        >
          <Text style={styles.primaryCtaText}>
            Veritabanı Oluşturmaya Başla »{autoTableCount > 0 ? ` (${autoTableCount} tablo)` : ''}
          </Text>
        </TouchableOpacity>
      </View>

      {/* Iconic W3Schools Stacked Colorful Subject Sections */}
      {subjectCards.map((item) => {
        const meta = SUBJECTS.find((s) => s.id === item.subject)!;
        return (
          <View key={item.subject} style={[styles.subjectSection, { backgroundColor: item.bg }]}>
            <Text style={[styles.subjectTitle, { color: palette.darkNavy }]}>{meta.title}</Text>
            <Text style={[styles.subjectTagline, { color: palette.darkNavy }]}>{meta.tagline}</Text>

            <View style={styles.miniCodeCard}>
              <Text style={[styles.miniCodeHeading, { color: palette.darkNavy }]}>
                {meta.title} Örneği:
              </Text>
              <View style={styles.miniCodeBg}>
                <Text
                  style={[
                    styles.miniCodeText,
                    { color: palette.darkNavy, fontFamily: MONO_FONT },
                  ]}
                >
                  {item.sample}
                </Text>
              </View>
            </View>

            <View style={styles.cardBtnRow}>
              <TouchableOpacity
                onPress={() => onOpenSubject(item.subject)}
                style={[styles.cardBtn, { backgroundColor: palette.green }]}
                activeOpacity={0.85}
              >
                <Text style={styles.cardBtnText}>{meta.shortTitle} Öğren</Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={item.onTry}
                style={[styles.cardBtn, { backgroundColor: palette.darkNavy }]}
                activeOpacity={0.85}
              >
                <Text style={styles.cardBtnText}>Kendin Dene »</Text>
              </TouchableOpacity>
            </View>
          </View>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  hero: {
    paddingHorizontal: 20,
    paddingVertical: 26,
    alignItems: 'center',
  },
  heroTitle: {
    color: '#FFFFFF',
    fontSize: 31,
    fontWeight: '900',
    textAlign: 'center',
  },
  heroSubtitle: {
    fontSize: 14,
    fontWeight: '600',
    textAlign: 'center',
    marginTop: 8,
    lineHeight: 20,
  },
  searchInput: {
    width: '100%',
    backgroundColor: '#FFFFFF',
    borderRadius: 26,
    paddingHorizontal: 18,
    paddingVertical: 12,
    fontSize: 14,
    color: '#282A35',
    marginTop: 18,
  },
  searchDropdown: {
    width: '100%',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 8,
    marginTop: 8,
  },
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 9,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#E5E7EB',
  },
  searchRowTitle: {
    color: '#282A35',
    fontWeight: '700',
    fontSize: 14,
  },
  searchRowSub: {
    color: '#4B5563',
    fontSize: 12,
    marginTop: 2,
  },
  subjectPill: {
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  subjectPillText: {
    color: '#282A35',
    fontSize: 11,
    fontWeight: '800',
  },
  noResultText: {
    color: '#D1D5DB',
    fontSize: 13,
    marginTop: 8,
  },
  heroBtnRow: {
    flexDirection: 'row',
    gap: 10,
    width: '100%',
    marginTop: 16,
  },
  heroBtn: {
    flex: 1,
    borderRadius: 24,
    paddingVertical: 12,
    alignItems: 'center',
  },
  heroBtnWhiteText: {
    color: '#FFFFFF',
    fontWeight: '800',
    fontSize: 13.5,
  },
  heroBtnDarkText: {
    fontWeight: '800',
    fontSize: 13.5,
  },
  autoDbCard: {
    padding: 20,
  },
  tagChip: {
    alignSelf: 'flex-start',
    borderRadius: 6,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  tagChipText: {
    fontSize: 11,
    fontWeight: '800',
  },
  autoDbTitle: {
    fontSize: 23,
    fontWeight: '900',
    marginTop: 10,
  },
  autoDbDesc: {
    fontSize: 14,
    lineHeight: 20,
    marginTop: 6,
  },
  pillRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    marginTop: 12,
  },
  featurePill: {
    backgroundColor: 'rgba(255,255,255,0.88)',
    borderRadius: 14,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  featurePillText: {
    fontSize: 11,
    fontWeight: '700',
  },
  primaryCta: {
    alignSelf: 'flex-start',
    borderRadius: 24,
    paddingHorizontal: 20,
    paddingVertical: 12,
    marginTop: 14,
  },
  primaryCtaText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '800',
  },
  subjectSection: {
    padding: 20,
  },
  subjectTitle: {
    fontSize: 27,
    fontWeight: '900',
  },
  subjectTagline: {
    fontSize: 14,
    marginTop: 4,
    opacity: 0.88,
  },
  miniCodeCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    padding: 14,
    marginTop: 14,
  },
  miniCodeHeading: {
    fontSize: 13,
    fontWeight: '800',
    marginBottom: 8,
  },
  miniCodeBg: {
    backgroundColor: '#F3F4F6',
    borderRadius: 6,
    padding: 10,
  },
  miniCodeText: {
    fontSize: 12,
    lineHeight: 17,
  },
  cardBtnRow: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 14,
  },
  cardBtn: {
    flex: 1,
    borderRadius: 24,
    paddingVertical: 11,
    alignItems: 'center',
  },
  cardBtnText: {
    color: '#FFFFFF',
    fontWeight: '800',
    fontSize: 13.5,
  },
});
