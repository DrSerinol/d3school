import * as Clipboard from 'expo-clipboard';
import React, { useState } from 'react';
import { Platform, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { D3Palette } from '../theme/colors';

interface CodeCardProps {
  title: string;
  code: string;
  palette: D3Palette;
  tryItLabel?: string;
  onTryIt?: () => void;
}

const MONO_FONT = Platform.OS === 'ios' ? 'Menlo' : 'monospace';

export function CodeCard({ title, code, palette, tryItLabel, onTryIt }: CodeCardProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await Clipboard.setStringAsync(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <View style={[styles.frame, { backgroundColor: palette.codeFrame }]}>
      <View style={styles.headerRow}>
        <Text style={[styles.title, { color: palette.text }]} numberOfLines={2}>
          {title}
        </Text>
        <TouchableOpacity
          onPress={handleCopy}
          style={[styles.copyBtn, { borderColor: palette.outline, backgroundColor: palette.surface }]}
          activeOpacity={0.75}
        >
          <Text style={[styles.copyBtnText, { color: palette.text }]}>
            {copied ? '✔ Kopyalandı' : 'Kopyala'}
          </Text>
        </TouchableOpacity>
      </View>

      <View
        style={[
          styles.codeBox,
          { backgroundColor: palette.codeBg, borderLeftColor: palette.green },
        ]}
      >
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          <Text style={[styles.codeText, { color: palette.text, fontFamily: MONO_FONT }]}>
            {code}
          </Text>
        </ScrollView>
      </View>

      {tryItLabel && onTryIt ? (
        <TouchableOpacity
          onPress={onTryIt}
          style={[styles.tryItBtn, { backgroundColor: palette.green }]}
          activeOpacity={0.82}
        >
          <Text style={styles.tryItText}>{tryItLabel}</Text>
        </TouchableOpacity>
      ) : null}
    </View>
  );
}

export function NoteBox({
  text,
  palette,
  isMint = false,
}: {
  text: string;
  palette: D3Palette;
  isMint?: boolean;
}) {
  return (
    <View
      style={[
        styles.noteBox,
        {
          backgroundColor: isMint ? palette.mint : palette.cream,
          borderLeftColor: isMint ? palette.green : '#E0B400',
        },
      ]}
    >
      <Text style={[styles.noteText, { color: palette.darkNavy }]}>{text}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  frame: {
    borderRadius: 10,
    padding: 14,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
    gap: 8,
  },
  title: {
    flex: 1,
    fontSize: 15,
    fontWeight: '700',
  },
  copyBtn: {
    borderWidth: 1,
    borderRadius: 6,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  copyBtnText: {
    fontSize: 12,
    fontWeight: '600',
  },
  codeBox: {
    borderLeftWidth: 4,
    borderRadius: 6,
    padding: 12,
  },
  codeText: {
    fontSize: 12.5,
    lineHeight: 19,
  },
  tryItBtn: {
    alignSelf: 'flex-start',
    borderRadius: 8,
    paddingHorizontal: 18,
    paddingVertical: 10,
    marginTop: 12,
  },
  tryItText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '800',
  },
  noteBox: {
    borderLeftWidth: 5,
    borderRadius: 8,
    padding: 14,
  },
  noteText: {
    fontSize: 14,
    lineHeight: 20,
  },
});
