import React from 'react';
import { View, StyleSheet, Platform } from 'react-native';
import { Cloud9Theme } from '../../constants/cloud9-theme';

export const BackgroundShapes: React.FC = () => {
  if (Platform.OS !== 'web') {
    return null; // Only render on web for now
  }

  const shapeStyle = (customStyle: any) => ({
    position: 'absolute' as const,
    ...customStyle,
  });

  return (
    <View style={StyleSheet.absoluteFill} pointerEvents="none">
      {/* Geometric shapes using web-specific styling */}
      <View
        style={[
          shapeStyle({
            width: 300,
            height: 300,
            top: '10%',
            left: '5%',
            opacity: 0.6,
          }),
          Platform.OS === 'web' && {
            background: `linear-gradient(135deg, ${Cloud9Theme.colors.primary[200]}40, ${Cloud9Theme.colors.primary[300]}40)`,
            borderRadius: '30% 70% 70% 30% / 30% 30% 70% 70%',
            filter: 'blur(60px)',
            transform: 'rotate(45deg)',
          },
        ]}
      />
      <View
        style={[
          shapeStyle({
            width: 400,
            height: 400,
            bottom: '10%',
            right: '5%',
            opacity: 0.5,
          }),
          Platform.OS === 'web' && {
            background: `linear-gradient(135deg, ${Cloud9Theme.colors.primary[400]}40, ${Cloud9Theme.colors.primary[300]}40)`,
            borderRadius: '70% 30% 30% 70% / 70% 70% 30% 30%',
            filter: 'blur(80px)',
            transform: 'rotate(-45deg)',
          },
        ]}
      />
      <View
        style={[
          shapeStyle({
            width: 250,
            height: 250,
            top: '50%',
            left: '50%',
            opacity: 0.4,
          }),
          Platform.OS === 'web' && {
            background: `linear-gradient(135deg, ${Cloud9Theme.colors.primary[100]}50, ${Cloud9Theme.colors.primary[200]}50)`,
            borderRadius: '50%',
            transform: 'translate(-50%, -50%)',
            filter: 'blur(50px)',
          },
        ]}
      />
      <View
        style={[
          shapeStyle({
            width: 200,
            height: 200,
            top: '70%',
            left: '20%',
            opacity: 0.5,
          }),
          Platform.OS === 'web' && {
            background: `linear-gradient(135deg, ${Cloud9Theme.colors.primary[300]}40, ${Cloud9Theme.colors.primary[200]}40)`,
            borderRadius: '30% 70% 70% 30% / 30% 30% 70% 70%',
            filter: 'blur(40px)',
            transform: 'rotate(120deg)',
          },
        ]}
      />
    </View>
  );
};

