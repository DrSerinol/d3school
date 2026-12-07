import React from 'react';
import { Platform, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { CodeCard, NoteBox } from '../components/CodeCard';
import { Lesson, SUBJECTS, SubjectId, lessonsForSubject } from '../data/curriculum';
import { D3Palette } from '../theme/colors';

interface Props {
  palette: D3Palette;
  selectedSubject: SubjectId;
  selectedLessonId: string;
  onSelectSubject: (subject: SubjectId) => void;
  onSelectLesson: (lesson: Lesson) => void;
  onTryItSql: (sql: string) => void;
  onTryItWeb: (html: string) => void;
  onOpenAutoDb: () => void;
}

const MONO_FONT = Platform.OS === 'ios' ? 'Menlo' : 'monospace';

export function TutorialsScreen({
  palette,
  selectedSubject,
  selectedLessonId,
  onSelectSubject,
  onSelectLesson,
  onTryItSql,
  onTryItWeb,
  onOpenAutoDb,
}: Props) {
  const subjectLessons = lessonsForSubject(selectedSubject);
  const currentIdx = Math.max(
    0,
    subjectLessons.findIndex((l) => l.id === selectedLessonId)
  );
  const currentLesson = subjectLessons[currentIdx];

  const tryItLabel =
    currentLesson.tryItMode === 'SQL'
      ? 'SQL Editöründe Kendin Dene »'
      : currentLesson.tryItMode === 'WEB_HTML_CSS_JS'
        ? 'Canlı Web Editörde Kendin Dene »'
        : 'SQL Karşılığını Canlı Dene »';

  return (
    <View style={{ flex: 1, backgroundColor: palette.background }}>
      {/* Subject Selector */}
      <View
        style={[
          styles.subjectStrip,
          { backgroundColor: palette.surface, borderBottomColor: palette.outline },
        ]}
      >
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chipRow}>
          {SUBJECTS.map((subj) => {
            const active = subj.id === selectedSubject;
            return (
              <TouchableOpacity
                key={subj.id}
                onPress={() => onSelectSubject(subj.id)}
                style={[
                  styles.subjectChip,
                  {
                    backgroundColor: active ? palette.green : palette.surfaceVariant,
                  },
                ]}
                activeOpacity={0.8}
              >
                <Text
                  style={{
                    color: active ? '#FFFFFF' : palette.text,
                    fontWeight: active ? '800' : '600',
                    fontSize: 13,
                  }}
                >
                  {subj.title}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </View>

      {/* Chapter Strip */}
      <View style={[styles.chapterStrip, { backgroundColor: palette.surfaceVariant }]}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chipRow}>
          {subjectLessons.map((lesson, idx) => {
            const active = lesson.id === currentLesson.id;
            return (
              <TouchableOpacity
                key={lesson.id}
                onPress={() => onSelectLesson(lesson)}
                style={[
                  styles.chapterChip,
                  {
                    backgroundColor: active ? palette.darkNavy : palette.surface,
                  },
                ]}
                activeOpacity={0.8}
              >
                <Text
                  style={{
                    color: active ? '#FFFFFF' : palette.text,
                    fontWeight: active ? '700' : '500',
                    fontSize: 12,
                  }}
                >
                  {idx + 1}. {lesson.title}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </View>

      {/* Main Tutorial Body */}
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={styles.bodyContent}
      >
        <View>
          <Text style={[styles.kicker, { color: palette.green }]}>
            {selectedSubject} KONU ANLATIMI • {currentIdx + 1} / {subjectLessons.length}
          </Text>
          <Text style={[styles.lessonTitle, { color: palette.text }]}>{currentLesson.title}</Text>
        </View>

        {/* Classic W3Schools Prev / Next Buttons */}
        <View style={styles.navRow}>
          <TouchableOpacity
            disabled={currentIdx === 0}
            onPress={() => onSelectLesson(subjectLessons[currentIdx - 1])}
            style={[
              styles.navBtn,
              {
                backgroundColor: palette.green,
                opacity: currentIdx === 0 ? 0.4 : 1,
              },
            ]}
          >
            <Text style={styles.navBtnText}>❮ Önceki</Text>
          </TouchableOpacity>

          <TouchableOpacity
            disabled={currentIdx >= subjectLessons.length - 1}
            onPress={() => onSelectLesson(subjectLessons[currentIdx + 1])}
            style={[
              styles.navBtn,
              {
                backgroundColor: palette.green,
                opacity: currentIdx >= subjectLessons.length - 1 ? 0.4 : 1,
              },
            ]}
          >
            <Text style={styles.navBtnText}>Sonraki ❯</Text>
          </TouchableOpacity>
        </View>

        <NoteBox text={currentLesson.summary} palette={palette} isMint />

        <View style={styles.sectionBlock}>
          <Text style={[styles.sectionTitle, { color: palette.text }]}>Konu Anlatımı</Text>
          {currentLesson.explanation.map((p, idx) => (
            <Text key={idx} style={[styles.paragraph, { color: palette.text }]}>
              • {p}
            </Text>
          ))}
        </View>

        <CodeCard
          title={currentLesson.syntaxTitle}
          code={currentLesson.syntaxCode}
          palette={palette}
        />

        <NoteBox text={currentLesson.noteTip} palette={palette} />

        <CodeCard
          title={`Örnek Kod: ${currentLesson.exampleTitle}`}
          code={currentLesson.exampleCode}
          palette={palette}
          tryItLabel={tryItLabel}
          onTryIt={() => {
            if (currentLesson.tryItMode === 'WEB_HTML_CSS_JS') {
              onTryItWeb(currentLesson.tryItPayload);
            } else {
              onTryItSql(currentLesson.tryItPayload);
            }
          }}
        />

        {currentLesson.expectedOutput ? (
          <View style={[styles.consoleCard, { backgroundColor: palette.darkNavy }]}>
            <Text style={[styles.consoleTitle, { color: palette.cream }]}>
              Örnek Konsol Çıktısı
            </Text>
            <Text style={[styles.consoleText, { fontFamily: MONO_FONT }]}>
              {currentLesson.expectedOutput}
            </Text>
          </View>
        ) : null}

        {selectedSubject === 'SQL' ? (
          <View style={[styles.ctaCard, { backgroundColor: palette.darkNavy }]}>
            <Text style={styles.ctaTitle}>Kendi Veritabanını Otomatik Oluştur</Text>
            <Text style={styles.ctaDesc}>
              Sayısal ve metinsel alan adedi girerek örnek verili yeni bir SQLite tablosu üretip bu
              sorguları kendi tablonuzda deneyebilirsiniz.
            </Text>
            <TouchableOpacity
              onPress={onOpenAutoDb}
              style={[styles.ctaBtn, { backgroundColor: palette.green }]}
              activeOpacity={0.85}
            >
              <Text style={styles.ctaBtnText}>Otomatik DB Oluşturucuya Git »</Text>
            </TouchableOpacity>
          </View>
        ) : null}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  subjectStrip: {
    paddingVertical: 8,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  chapterStrip: {
    paddingVertical: 7,
  },
  chipRow: {
    paddingHorizontal: 12,
    gap: 8,
  },
  subjectChip: {
    borderRadius: 18,
    paddingHorizontal: 14,
    paddingVertical: 7,
  },
  chapterChip: {
    borderRadius: 16,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  bodyContent: {
    padding: 16,
    gap: 16,
    paddingBottom: 28,
  },
  kicker: {
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 0.7,
  },
  lessonTitle: {
    fontSize: 23,
    fontWeight: '800',
    marginTop: 4,
  },
  navRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  navBtn: {
    borderRadius: 6,
    paddingHorizontal: 16,
    paddingVertical: 9,
  },
  navBtnText: {
    color: '#FFFFFF',
    fontWeight: '800',
    fontSize: 13,
  },
  sectionBlock: {
    gap: 8,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '800',
  },
  paragraph: {
    fontSize: 15,
    lineHeight: 22,
  },
  consoleCard: {
    borderRadius: 8,
    padding: 14,
  },
  consoleTitle: {
    fontSize: 12,
    fontWeight: '800',
    marginBottom: 6,
  },
  consoleText: {
    color: '#FFFFFF',
    fontSize: 12.5,
    lineHeight: 18,
  },
  ctaCard: {
    borderRadius: 10,
    padding: 16,
  },
  ctaTitle: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '800',
  },
  ctaDesc: {
    color: '#D1D5DB',
    fontSize: 13,
    lineHeight: 19,
    marginTop: 4,
  },
  ctaBtn: {
    alignSelf: 'flex-start',
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 10,
    marginTop: 12,
  },
  ctaBtnText: {
    color: '#FFFFFF',
    fontWeight: '800',
    fontSize: 13.5,
  },
});
