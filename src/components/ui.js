import Ionicons from '@expo/vector-icons/Ionicons';
import { router } from 'expo-router';
import { ActivityIndicator, Image, KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';

export const colors = {
  background: '#111923',
  panel: '#192531',
  raised: '#233341',
  border: '#334555',
  text: '#F2F6FA',
  muted: '#B1C0CE',
  accent: '#83E6C9',
  ink: '#102D27',
  danger: '#FF9F9F',
};

export function Screen({ children, scroll = false, title, home = false }) {
  function goBack() {
    if (router.canGoBack()) router.back();
    else router.replace('/');
  }

  return (
    <SafeAreaView style={styles.screen}>
      <KeyboardAvoidingView behavior="padding" enabled={Platform.OS === 'ios'} style={styles.content}>
        <View style={styles.bar}>
          {!home && (
            <Pressable accessibilityRole="button" accessibilityLabel="Back" onPress={goBack} style={styles.barButton}>
              <Ionicons name="chevron-back" size={24} color={colors.text} />
            </Pressable>
          )}
          <Text accessibilityRole="header" numberOfLines={1} style={styles.barTitle}>{title}</Text>
        </View>
        {scroll
          ? <ScrollView contentInsetAdjustmentBehavior="never" contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">{children}</ScrollView>
          : children}
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

export function Heading({ children }) {
  return <Text accessibilityRole="header" style={styles.heading}>{children}</Text>;
}

export function Body({ children, style = undefined }) {
  return <Text style={[styles.body, style]}>{children}</Text>;
}

export function Button({ title, onPress, variant = 'primary', disabled = false, label = title }) {
  const foreground = variant === 'primary' ? colors.ink : variant === 'danger' ? colors.danger : colors.text;
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ disabled }}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [
        styles.button, variant === 'primary' ? styles.primary : styles.secondary,
        (pressed || disabled) && styles.dimmed,
      ]}
    >
      <Text style={[styles.buttonLabel, { color: foreground }]}>{title}</Text>
    </Pressable>
  );
}

export function Segmented({ options, value, onChange }) {
  return (
    <View accessibilityRole="radiogroup" style={styles.segmented}>
      {options.map(option => (
        <Pressable
          key={option}
          accessibilityRole="radio"
          accessibilityState={{ checked: value === option }}
          onPress={() => onChange(option)}
          style={[styles.segment, value === option && styles.selected]}
        >
          <Text style={[styles.segmentLabel, value === option && styles.selectedLabel]}>{option}</Text>
        </Pressable>
      ))}
    </View>
  );
}

export function GameCover({ source }) {
  const [failed, setFailed] = useState('');
  return source && failed !== source
    ? <Image source={{ uri: source }} style={styles.cover} onError={() => setFailed(source)} />
    : <View style={[styles.cover, styles.placeholder]}><Ionicons name="game-controller-outline" size={24} color={colors.muted} /></View>;
}

/** @param {import('react-native').TextInputProps} props */
export function Input({ style, ...props }) {
  return <TextInput placeholderTextColor={colors.muted} style={[styles.input, style]} {...props} />;
}

export function EmptyState({ title, description, children = null }) {
  return (
    <View style={styles.empty}>
      <Text style={styles.emptyTitle}>{title}</Text>
      <Body style={styles.centered}>{description}</Body>
      {children}
    </View>
  );
}

export function Loading({ label = 'Loading' }) {
  return <ActivityIndicator accessibilityLabel={label} color={colors.accent} style={styles.loading} />;
}

export function BackToBasket() {
  return <Button title="Back to My Basket" variant="secondary" onPress={() => router.dismissTo('/')} />;
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  content: { flex: 1 },
  bar: { minHeight: 56, paddingHorizontal: 16, flexDirection: 'row', alignItems: 'center', gap: 4, borderBottomWidth: 1, borderColor: colors.border },
  barButton: { width: 44, height: 44, alignItems: 'center', justifyContent: 'center' },
  barTitle: { flex: 1, color: colors.text, fontSize: 19, fontWeight: '700' },
  scroll: { padding: 16, paddingBottom: 24, gap: 12 },
  heading: { color: colors.text, fontWeight: '700', fontSize: 24 },
  body: { color: colors.muted, fontSize: 15, lineHeight: 22 },
  button: {
    minHeight: 48, paddingHorizontal: 14, paddingVertical: 8, borderRadius: 8,
    alignItems: 'center', justifyContent: 'center', borderWidth: 1,
  },
  primary: { backgroundColor: colors.accent, borderColor: colors.accent },
  secondary: { backgroundColor: colors.panel, borderColor: colors.border },
  dimmed: { opacity: 0.62 },
  buttonLabel: { fontSize: 14, fontWeight: '600', textAlign: 'center' },
  segmented: { flexDirection: 'row', borderRadius: 8, borderWidth: 1, borderColor: colors.border, overflow: 'hidden' },
  segment: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 8, minHeight: 48 },
  selected: { backgroundColor: colors.raised },
  segmentLabel: { color: colors.muted, fontWeight: '600' },
  selectedLabel: { color: colors.accent },
  cover: { width: 60, height: 40, borderRadius: 6, backgroundColor: colors.raised },
  input: { minHeight: 48, paddingHorizontal: 12, paddingVertical: 8, borderWidth: 1, borderColor: colors.border, borderRadius: 8, backgroundColor: colors.panel, color: colors.text, fontSize: 16 },
  placeholder: { alignItems: 'center', justifyContent: 'center' },
  empty: { alignItems: 'center', padding: 16, gap: 8 },
  emptyTitle: { color: colors.text, fontSize: 16, fontWeight: '700', textAlign: 'center' },
  centered: { textAlign: 'center' },
  loading: { padding: 24 },
});
