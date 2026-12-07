import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SUBJECTS, SubjectId } from '../data/curriculum';
import { D3Palette } from '../theme/colors';

interface Props {
  palette: D3Palette;
  onToggleTheme: () => void;
  onSelectSubject: (subject: SubjectId) => void;
  onOpenAutoDb: () => void;
}

export function D3Header({ palette, onToggleTheme, onSelectSubject, onOpenAutoDb }: Props) {
  return (
    <View>
      {/* Brand Bar */}
      <View
        style={[
          styles.brandBar,
          { backgroundColor: palette.surface, borderBottomColor: palette.outline },
        ]}
      >
        <View style={styles.brandRow}>
          <View style={[styles.logoBadge, { backgroundColor: palette.green }]}>
            <Text style={styles.logoBadgeText}>d3</Text>
          </View>
          <Text style={[styles.brandName, { color: palette.text }]}>school</Text>
          <View style={[styles.trBadge, { backgroundColor: palette.mint }]}>
            <Text style={[styles.trBadgeText, { color: palette.darkNavy }]}>TR</Text>
          </View>
        </View>

        <TouchableOpacity
          onPress={onToggleTheme}
          style={[styles.themeBtn, { backgroundColor: palette.surfaceVariant }]}
          activeOpacity={0.75}
        >
          <Text style={[styles.themeBtnText, { color: palette.text }]}>
            {palette.isDark ? '☀ Aydınlık' : '🌙 Karanlık'}
          </Text>
        </TouchableOpacity>
      </View>

      {/* Iconic W3Schools Dark Horizontal Ribbon */}
      <View style={[styles.ribbon, { backgroundColor: palette.darkNavy }]}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.ribbonContent}
        >
          {SUBJECTS.map((subj) => (
            <TouchableOpacity
              key={subj.id}
              onPress={() => onSelectSubject(subj.id)}
              style={styles.ribbonItem}
              activeOpacity={0.7}
            >
              <Text style={styles.ribbonItemText}>{subj.shortTitle.toUpperCase()}</Text>
            </TouchableOpacity>
          ))}
          <TouchableOpacity
            onPress={onOpenAutoDb}
            style={[styles.ribbonItem, { backgroundColor: palette.green }]}
            activeOpacity={0.8}
          >
            <Text style={styles.ribbonItemText}>OTOMATİK DB</Text>
          </TouchableOpacity>
        </ScrollView>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  brandBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  logoBadge: {
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 3,
  },
  logoBadgeText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '900',
  },
  brandName: {
    fontSize: 20,
    fontWeight: '800',
    marginLeft: 6,
  },
  trBadge: {
    borderRadius: 4,
    paddingHorizontal: 6,
    paddingVertical: 2,
    marginLeft: 8,
  },
  trBadgeText: {
    fontSize: 10,
    fontWeight: '800',
  },
  themeBtn: {
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  themeBtnText: {
    fontSize: 12,
    fontWeight: '600',
  },
  ribbon: {
    paddingVertical: 5,
  },
  ribbonContent: {
    paddingHorizontal: 8,
    gap: 4,
    alignItems: 'center',
  },
  ribbonItem: {
    borderRadius: 6,
    paddingHorizontal: 12,
    paddingVertical: 7,
  },
  ribbonItemText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
});
