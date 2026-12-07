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
import { WebView } from 'react-native-webview';
import { NoteBox } from '../components/CodeCard';
import { SqlTable } from '../components/SqlTable';
import { EXERCISES, QUIZZES, SUBJECTS, SubjectId, lessonsForSubject } from '../data/curriculum';
import { SqlExecutionResult, TableSummary } from '../db/databaseManager';
import { D3Palette } from '../theme/colors';

export type PlaygroundSubTab = 'SQL' | 'WEB' | 'QUIZ';

interface Props {
  palette: D3Palette;
  activeSubTab: PlaygroundSubTab;
  onSelectSubTab: (tab: PlaygroundSubTab) => void;
  sqlQuery: string;
  onSqlQueryChange: (q: string) => void;
  sqlResult: SqlExecutionResult | null;
  tables: TableSummary[];
  activeTableName: string | null;
  onSelectTable: (table: TableSummary) => void;
  onRunSql: (sql: string) => void;
  onResetDefaultTables: () => void;
  webCode: string;
  onWebCodeChange: (html: string) => void;
  webRenderVersion: number;
  onRunWeb: () => void;
}

const MONO_FONT = Platform.OS === 'ios' ? 'Menlo' : 'monospace';

export function TestPlaygroundScreen(props: Props) {
  const { palette, activeSubTab, onSelectSubTab } = props;

  return (
    <View style={{ flex: 1, backgroundColor: palette.background }}>
      {/* Sub-tab bar */}
      <View
        style={[
          styles.subTabBar,
          { backgroundColor: palette.surface, borderBottomColor: palette.outline },
        ]}
      >
        {(
          [
            { id: 'SQL', label: 'SQL Test' },
            { id: 'WEB', label: 'Web Editör' },
            { id: 'QUIZ', label: 'Quiz & Alıştırma' },
          ] as { id: PlaygroundSubTab; label: string }[]
        ).map((tab) => {
          const active = tab.id === activeSubTab;
          return (
            <TouchableOpacity
              key={tab.id}
              onPress={() => onSelectSubTab(tab.id)}
              style={[
                styles.subTabItem,
                {
                  borderBottomColor: active ? palette.green : 'transparent',
                },
              ]}
            >
              <Text
                style={{
                  color: active ? palette.green : palette.textMuted,
                  fontWeight: active ? '800' : '600',
                  fontSize: 13,
                }}
              >
                {tab.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      {activeSubTab === 'SQL' ? (
        <SqlPlaygroundTab {...props} />
      ) : activeSubTab === 'WEB' ? (
        <WebEditorTab {...props} />
      ) : (
        <ExternalQuizTab palette={palette} />
      )}
    </View>
  );
}

function SqlPlaygroundTab({
  palette,
  sqlQuery,
  onSqlQueryChange,
  sqlResult,
  tables,
  activeTableName,
  onSelectTable,
  onRunSql,
  onResetDefaultTables,
}: Props) {
  const activeTable = tables.find((t) => t.name === activeTableName) ?? tables[0] ?? null;

  const quickQueries = useMemo(() => {
    if (!activeTable) return [];
    const firstNum = activeTable.columns.find(
      (c) => c.kind === 'NUMERIC_INT' || c.kind === 'NUMERIC_REAL'
    );
    const firstTxt = activeTable.columns.find((c) => c.kind === 'TEXT');
    const items: { label: string; sql: string }[] = [
      { label: 'SELECT *', sql: `SELECT * FROM ${activeTable.name};` },
      { label: 'COUNT(*)', sql: `SELECT COUNT(*) AS toplam_kayit FROM ${activeTable.name};` },
    ];
    if (firstNum) {
      items.push({
        label: `ORDER BY ${firstNum.name}`,
        sql: `SELECT * FROM ${activeTable.name} ORDER BY ${firstNum.name} DESC;`,
      });
      items.push({
        label: `AVG/MAX ${firstNum.name}`,
        sql: `SELECT MIN(${firstNum.name}) AS en_kucuk, MAX(${firstNum.name}) AS en_buyuk, ROUND(AVG(${firstNum.name}), 2) AS ortalama FROM ${activeTable.name};`,
      });
    }
    if (firstTxt) {
      items.push({
        label: `GROUP BY ${firstTxt.name}`,
        sql: `SELECT ${firstTxt.name}, COUNT(*) AS adet FROM ${activeTable.name} GROUP BY ${firstTxt.name} ORDER BY adet DESC;`,
      });
    }
    items.push({ label: 'Şema (PRAGMA)', sql: `PRAGMA table_info(${activeTable.name});` });
    return items;
  }, [activeTable]);

  return (
    <ScrollView
      style={{ flex: 1 }}
      contentContainerStyle={styles.scrollContent}
      keyboardShouldPersistTaps="handled"
    >
      <Text style={[styles.heading, { color: palette.text }]}>
        Canlı SQLite Test Alanı (Try It Yourself)
      </Text>
      <Text style={[styles.subText, { color: palette.textMuted }]}>
        Hazır örnek tablolar veya kendi oluşturduğunuz otomatik veritabanı tabloları üzerinde gerçek
        SQL sorguları çalıştırın.
      </Text>

      <View style={{ gap: 6 }}>
        <Text style={{ fontSize: 12, fontWeight: '700', color: palette.textMuted }}>
          Tablolar (Seçip Önizleyin):
        </Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chipRow}>
          {tables.map((t) => {
            const active = t.name === activeTable?.name;
            return (
              <TouchableOpacity
                key={t.name}
                onPress={() => onSelectTable(t)}
                style={[
                  styles.chip,
                  { backgroundColor: active ? palette.green : palette.surfaceVariant },
                ]}
              >
                <Text
                  style={{
                    color: active ? '#FFFFFF' : palette.text,
                    fontWeight: active ? '800' : '600',
                    fontSize: 12,
                  }}
                >
                  {t.isAutoGenerated ? '⚡ ' : ''}
                  {t.name} ({t.rowCount})
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </View>

      {quickQueries.length > 0 ? (
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chipRow}>
          {quickQueries.map((q) => (
            <TouchableOpacity
              key={q.label}
              onPress={() => {
                onSqlQueryChange(q.sql);
                onRunSql(q.sql);
              }}
              style={[styles.quickChip, { backgroundColor: palette.surfaceVariant }]}
            >
              <Text style={{ color: palette.text, fontSize: 11.5, fontWeight: '600' }}>
                {q.label}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      ) : null}

      <TextInput
        value={sqlQuery}
        onChangeText={onSqlQueryChange}
        multiline
        autoCapitalize="none"
        autoCorrect={false}
        placeholder="SELECT * FROM musteriler;"
        placeholderTextColor={palette.textMuted}
        style={[
          styles.codeInput,
          {
            fontFamily: MONO_FONT,
            color: palette.text,
            backgroundColor: palette.surface,
            borderColor: palette.outline,
          },
        ]}
      />

      <View style={styles.btnRow}>
        <TouchableOpacity
          onPress={() => onRunSql(sqlQuery)}
          style={[styles.runBtn, { backgroundColor: palette.green }]}
          activeOpacity={0.85}
        >
          <Text style={styles.runBtnText}>▶ Sorguyu Çalıştır</Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => onSqlQueryChange('')}
          style={[styles.outlineBtn, { borderColor: palette.outline }]}
        >
          <Text style={{ color: palette.text, fontSize: 12, fontWeight: '700' }}>Temizle</Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={onResetDefaultTables}
          style={[styles.outlineBtn, { borderColor: palette.outline }]}
        >
          <Text style={{ color: palette.text, fontSize: 12, fontWeight: '700' }}>Sıfırla</Text>
        </TouchableOpacity>
      </View>

      {sqlResult ? (
        <View style={{ gap: 10 }}>
          <View
            style={[
              styles.statusBanner,
              { backgroundColor: sqlResult.success ? palette.mint : palette.errorBg },
            ]}
          >
            <Text
              style={{
                color: sqlResult.success ? palette.darkNavy : palette.errorRed,
                fontWeight: '700',
                fontSize: 13,
              }}
            >
              {sqlResult.success ? `✔ ${sqlResult.message}` : `✖ ${sqlResult.message}`}
            </Text>
          </View>

          {sqlResult.success && sqlResult.columns.length > 0 ? (
            <SqlTable
              columns={sqlResult.columns}
              rows={sqlResult.rows}
              columnSpecs={activeTable?.columns ?? []}
              palette={palette}
            />
          ) : null}
        </View>
      ) : null}
    </ScrollView>
  );
}

function WebEditorTab({
  palette,
  webCode,
  onWebCodeChange,
  webRenderVersion,
  onRunWeb,
}: Props) {
  const presets = useMemo(
    () => [
      { label: 'Temel HTML', code: lessonsForSubject('HTML')[0].tryItPayload },
      { label: 'HTML Tablo', code: lessonsForSubject('HTML')[1].tryItPayload },
      { label: 'CSS Kutu', code: lessonsForSubject('CSS')[0].tryItPayload },
      { label: 'CSS Flexbox', code: lessonsForSubject('CSS')[1].tryItPayload },
      { label: 'JS Sayaç', code: lessonsForSubject('JAVASCRIPT')[0].tryItPayload },
    ],
    []
  );

  return (
    <ScrollView
      style={{ flex: 1 }}
      contentContainerStyle={styles.scrollContent}
      keyboardShouldPersistTaps="handled"
    >
      <Text style={[styles.heading, { color: palette.text }]}>
        W3Schools Tarzı Canlı Web Editörü
      </Text>
      <Text style={[styles.subText, { color: palette.textMuted }]}>
        HTML, CSS ve JavaScript kodlarını düzenleyin, 'Çalıştır' butonuna dokunup canlı çıktıyı
        anında görün.
      </Text>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chipRow}>
        {presets.map((p) => (
          <TouchableOpacity
            key={p.label}
            onPress={() => {
              onWebCodeChange(p.code);
              onRunWeb();
            }}
            style={[styles.quickChip, { backgroundColor: palette.surfaceVariant }]}
          >
            <Text style={{ color: palette.text, fontSize: 12, fontWeight: '700' }}>{p.label}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <TextInput
        value={webCode}
        onChangeText={onWebCodeChange}
        multiline
        autoCapitalize="none"
        autoCorrect={false}
        style={[
          styles.codeInput,
          {
            minHeight: 140,
            fontFamily: MONO_FONT,
            color: palette.text,
            backgroundColor: palette.surface,
            borderColor: palette.outline,
          },
        ]}
      />

      <TouchableOpacity
        onPress={onRunWeb}
        style={[styles.runBtn, { backgroundColor: palette.green }]}
        activeOpacity={0.85}
      >
        <Text style={styles.runBtnText}>▶ Kodu Canlı Çalıştır</Text>
      </TouchableOpacity>

      <Text style={{ fontWeight: '800', fontSize: 13, color: palette.text }}>
        Canlı Önizleme Çıktısı:
      </Text>

      <View style={[styles.webPreviewFrame, { borderColor: palette.darkNavy }]}>
        <WebView
          key={webRenderVersion}
          originWhitelist={['*']}
          source={{ html: webCode }}
          javaScriptEnabled
          domStorageEnabled
          style={{ flex: 1 }}
        />
      </View>
    </ScrollView>
  );
}

function ExternalQuizTab({ palette }: { palette: D3Palette }) {
  const [mode, setMode] = useState<'QUIZ' | 'EXERCISE'>('QUIZ');
  const [selectedSubject, setSelectedSubject] = useState<SubjectId | null>(null);
  const [testerName, setTesterName] = useState('');

  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [exInputs, setExInputs] = useState<Record<string, string>>({});
  const [exChecked, setExChecked] = useState<Record<string, boolean>>({});
  const [exHint, setExHint] = useState<Record<string, boolean>>({});

  const filteredQuizzes = useMemo(
    () => (selectedSubject ? QUIZZES.filter((q) => q.subject === selectedSubject) : QUIZZES),
    [selectedSubject]
  );
  const filteredExercises = useMemo(
    () => (selectedSubject ? EXERCISES.filter((e) => e.subject === selectedSubject) : EXERCISES),
    [selectedSubject]
  );

  const quizCorrect = filteredQuizzes.filter((q) => answers[q.id] === q.correctIndex).length;
  const quizAnswered = filteredQuizzes.filter((q) => answers[q.id] !== undefined).length;
  const progressPct = filteredQuizzes.length > 0 ? (quizCorrect / filteredQuizzes.length) * 100 : 0;

  return (
    <ScrollView
      style={{ flex: 1 }}
      contentContainerStyle={styles.scrollContent}
      keyboardShouldPersistTaps="handled"
    >
      {/* External User Header */}
      <View style={[styles.testerBanner, { backgroundColor: palette.darkNavy }]}>
        <Text style={{ color: palette.cream, fontSize: 11, fontWeight: '800' }}>
          DIŞARIDAN KULLANICI TEST & DEĞERLENDİRME ALANI
        </Text>
        <Text style={{ color: '#FFFFFF', fontSize: 18, fontWeight: '800', marginTop: 4 }}>
          {testerName.trim() ? `Test Kullanıcısı: ${testerName}` : 'Bilgini Test Et!'}
        </Text>
        <TextInput
          value={testerName}
          onChangeText={setTesterName}
          placeholder="Adınız (İsteğe bağlı)"
          placeholderTextColor="#9CA3AF"
          style={styles.testerInput}
        />
      </View>

      {/* Mode Switch */}
      <View style={{ flexDirection: 'row', gap: 8 }}>
        <TouchableOpacity
          onPress={() => setMode('QUIZ')}
          style={[
            styles.chip,
            { backgroundColor: mode === 'QUIZ' ? palette.green : palette.surfaceVariant },
          ]}
        >
          <Text
            style={{
              color: mode === 'QUIZ' ? '#FFFFFF' : palette.text,
              fontWeight: '800',
              fontSize: 12.5,
            }}
          >
            Çoktan Seçmeli ({filteredQuizzes.length})
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => setMode('EXERCISE')}
          style={[
            styles.chip,
            { backgroundColor: mode === 'EXERCISE' ? palette.green : palette.surfaceVariant },
          ]}
        >
          <Text
            style={{
              color: mode === 'EXERCISE' ? '#FFFFFF' : palette.text,
              fontWeight: '800',
              fontSize: 12.5,
            }}
          >
            Boşluk Doldurma ({filteredExercises.length})
          </Text>
        </TouchableOpacity>
      </View>

      {/* Subject Filter */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chipRow}>
        <TouchableOpacity
          onPress={() => setSelectedSubject(null)}
          style={[
            styles.quickChip,
            { backgroundColor: selectedSubject === null ? palette.darkNavy : palette.surfaceVariant },
          ]}
        >
          <Text
            style={{
              color: selectedSubject === null ? '#FFFFFF' : palette.text,
              fontSize: 12,
              fontWeight: '700',
            }}
          >
            Tümü
          </Text>
        </TouchableOpacity>
        {SUBJECTS.map((s) => {
          const active = selectedSubject === s.id;
          return (
            <TouchableOpacity
              key={s.id}
              onPress={() => setSelectedSubject(s.id)}
              style={[
                styles.quickChip,
                { backgroundColor: active ? palette.darkNavy : palette.surfaceVariant },
              ]}
            >
              <Text
                style={{
                  color: active ? '#FFFFFF' : palette.text,
                  fontSize: 12,
                  fontWeight: '700',
                }}
              >
                {s.shortTitle}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      {mode === 'QUIZ' ? (
        <>
          {/* Score Card */}
          <View style={[styles.scoreCard, { backgroundColor: palette.mint }]}>
            <View style={styles.scoreRow}>
              <Text style={{ color: palette.darkNavy, fontWeight: '800', fontSize: 14 }}>
                Skor: {quizCorrect} / {filteredQuizzes.length} Doğru ({quizAnswered} yanıt)
              </Text>
              <TouchableOpacity
                onPress={() => setAnswers({})}
                style={[styles.resetScoreBtn, { borderColor: palette.darkNavy }]}
              >
                <Text style={{ color: palette.darkNavy, fontSize: 11, fontWeight: '700' }}>
                  Sıfırla
                </Text>
              </TouchableOpacity>
            </View>
            <View style={styles.progressTrack}>
              <View
                style={[
                  styles.progressFill,
                  { backgroundColor: palette.green, width: `${progressPct}%` },
                ]}
              />
            </View>
          </View>

          {filteredQuizzes.map((quiz, idx) => {
            const chosen = answers[quiz.id];
            return (
              <View
                key={quiz.id}
                style={[
                  styles.quizCard,
                  { backgroundColor: palette.surface, borderColor: palette.outline },
                ]}
              >
                <Text style={{ color: palette.green, fontWeight: '800', fontSize: 11 }}>
                  Soru {idx + 1} • {quiz.subject}
                </Text>
                <Text style={[styles.quizQuestion, { color: palette.text }]}>{quiz.question}</Text>

                {quiz.codeSnippet ? (
                  <View style={[styles.snippetBox, { backgroundColor: palette.darkNavy }]}>
                    <Text style={{ color: '#FFFFFF', fontFamily: MONO_FONT, fontSize: 12 }}>
                      {quiz.codeSnippet}
                    </Text>
                  </View>
                ) : null}

                {quiz.options.map((opt, optIdx) => {
                  const isSelected = chosen === optIdx;
                  const isCorrectOpt = optIdx === quiz.correctIndex;
                  let bg = palette.surfaceVariant;
                  let border = palette.outline;
                  let txtColor = palette.text;

                  if (chosen !== undefined) {
                    if (isSelected && isCorrectOpt) {
                      bg = palette.mint;
                      border = palette.green;
                      txtColor = palette.darkNavy;
                    } else if (isSelected && !isCorrectOpt) {
                      bg = palette.errorBg;
                      border = palette.errorRed;
                      txtColor = palette.darkNavy;
                    } else if (isCorrectOpt) {
                      bg = palette.mint;
                      border = palette.green;
                      txtColor = palette.darkNavy;
                    }
                  }

                  return (
                    <TouchableOpacity
                      key={optIdx}
                      onPress={() => setAnswers((prev) => ({ ...prev, [quiz.id]: optIdx }))}
                      style={[styles.optionBtn, { backgroundColor: bg, borderColor: border }]}
                      activeOpacity={0.8}
                    >
                      <Text
                        style={{
                          color: txtColor,
                          fontWeight: isSelected ? '800' : '500',
                          fontSize: 13.5,
                        }}
                      >
                        {String.fromCharCode(65 + optIdx)}) {opt}
                      </Text>
                    </TouchableOpacity>
                  );
                })}

                {chosen !== undefined ? (
                  <NoteBox
                    palette={palette}
                    isMint={chosen === quiz.correctIndex}
                    text={
                      (chosen === quiz.correctIndex ? '✔ Doğru! ' : '✖ Yanlış. ') + quiz.explanation
                    }
                  />
                ) : null}
              </View>
            );
          })}
        </>
      ) : (
        filteredExercises.map((ex) => {
          const val = exInputs[ex.id] ?? '';
          const checked = exChecked[ex.id] === true;
          const isCorrect = ex.acceptedAnswers.some(
            (ans) => ans.toLowerCase() === val.trim().toLowerCase()
          );

          return (
            <View
              key={ex.id}
              style={[
                styles.quizCard,
                { backgroundColor: palette.surface, borderColor: palette.outline },
              ]}
            >
              <Text style={{ color: palette.green, fontWeight: '800', fontSize: 12 }}>
                {ex.subject} • {ex.title}
              </Text>
              <Text style={{ color: palette.text, fontSize: 14 }}>{ex.prompt}</Text>

              <View style={[styles.snippetBox, { backgroundColor: palette.darkNavy }]}>
                <Text style={{ color: '#FFFFFF', fontFamily: MONO_FONT, fontSize: 13 }}>
                  {ex.codeBeforeBlank}[ ______ ]{ex.codeAfterBlank}
                </Text>
              </View>

              <TextInput
                value={val}
                onChangeText={(txt) => {
                  setExInputs((prev) => ({ ...prev, [ex.id]: txt }));
                  setExChecked((prev) => ({ ...prev, [ex.id]: false }));
                }}
                placeholder="Boşluğa gelecek kodu yazın"
                placeholderTextColor={palette.textMuted}
                autoCapitalize="none"
                autoCorrect={false}
                style={[
                  styles.exerciseInput,
                  {
                    fontFamily: MONO_FONT,
                    color: palette.text,
                    borderColor: palette.outline,
                    backgroundColor: palette.background,
                  },
                ]}
              />

              <View style={{ flexDirection: 'row', gap: 8 }}>
                <TouchableOpacity
                  onPress={() => setExChecked((prev) => ({ ...prev, [ex.id]: true }))}
                  style={[styles.checkBtn, { backgroundColor: palette.green }]}
                >
                  <Text style={{ color: '#FFFFFF', fontWeight: '800', fontSize: 13 }}>
                    Cevabı Kontrol Et
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={() => setExHint((prev) => ({ ...prev, [ex.id]: !prev[ex.id] }))}
                  style={[styles.outlineBtn, { borderColor: palette.outline }]}
                >
                  <Text style={{ color: palette.text, fontWeight: '700', fontSize: 13 }}>İpucu</Text>
                </TouchableOpacity>
              </View>

              {exHint[ex.id] ? <NoteBox palette={palette} text={`İpucu: ${ex.hint}`} /> : null}

              {checked ? (
                <NoteBox
                  palette={palette}
                  isMint={isCorrect}
                  text={
                    isCorrect
                      ? `✔ Tebrikler! Doğru cevap: ${ex.codeBeforeBlank}${ex.acceptedAnswers[0]}${ex.codeAfterBlank}`
                      : `✖ Tekrar deneyin! Doğru cevap: ${ex.acceptedAnswers[0]}`
                  }
                />
              ) : null}
            </View>
          );
        })
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  subTabBar: {
    flexDirection: 'row',
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  subTabItem: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 3,
  },
  scrollContent: {
    padding: 16,
    gap: 13,
    paddingBottom: 30,
  },
  heading: {
    fontSize: 18,
    fontWeight: '800',
  },
  subText: {
    fontSize: 13.5,
    lineHeight: 19,
  },
  chipRow: {
    gap: 8,
  },
  chip: {
    borderRadius: 18,
    paddingHorizontal: 13,
    paddingVertical: 8,
  },
  quickChip: {
    borderRadius: 16,
    paddingHorizontal: 11,
    paddingVertical: 6,
  },
  codeInput: {
    borderWidth: 1,
    borderRadius: 8,
    padding: 12,
    minHeight: 105,
    textAlignVertical: 'top',
    fontSize: 13,
    lineHeight: 19,
  },
  btnRow: {
    flexDirection: 'row',
    gap: 8,
  },
  runBtn: {
    flex: 1,
    borderRadius: 8,
    paddingVertical: 12,
    alignItems: 'center',
  },
  runBtnText: {
    color: '#FFFFFF',
    fontWeight: '800',
    fontSize: 14,
  },
  outlineBtn: {
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 13,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 10,
  },
  statusBanner: {
    borderRadius: 8,
    padding: 12,
  },
  webPreviewFrame: {
    height: 270,
    borderWidth: 1.5,
    borderRadius: 10,
    overflow: 'hidden',
    backgroundColor: '#FFFFFF',
  },
  testerBanner: {
    borderRadius: 12,
    padding: 16,
  },
  testerInput: {
    marginTop: 10,
    borderWidth: 1,
    borderColor: '#4B5563',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 9,
    color: '#FFFFFF',
    fontSize: 14,
  },
  scoreCard: {
    borderRadius: 10,
    padding: 14,
    gap: 8,
  },
  scoreRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  resetScoreBtn: {
    borderWidth: 1,
    borderRadius: 6,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  progressTrack: {
    height: 8,
    borderRadius: 4,
    backgroundColor: '#FFFFFF',
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 4,
  },
  quizCard: {
    borderRadius: 10,
    borderWidth: 1,
    padding: 14,
    gap: 10,
  },
  quizQuestion: {
    fontSize: 15,
    fontWeight: '700',
    lineHeight: 21,
  },
  snippetBox: {
    borderRadius: 6,
    padding: 10,
  },
  optionBtn: {
    borderWidth: 1,
    borderRadius: 8,
    padding: 12,
  },
  exerciseInput: {
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 14,
  },
  checkBtn: {
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 10,
    justifyContent: 'center',
  },
});
