import React from 'react';
import { Pressable, StyleSheet, Text, TextInput, TextInputProps, View } from 'react-native';

export const palette = {
  background: '#0B1220',
  card: '#151F31',
  cardAlt: '#1C2940',
  text: '#F4F7FB',
  muted: '#AAB7CA',
  accent: '#70D6A8',
  danger: '#FF8B8B',
  border: '#2B3A52',
};

export function Screen({ children }: React.PropsWithChildren) {
  return <View style={styles.screen}>{children}</View>;
}

export function Card({ children }: React.PropsWithChildren) {
  return <View style={styles.card}>{children}</View>;
}

export function Heading({ children }: React.PropsWithChildren) {
  return <Text style={styles.heading}>{children}</Text>;
}

export function Label({ children }: React.PropsWithChildren) {
  return <Text style={styles.label}>{children}</Text>;
}

export function Field(props: TextInputProps) {
  return <TextInput placeholderTextColor={palette.muted} {...props} style={[styles.field, props.style]} />;
}

export function Button({
  title,
  onPress,
  secondary = false,
}: {
  title: string;
  onPress: () => void;
  secondary?: boolean;
}) {
  return (
    <Pressable onPress={onPress} style={[styles.button, secondary && styles.secondaryButton]}>
      <Text style={[styles.buttonText, secondary && styles.secondaryButtonText]}>{title}</Text>
    </Pressable>
  );
}

export const formatCop = (value: number) =>
  new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    maximumFractionDigits: 0,
  }).format(value || 0);

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: palette.background,
    padding: 20,
    gap: 16,
  },
  card: {
    backgroundColor: palette.card,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: palette.border,
    padding: 18,
    gap: 10,
  },
  heading: { color: palette.text, fontSize: 28, fontWeight: '800' },
  label: { color: palette.muted, fontSize: 14, fontWeight: '600' },
  field: {
    backgroundColor: palette.cardAlt,
    borderWidth: 1,
    borderColor: palette.border,
    color: palette.text,
    paddingHorizontal: 14,
    paddingVertical: 13,
    borderRadius: 12,
    fontSize: 16,
  },
  button: {
    backgroundColor: palette.accent,
    padding: 15,
    borderRadius: 12,
    alignItems: 'center',
  },
  secondaryButton: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: palette.border,
  },
  buttonText: { color: '#07140E', fontSize: 16, fontWeight: '800' },
  secondaryButtonText: { color: palette.text },
});
