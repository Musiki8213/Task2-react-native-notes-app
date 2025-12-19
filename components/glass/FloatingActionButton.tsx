import React from 'react';
import { TouchableOpacity, StyleSheet, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Cloud9Theme } from '../../constants/cloud9-theme';

interface FloatingActionButtonProps {
  onPress: () => void;
  icon?: keyof typeof Ionicons.glyphMap;
}

export const FloatingActionButton: React.FC<FloatingActionButtonProps> = ({
  onPress,
  icon = 'add',
}) => {
  const webStyle = Platform.OS === 'web' ? {
    background: 'linear-gradient(135deg, #37406E 0%, #1A1A4A 50%, #0C0726 100%)',
    boxShadow: '0 12px 40px rgba(26, 26, 74, 0.6)',
    position: 'fixed' as const,
    bottom: 32,
    right: 32,
    zIndex: 1000,
  } : {};

  return (
    <TouchableOpacity
      style={[
        styles.fab,
        {
          backgroundColor: Platform.OS === 'web' ? 'transparent' : Cloud9Theme.colors.primary[600],
        },
        webStyle,
      ]}
      onPress={onPress}
      activeOpacity={0.8}
    >
      <Ionicons name={icon} size={28} color="#FFFFFF" />
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  fab: {
    width: 64,
    height: 64,
    borderRadius: Cloud9Theme.borderRadius.round,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: Cloud9Theme.colors.primary[800],
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.6,
    shadowRadius: 20,
    elevation: 16,
  },
});

