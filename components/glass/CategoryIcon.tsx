import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Cloud9Theme } from '../../constants/cloud9-theme';

type Category = 'work' | 'study' | 'personal';

interface CategoryIconProps {
  category: Category;
  size?: number;
}

const categoryConfig: Record<Category, { icon: keyof typeof Ionicons.glyphMap; color: string }> = {
  work: {
    icon: 'briefcase',
    color: Cloud9Theme.colors.primary[600],
  },
  study: {
    icon: 'book',
    color: Cloud9Theme.colors.primary[400],
  },
  personal: {
    icon: 'heart',
    color: Cloud9Theme.colors.primary[500],
  },
};

export const CategoryIcon: React.FC<CategoryIconProps> = ({ category, size = 20 }) => {
  const config = categoryConfig[category];

  return (
    <View style={styles.container}>
      <Ionicons name={config.icon} size={size} color={config.color} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});

