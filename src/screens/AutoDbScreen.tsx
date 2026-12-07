import React, { useState } from 'react';
import {
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { CodeCard, NoteBox } from '../components/CodeCard';
import { SqlTable } from '../components/SqlTable';
import { AutoDbConfig, NamingMode } from '../db/autoDbGenerator';
import { GeneratedTableResult, TableSummary } from '../db/databaseManager';
import { D3Palette } from '../theme/colors';

interface Props {
  palette: D3Palette;
  tables: TableSummary[];
  lastGenerated: GeneratedTableResult | null;
  onCreateDatabase: (config: AutoDbConfig) => Promise<void>;
  onDeleteTable: (tableName: string) => Promise<void>;
  onTestTableInSql: (tableName: string, sql: string) => void;
}

const TABLE_PRESETS = ['otomatik_tablo', 'ogrenciler', 'personel', 'envanter', 'test_verisi'];

export function AutoDbScreen({
  palette,
  tables,
  lastGenerated,
  onCreateDatabase,
  onDeleteTable,
  onTestTableInSql,
}: Props) {
  const [tableName, setTableName] = useState('otomatik_tablo');
  const [numericText, setNumericText] = useState('2');
  const [textCountStr, setTextCountStr] = useState('3');
  const [rowCountStr, setRowCountStr] = useState('10');
  const [namingMode, setNamingMode] = useState<NamingMode>('SMART_TURKISH');
  const [showCustomNames, setShowCustomNames] = useState(false);
  const [customNumericNames, setCustomNumericNames] = useState<string[]>(['', '']);
  const [customTextNames, setCustomTextNames] = useState<string[]>(['', '', '']);
  const [previewTab, setPreviewTab] = useState<'TABLE' | 'SQL'>('TABLE');
  const [busy, setBusy] = useState(false);

  const numericCount = Math.max(0, Math.min(15, parseInt(numericText || '0', 10) || 0));
  const textCount = Math.max(0, Math.min(15, parseInt(textCountStr || '0', 10) || 0));
  const rowCount = Math.max(1, Math.min(50, parseInt(rowCountStr || '10', 10) || 10));

  const syncNumericCustom = (count: number) => {
    setCustomNumericNames((prev) => {
      const next = prev.slice(0, count);
      while (next.length < count) next.push('');
      return next;
    });
  };

  const syncTextCustom = (count: number) => {
    setCustomTextNames((prev) => {
      const next = prev.slice(0, count);
      while (next.length < count) next.push('');
      return next;
    });
  };

  const updateNumericCount = (val: number) => {
    const clamped = Math.max(0, Math.min(15, val));
    setNumericText(String(clamped));
    syncNumericCustom(clamped);
  };

  const updateTextCount = (val: number) => {
    const clamped = Math.max(0, Math.min(15, val));
    setTextCountStr(String(clamped));
    syncTextCustom(clamped);
  };

  const updateRowCount = (val: number) => {
    const clamped = Math.max(1, Math.min(50, val));
    setRowCountStr(String(clamped));
  };

  const handleGenerate = async () => {
    if (numericCount + textCount <= 0) {
      Alert.alert('Eksik Bilgi', 'En az 1 adet sayısal veya metinsel alan adedi girmelisiniz.');
      return;
    }
    setBusy(true);
    try {
      await onCreateDatabase({
        tableName: tableName.trim() || 'otomatik_tablo',
        numericCount,
        textCount,
        rowCount,
        namingMode,
        customNumericNames,
        customTextNames,
      });
      setPreviewTab('TABLE');
    } catch (e: unknown) {
      Alert.alert('Hata', e instanceof Error ? e.message : 'Veritabanı oluşturulamadı.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: palette.background }}
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled"
    >
      {/* Header Banner */}
      <View style={[styles.banner, { backgroundColor: palette.darkNavy }]}>
        <Text style={[styles.bannerKicker, { color: palette.cream }]}>
          OTOMATİK VERİTABANI OLUŞTURUCU
        </Text>
        <Text style={styles.bannerTitle}>
          Sayısal & Metinsel Alana Göre Otomatik SQLite Tablosu
        </Text>
        <Text style={styles.bannerDesc}>
          Sayısal ve metinsel alan adetlerini girin; uygulama otomatik olarak gerçek bir SQLite
          tablosu (CREATE TABLE) ve örnek kayıtlar (INSERT INTO) oluşturur.
        </Text>
      </View>

      {/* Form Card */}
      <View
        style={[
          styles.card,
          { backgroundColor: palette.surface, borderColor: palette.outline },
        ]}
      >
        <Text style={[styles.sectionTitle, { color: palette.text }]}>
          1. Veritabanı Yapılandırması
        </Text>

        {/* Table Name */}
        <View style={styles.fieldGroup}>
          <Text style={[styles.fieldLabel, { color: palette.textMuted }]}>
            Tablo / Veritabanı Adı
          </Text>
          <TextInput
            value={tableName}
            onChangeText={setTableName}
            placeholder="ör: ogrenciler, urunler_test"
            placeholderTextColor={palette.textMuted}
            style={[
              styles.textInput,
              {
                color: palette.text,
                borderColor: palette.outline,
                backgroundColor: palette.background,
              },
            ]}
          />
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.presetRow}
          >
            {TABLE_PRESETS.map((preset) => (
              <TouchableOpacity
                key={preset}
                onPress={() => setTableName(preset)}
                style={[styles.presetChip, { backgroundColor: palette.surfaceVariant }]}
              >
                <Text style={[styles.presetText, { color: palette.text }]}>{preset}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Numeric Field Count */}
        <CounterRow
          palette={palette}
          title="Sayısal Alan Adedi"
          subtitle="INTEGER / REAL tipinde sayısal sütunlar"
          badge="SAYISAL"
          badgeColor={palette.blueBadge}
          valueText={numericText}
          onChangeText={(txt) => {
            const digits = txt.replace(/[^0-9]/g, '').slice(0, 2);
            setNumericText(digits);
            syncNumericCustom(Math.min(15, parseInt(digits || '0', 10) || 0));
          }}
          onDecrement={() => updateNumericCount(numericCount - 1)}
          onIncrement={() => updateNumericCount(numericCount + 1)}
        />

        {/* Text Field Count */}
        <CounterRow
          palette={palette}
          title="Metinsel Alan Adedi"
          subtitle="TEXT tipinde metinsel sütunlar"
          badge="METİN"
          badgeColor={palette.purpleBadge}
          valueText={textCountStr}
          onChangeText={(txt) => {
            const digits = txt.replace(/[^0-9]/g, '').slice(0, 2);
            setTextCountStr(digits);
            syncTextCustom(Math.min(15, parseInt(digits || '0', 10) || 0));
          }}
          onDecrement={() => updateTextCount(textCount - 1)}
          onIncrement={() => updateTextCount(textCount + 1)}
        />

        {/* Sample Row Count */}
        <CounterRow
          palette={palette}
          title="Otomatik Örnek Kayıt Sayısı"
          subtitle="Tabloya otomatik eklenecek satır adedi (1-50)"
          badge="SATIR"
          badgeColor={palette.green}
          valueText={rowCountStr}
          onChangeText={(txt) => {
            const digits = txt.replace(/[^0-9]/g, '').slice(0, 2);
            setRowCountStr(digits);
          }}
          onDecrement={() => updateRowCount(rowCount - 1)}
          onIncrement={() => updateRowCount(rowCount + 1)}
        />

        {/* Naming Mode */}
        <View style={styles.fieldGroup}>
          <Text style={[styles.fieldLabel, { color: palette.text }]}>Alan İsimlendirme Modu</Text>
          <View style={styles.modeRow}>
            {(
              [
                { id: 'SMART_TURKISH', label: 'Akıllı Türkçe Alanlar' },
                { id: 'STANDARD', label: 'Standart (sayisal_1, metin_1)' },
              ] as { id: NamingMode; label: string }[]
            ).map((opt) => {
              const active = namingMode === opt.id;
              return (
                <TouchableOpacity
                  key={opt.id}
                  onPress={() => setNamingMode(opt.id)}
                  style={[
                    styles.modeChip,
                    {
                      backgroundColor: active ? palette.green : palette.surfaceVariant,
                    },
                  ]}
                >
                  <Text
                    style={{
                      color: active ? '#FFFFFF' : palette.text,
                      fontWeight: active ? '800' : '600',
                      fontSize: 12,
                    }}
                  >
                    {opt.label}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        {/* Optional Custom Column Names */}
        <TouchableOpacity onPress={() => setShowCustomNames(!showCustomNames)}>
          <Text style={{ color: palette.green, fontWeight: '700', fontSize: 13 }}>
            {showCustomNames
              ? '▲ Alan Adlarını Özelleştirmeyi Gizle'
              : '▼ Alan Adlarını Özelleştir (İsteğe Bağlı)'}
          </Text>
        </TouchableOpacity>

        {showCustomNames ? (
          <View style={[styles.customBox, { backgroundColor: palette.surfaceVariant }]}>
            {numericCount > 0 ? (
              <View style={{ gap: 6 }}>
                <Text style={[styles.customSubhead, { color: palette.text }]}>
                  Sayısal Alan İsimleri (boş bırakılırsa otomatik):
                </Text>
                {Array.from({ length: numericCount }).map((_, idx) => (
                  <TextInput
                    key={`num_${idx}`}
                    value={customNumericNames[idx] ?? ''}
                    onChangeText={(txt) => {
                      const copy = [...customNumericNames];
                      copy[idx] = txt;
                      setCustomNumericNames(copy);
                    }}
                    placeholder={`Sayısal Alan ${idx + 1}`}
                    placeholderTextColor={palette.textMuted}
                    style={[
                      styles.customInput,
                      {
                        color: palette.text,
                        borderColor: palette.outline,
                        backgroundColor: palette.surface,
                      },
                    ]}
                  />
                ))}
              </View>
            ) : null}

            {textCount > 0 ? (
              <View style={{ gap: 6, marginTop: 8 }}>
                <Text style={[styles.customSubhead, { color: palette.text }]}>
                  Metinsel Alan İsimleri (boş bırakılırsa otomatik):
                </Text>
                {Array.from({ length: textCount }).map((_, idx) => (
                  <TextInput
                    key={`txt_${idx}`}
                    value={customTextNames[idx] ?? ''}
                    onChangeText={(txt) => {
                      const copy = [...customTextNames];
                      copy[idx] = txt;
                      setCustomTextNames(copy);
                    }}
                    placeholder={`Metinsel Alan ${idx + 1}`}
                    placeholderTextColor={palette.textMuted}
                    style={[
                      styles.customInput,
                      {
                        color: palette.text,
                        borderColor: palette.outline,
                        backgroundColor: palette.surface,
                      },
                    ]}
                  />
                ))}
              </View>
            ) : null}
          </View>
        ) : null}

        <NoteBox
          palette={palette}
          isMint
          text={`Oluşturulacak Şema Özeti: id (PK) + ${numericCount} Sayısal Alan + ${textCount} Metinsel Alan = Toplam ${1 + numericCount + textCount} sütun ve ${rowCount} örnek kayıt.`}
        />

        <TouchableOpacity
          disabled={busy}
          onPress={handleGenerate}
          style={[styles.generateBtn, { backgroundColor: palette.green, opacity: busy ? 0.6 : 1 }]}
          activeOpacity={0.85}
        >
          <Text style={styles.generateBtnText}>
            {busy ? 'Oluşturuluyor...' : '⚡ Otomatik Veritabanı Oluştur'}
          </Text>
        </TouchableOpacity>
      </View>

      {/* Live Result Card */}
      {lastGenerated ? (
        <View
          style={[
            styles.card,
            { backgroundColor: palette.surface, borderColor: palette.green, borderWidth: 1.5 },
          ]}
        >
          <Text style={[styles.successTitle, { color: palette.green }]}>
            ✔ Veritabanı Hazır: {lastGenerated.plan.tableName}
          </Text>
          <Text style={{ color: palette.textMuted, fontSize: 12 }}>
            {lastGenerated.plan.numericCount} Sayısal • {lastGenerated.plan.textCount} Metinsel •{' '}
            {lastGenerated.livePreview.rows.length} Örnek Kayıt (SQLite)
          </Text>

          <View style={styles.modeRow}>
            <TouchableOpacity
              onPress={() => setPreviewTab('TABLE')}
              style={[
                styles.modeChip,
                {
                  backgroundColor:
                    previewTab === 'TABLE' ? palette.darkNavy : palette.surfaceVariant,
                },
              ]}
            >
              <Text
                style={{
                  color: previewTab === 'TABLE' ? '#FFFFFF' : palette.text,
                  fontWeight: '700',
                  fontSize: 12,
                }}
              >
                Örnek Veriler ({lastGenerated.livePreview.rows.length})
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => setPreviewTab('SQL')}
              style={[
                styles.modeChip,
                {
                  backgroundColor: previewTab === 'SQL' ? palette.darkNavy : palette.surfaceVariant,
                },
              ]}
            >
              <Text
                style={{
                  color: previewTab === 'SQL' ? '#FFFFFF' : palette.text,
                  fontWeight: '700',
                  fontSize: 12,
                }}
              >
                SQL Kodu (DDL + INSERT)
              </Text>
            </TouchableOpacity>
          </View>

          {previewTab === 'TABLE' ? (
            <SqlTable
              columns={lastGenerated.livePreview.columns}
              rows={lastGenerated.livePreview.rows}
              columnSpecs={lastGenerated.plan.columns}
              palette={palette}
            />
          ) : (
            <CodeCard
              title="Oluşturulan SQL Betiği"
              code={lastGenerated.plan.fullSqlScript}
              palette={palette}
            />
          )}

          <TouchableOpacity
            onPress={() =>
              onTestTableInSql(
                lastGenerated.plan.tableName,
                `SELECT * FROM ${lastGenerated.plan.tableName};`
              )
            }
            style={[styles.darkBtn, { backgroundColor: palette.darkNavy }]}
            activeOpacity={0.85}
          >
            <Text style={styles.darkBtnText}>Bu Veritabanında Canlı SQL Test Et »</Text>
          </TouchableOpacity>
        </View>
      ) : null}

      {/* All Tables Explorer */}
      <View
        style={[
          styles.card,
          { backgroundColor: palette.surface, borderColor: palette.outline },
        ]}
      >
        <Text style={[styles.sectionTitle, { color: palette.text }]}>
          Mevcut SQLite Tabloları ({tables.length})
        </Text>
        {tables.map((table) => (
          <View
            key={table.name}
            style={[styles.tableRow, { borderTopColor: palette.outline }]}
          >
            <View style={{ flex: 1 }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                <Text style={[styles.tableName, { color: palette.text }]}>{table.name}</Text>
                <View
                  style={[
                    styles.tableTag,
                    {
                      backgroundColor: table.isAutoGenerated
                        ? palette.mint
                        : palette.surfaceVariant,
                    },
                  ]}
                >
                  <Text
                    style={{
                      fontSize: 10,
                      fontWeight: '800',
                      color: table.isAutoGenerated ? palette.darkNavy : palette.textMuted,
                    }}
                  >
                    {table.isAutoGenerated ? 'OTOMATİK' : 'ÖRNEK'}
                  </Text>
                </View>
              </View>
              <Text style={{ fontSize: 12, color: palette.textMuted, marginTop: 2 }}>
                {table.numericCount} Sayısal • {table.textCount} Metinsel • {table.rowCount} Kayıt
              </Text>
            </View>

            <View style={{ flexDirection: 'row', gap: 6 }}>
              <TouchableOpacity
                onPress={() => onTestTableInSql(table.name, `SELECT * FROM ${table.name};`)}
                style={[styles.smallBtn, { borderColor: palette.green }]}
              >
                <Text style={{ color: palette.green, fontWeight: '700', fontSize: 12 }}>
                  Test Et
                </Text>
              </TouchableOpacity>
              {table.isAutoGenerated ? (
                <TouchableOpacity
                  onPress={() => onDeleteTable(table.name)}
                  style={[styles.smallBtn, { borderColor: palette.errorRed }]}
                >
                  <Text style={{ color: palette.errorRed, fontWeight: '700', fontSize: 12 }}>
                    Sil
                  </Text>
                </TouchableOpacity>
              ) : null}
            </View>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

function CounterRow({
  palette,
  title,
  subtitle,
  badge,
  badgeColor,
  valueText,
  onChangeText,
  onDecrement,
  onIncrement,
}: {
  palette: D3Palette;
  title: string;
  subtitle: string;
  badge: string;
  badgeColor: string;
  valueText: string;
  onChangeText: (txt: string) => void;
  onDecrement: () => void;
  onIncrement: () => void;
}) {
  return (
    <View style={[styles.counterRow, { backgroundColor: palette.surfaceVariant }]}>
      <View style={{ flex: 1, marginRight: 8 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
          <Text style={[styles.counterTitle, { color: palette.text }]}>{title}</Text>
          <View style={[styles.miniBadge, { backgroundColor: badgeColor + '25' }]}>
            <Text style={{ color: badgeColor, fontSize: 10, fontWeight: '800' }}>{badge}</Text>
          </View>
        </View>
        <Text style={{ color: palette.textMuted, fontSize: 11, marginTop: 2 }}>{subtitle}</Text>
      </View>

      <View style={styles.stepperGroup}>
        <TouchableOpacity
          onPress={onDecrement}
          style={[styles.stepBtn, { backgroundColor: palette.darkNavy }]}
        >
          <Text style={styles.stepBtnText}>−</Text>
        </TouchableOpacity>
        <TextInput
          value={valueText}
          onChangeText={onChangeText}
          keyboardType="number-pad"
          style={[
            styles.stepInput,
            {
              color: palette.text,
              borderColor: palette.outline,
              backgroundColor: palette.surface,
            },
          ]}
        />
        <TouchableOpacity
          onPress={onIncrement}
          style={[styles.stepBtn, { backgroundColor: palette.green }]}
        >
          <Text style={styles.stepBtnText}>+</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  content: {
    padding: 16,
    gap: 16,
    paddingBottom: 30,
  },
  banner: {
    borderRadius: 12,
    padding: 16,
  },
  bannerKicker: {
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 0.7,
  },
  bannerTitle: {
    color: '#FFFFFF',
    fontSize: 19,
    fontWeight: '900',
    marginTop: 4,
  },
  bannerDesc: {
    color: '#D1D5DB',
    fontSize: 13,
    lineHeight: 19,
    marginTop: 6,
  },
  card: {
    borderRadius: 12,
    borderWidth: 1,
    padding: 16,
    gap: 14,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: '800',
  },
  fieldGroup: {
    gap: 6,
  },
  fieldLabel: {
    fontSize: 13,
    fontWeight: '700',
  },
  textInput: {
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 14,
  },
  presetRow: {
    gap: 6,
    paddingTop: 4,
  },
  presetChip: {
    borderRadius: 14,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  presetText: {
    fontSize: 12,
    fontWeight: '600',
  },
  counterRow: {
    borderRadius: 10,
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  counterTitle: {
    fontSize: 14,
    fontWeight: '700',
  },
  miniBadge: {
    borderRadius: 4,
    paddingHorizontal: 6,
    paddingVertical: 2,
  },
  stepperGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  stepBtn: {
    borderRadius: 8,
    width: 34,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepBtnText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '900',
  },
  stepInput: {
    borderWidth: 1,
    borderRadius: 8,
    width: 48,
    height: 36,
    textAlign: 'center',
    fontWeight: '800',
    fontSize: 15,
  },
  modeRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  modeChip: {
    borderRadius: 18,
    paddingHorizontal: 13,
    paddingVertical: 8,
  },
  customBox: {
    borderRadius: 8,
    padding: 12,
  },
  customSubhead: {
    fontSize: 12,
    fontWeight: '700',
  },
  customInput: {
    borderWidth: 1,
    borderRadius: 6,
    paddingHorizontal: 10,
    paddingVertical: 8,
    fontSize: 13,
  },
  generateBtn: {
    borderRadius: 10,
    paddingVertical: 14,
    alignItems: 'center',
  },
  generateBtnText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '900',
  },
  successTitle: {
    fontSize: 16,
    fontWeight: '900',
  },
  darkBtn: {
    borderRadius: 8,
    paddingVertical: 12,
    alignItems: 'center',
  },
  darkBtnText: {
    color: '#FFFFFF',
    fontWeight: '800',
    fontSize: 14,
  },
  tableRow: {
    borderTopWidth: StyleSheet.hairlineWidth,
    paddingTop: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  tableName: {
    fontSize: 15,
    fontWeight: '800',
  },
  tableTag: {
    borderRadius: 4,
    paddingHorizontal: 6,
    paddingVertical: 2,
  },
  smallBtn: {
    borderWidth: 1,
    borderRadius: 6,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
});
