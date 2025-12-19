import React, { useState } from 'react';
import { TouchableOpacity, Text, StyleSheet, ViewStyle, TextStyle, Platform } from 'react-native';
import { Cloud9Theme } from '../../constants/cloud9-theme';

interface GlassButtonProps {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'outline';
  style?: ViewStyle;
  textStyle?: TextStyle;
  disabled?: boolean;
}

export const GlassButton: React.FC<GlassButtonProps> = ({
  title,
  onPress,
  variant = 'primary',
  style,
  textStyle,
  disabled = false,
}) => {
  const [isPressed, setIsPressed] = useState(false);

  const getButtonStyle = () => {
    const baseStyle: ViewStyle = {
      paddingVertical: 14,
      paddingHorizontal: 28,
      borderRadius: Cloud9Theme.borderRadius.medium,
      alignItems: 'center',
      justifyContent: 'center',
      minWidth: 120,
      opacity: disabled ? 0.5 : 1,
      transform: [{ scale: isPressed ? 0.98 : 1 }],
    };

    if (Platform.OS === 'web') {
      if (variant === 'primary') {
        return {
          ...baseStyle,
          background: 'linear-gradient(135deg, #37406E 0%, #1A1A4A 50%, #0C0726 100%)',
          boxShadow: isPressed
            ? '0 4px 20px rgba(26, 26, 74, 0.4)'
            : '0 8px 30px rgba(26, 26, 74, 0.5)',
        };
      } else if (variant === 'secondary') {
        return {
          ...baseStyle,
          backgroundColor: Cloud9Theme.colors.primary[600],
          backdropFilter: `blur(${Cloud9Theme.blur.medium}px)`,
          WebkitBackdropFilter: `blur(${Cloud9Theme.blur.medium}px)`,
          border: `2px solid ${Cloud9Theme.colors.primary[700]}`,
          boxShadow: '0 4px 15px rgba(55, 64, 110, 0.3)',
        };
      } else {
        return {
          ...baseStyle,
          backgroundColor: 'transparent',
          borderWidth: 2,
          borderColor: Cloud9Theme.colors.primary[600],
          boxShadow: '0 2px 10px rgba(55, 64, 110, 0.2)',
        };
      }
    } else {
      if (variant === 'primary') {
        return {
          ...baseStyle,
          backgroundColor: Cloud9Theme.colors.primary[600],
          shadowColor: Cloud9Theme.colors.primary[800],
          shadowOffset: { width: 0, height: 4 },
          shadowOpacity: 0.5,
          shadowRadius: 8,
          elevation: 8,
        };
      } else if (variant === 'secondary') {
        return {
          ...baseStyle,
          backgroundColor: Cloud9Theme.colors.primary[600],
          borderWidth: 2,
          borderColor: Cloud9Theme.colors.primary[700],
          shadowColor: Cloud9Theme.colors.primary[700],
          shadowOffset: { width: 0, height: 2 },
          shadowOpacity: 0.3,
          shadowRadius: 4,
          elevation: 4,
        };
      } else {
        return {
          ...baseStyle,
          backgroundColor: 'transparent',
          borderWidth: 2,
          borderColor: Cloud9Theme.colors.primary[600],
          shadowColor: Cloud9Theme.colors.primary[600],
          shadowOffset: { width: 0, height: 2 },
          shadowOpacity: 0.2,
          shadowRadius: 4,
          elevation: 2,
        };
      }
    }
  };

  const getTextStyle = () => {
    const baseStyle: TextStyle = {
      fontSize: Cloud9Theme.typography.fontSize.md,
      fontWeight: Cloud9Theme.typography.fontWeight.semibold,
      fontFamily: Cloud9Theme.typography.fontFamily.primary,
    };

    if (variant === 'primary') {
      return { ...baseStyle, color: '#FFFFFF', fontWeight: Cloud9Theme.typography.fontWeight.bold };
    } else if (variant === 'secondary') {
      return { ...baseStyle, color: '#FFFFFF', fontWeight: Cloud9Theme.typography.fontWeight.semibold };
    } else {
      return { ...baseStyle, color: Cloud9Theme.colors.primary[700], fontWeight: Cloud9Theme.typography.fontWeight.semibold };
    }
  };

  return (
    <TouchableOpacity
      style={[getButtonStyle(), style]}
      onPress={onPress}
      disabled={disabled}
      onPressIn={() => setIsPressed(true)}
      onPressOut={() => setIsPressed(false)}
      activeOpacity={0.8}
    >
      <Text style={[getTextStyle(), textStyle]}>{title}</Text>
    </TouchableOpacity>
  );
};

