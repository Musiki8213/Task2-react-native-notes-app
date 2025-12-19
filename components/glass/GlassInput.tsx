import React from 'react';
import { TextInput, TextInputProps, StyleSheet, Platform, View, Text } from 'react-native';
import { Cloud9Theme } from '../../constants/cloud9-theme';

interface GlassInputProps extends TextInputProps {
  label?: string;
  containerStyle?: any;
}

export const GlassInput: React.FC<GlassInputProps> = ({
  label,
  style,
  containerStyle,
  ...props
}) => {
  const webStyle = Platform.OS === 'web' ? {
    backgroundColor: Cloud9Theme.colors.glass.light,
    backdropFilter: `blur(${Cloud9Theme.blur.light}px)`,
    WebkitBackdropFilter: `blur(${Cloud9Theme.blur.light}px)`,
    border: `1px solid ${Cloud9Theme.colors.glass.border}`,
  } : {};

  return (
    <View style={[styles.container, containerStyle]}>
      {label && <Text style={styles.label}>{label}</Text>}
      <TextInput
        style={[
          styles.input,
          {
            backgroundColor: Platform.OS === 'web' ? 'transparent' : Cloud9Theme.colors.glass.light,
          },
          webStyle,
          style,
        ]}
        placeholderTextColor={Cloud9Theme.colors.charcoal[400]}
        {...props}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: Cloud9Theme.spacing.md,
  },
  label: {
    fontSize: Cloud9Theme.typography.fontSize.sm,
    fontWeight: Cloud9Theme.typography.fontWeight.semibold,
    color: Cloud9Theme.colors.charcoal[800],
    marginBottom: Cloud9Theme.spacing.xs,
    fontFamily: Cloud9Theme.typography.fontFamily.primary,
  },
  input: {
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderRadius: Cloud9Theme.borderRadius.medium,
    fontSize: Cloud9Theme.typography.fontSize.md,
    color: Cloud9Theme.colors.charcoal[800],
    fontFamily: Cloud9Theme.typography.fontFamily.primary,
    minHeight: 48,
  },
});

