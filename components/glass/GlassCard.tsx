import React from 'react';
import { View, ViewStyle, StyleSheet, Platform } from 'react-native';
import { Cloud9Theme } from '../../constants/cloud9-theme';

interface GlassCardProps {
  children: React.ReactNode;
  style?: ViewStyle;
  variant?: 'light' | 'medium' | 'dark';
  padding?: number;
}

export const GlassCard: React.FC<GlassCardProps> = ({
  children,
  style,
  variant = 'medium',
  padding = 20,
}) => {
  const glassStyle = {
    light: Cloud9Theme.colors.glass.light,
    medium: Cloud9Theme.colors.glass.medium,
    dark: Cloud9Theme.colors.glass.dark,
  }[variant];

  const webStyle = Platform.OS === 'web' ? {
    backgroundColor: glassStyle,
    backdropFilter: `blur(${Cloud9Theme.blur.medium}px)`,
    WebkitBackdropFilter: `blur(${Cloud9Theme.blur.medium}px)`,
    border: `1px solid ${Cloud9Theme.colors.glass.border}`,
  } : {};

  return (
    <View
      style={[
        styles.card,
        {
          padding,
          backgroundColor: Platform.OS === 'web' ? 'transparent' : glassStyle,
        },
        webStyle,
        style,
      ]}
    >
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    borderRadius: Cloud9Theme.borderRadius.large,
    shadowColor: Cloud9Theme.colors.primary[500],
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.15,
    shadowRadius: 20,
    elevation: 8,
  },
});

