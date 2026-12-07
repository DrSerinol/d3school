import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { ColumnSpec } from '../db/autoDbGenerator';
import { D3Palette } from '../theme/colors';

interface SqlTableProps {
  columns: string[];
  rows: string[][];
  columnSpecs?: ColumnSpec[];
  palette: D3Palette;
}

export function SqlTable({ columns, rows, columnSpecs = [], palette }: SqlTableProps) {
  const specMap = new Map<string, ColumnSpec>();
  for (const s of columnSpecs) {
    specMap.set(s.name.toLowerCase(), s);
  }

  return (
    <View style={[styles.wrapper, { borderColor: palette.outline }]}>
      <ScrollView horizontal showsHorizontalScrollIndicator>
        <View>
          {/* Header Row */}
          <View style={[styles.row, { backgroundColor: palette.darkNavy }]}>
            {columns.map((col) => {
              const spec = specMap.get(col.toLowerCase());
              let badgeText = '';
              let badgeBg = '';
              if (spec) {
                if (spec.kind === 'PRIMARY_KEY') {
                  badgeText = 'PK';
                  badgeBg = 'rgba(4,170,109,0.45)';
                } else if (spec.kind === 'NUMERIC_INT') {
                  badgeText = 'SAYISAL (INT)';
                  badgeBg = 'rgba(26,115,232,0.45)';
                } else if (spec.kind === 'NUMERIC_REAL') {
                  badgeText = 'SAYISAL (REAL)';
                  badgeBg = 'rgba(26,115,232,0.45)';
                } else {
                  badgeText = 'METİN (TEXT)';
                  badgeBg = 'rgba(124,58,237,0.45)';
                }
              }

              return (
                <View key={col} style={styles.cell}>
                  <Text style={styles.headerText} numberOfLines={1}>
                    {col}
                  </Text>
                  {badgeText ? (
                    <View style={[styles.badge, { backgroundColor: badgeBg }]}>
                      <Text style={styles.badgeText}>{badgeText}</Text>
                    </View>
                  ) : null}
                </View>
              );
            })}
          </View>

          {/* Data Rows */}
          {rows.length === 0 ? (
            <View style={[styles.emptyBox, { backgroundColor: palette.surface }]}>
              <Text style={{ color: palette.textMuted, fontSize: 13 }}>Kayıt bulunamadı.</Text>
            </View>
          ) : (
            rows.map((row, rowIdx) => {
              const rowBg =
                rowIdx % 2 === 0
                  ? palette.surface
                  : palette.isDark
                    ? '#23313F'
                    : '#F3F4F6';
              return (
                <View key={rowIdx} style={[styles.row, { backgroundColor: rowBg }]}>
                  {row.map((cell, cIdx) => (
                    <View key={cIdx} style={styles.cell}>
                      <Text
                        style={[styles.cellText, { color: palette.text }]}
                        numberOfLines={2}
                      >
                        {cell}
                      </Text>
                    </View>
                  ))}
                </View>
              );
            })
          )}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    borderWidth: 1,
    borderRadius: 8,
    overflow: 'hidden',
  },
  row: {
    flexDirection: 'row',
  },
  cell: {
    minWidth: 112,
    maxWidth: 210,
    paddingHorizontal: 11,
    paddingVertical: 9,
    justifyContent: 'center',
  },
  headerText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 12,
  },
  badge: {
    alignSelf: 'flex-start',
    borderRadius: 4,
    paddingHorizontal: 5,
    paddingVertical: 1,
    marginTop: 3,
  },
  badgeText: {
    color: '#FFFFFF',
    fontSize: 9,
    fontWeight: '700',
  },
  cellText: {
    fontSize: 13,
  },
  emptyBox: {
    padding: 16,
  },
});
