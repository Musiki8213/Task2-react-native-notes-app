import { View, Text, StyleSheet, Animated, Platform, ScrollView } from 'react-native';
import { useEffect, useRef } from 'react';
import { router } from 'expo-router';
import { useAuth } from '../../src/context/AuthContext';
import { GlassCard } from '../../components/glass/GlassCard';
import { GlassButton } from '../../components/glass/GlassButton';
import { BackgroundShapes } from '../../components/glass/BackgroundShapes';
import { Cloud9Theme } from '../../constants/cloud9-theme';
import { Ionicons } from '@expo/vector-icons';

export default function LandingScreen() {
  const { user } = useAuth();

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(40)).current;

  useEffect(() => {
    if (user) {
      router.replace('/(tabs)');
    }

    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 900,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 900,
        useNativeDriver: true,
      }),
    ]).start();
  }, [user]);

  const containerStyle = Platform.OS === 'web' ? {
    background: Cloud9Theme.colors.background.primary,
    minHeight: '100vh',
  } : {
    backgroundColor: Cloud9Theme.colors.primary[50],
  };

  return (
    <View style={[styles.container, containerStyle]}>
      <BackgroundShapes />
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Animated.View
          style={[
            styles.content,
            { opacity: fadeAnim, transform: [{ translateY: slideAnim }] },
          ]}
        >
          <GlassCard variant="medium" padding={40} style={styles.card}>
            {/* Logo/Icon */}
            <View style={styles.logoContainer}>
              <View style={styles.logoCircle}>
                <Ionicons name="cloud" size={48} color={Cloud9Theme.colors.primary[500]} />
              </View>
              <Text style={styles.title}>Cloud 9</Text>
              <Text style={styles.tagline}>Your notes, elevated</Text>
            </View>

            <Text style={styles.subtitle}>
              A luxurious, calming space to capture your thoughts, ideas, and daily tasks — all in one beautiful place.
            </Text>

            <View style={styles.features}>
              <View style={styles.featureRow}>
                <Ionicons name="checkmark-circle" size={20} color={Cloud9Theme.colors.primary[500]} />
                <Text style={styles.feature}>Create and organise notes by category</Text>
              </View>
              <View style={styles.featureRow}>
                <Ionicons name="checkmark-circle" size={20} color={Cloud9Theme.colors.primary[500]} />
                <Text style={styles.feature}>Edit and update notes anytime</Text>
              </View>
              <View style={styles.featureRow}>
                <Ionicons name="checkmark-circle" size={20} color={Cloud9Theme.colors.primary[500]} />
                <Text style={styles.feature}>Secure login and profile management</Text>
              </View>
              <View style={styles.featureRow}>
                <Ionicons name="checkmark-circle" size={20} color={Cloud9Theme.colors.primary[500]} />
                <Text style={styles.feature}>Search and sort your notes easily</Text>
              </View>
            </View>

            <Text style={styles.footerText}>
              Get started by logging in or creating a new account.
            </Text>

            <View style={styles.buttonContainer}>
              <GlassButton
                title="Login"
                onPress={() => router.push('/(auth)/login')}
                variant="primary"
                style={styles.button}
              />
              <GlassButton
                title="Create Account"
                onPress={() => router.push('/(auth)/register')}
                variant="outline"
                style={styles.button}
              />
            </View>
          </GlassCard>
        </Animated.View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: '100%',
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 40,
    paddingHorizontal: 20,
  },
  content: {
    width: '100%',
    maxWidth: 600,
    alignItems: 'center',
  },
  card: {
    width: '100%',
  },
  logoContainer: {
    alignItems: 'center',
    marginBottom: Cloud9Theme.spacing.xl,
  },
  logoCircle: {
    width: 100,
    height: 100,
    borderRadius: Cloud9Theme.borderRadius.round,
    backgroundColor: Cloud9Theme.colors.glass.light,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Cloud9Theme.spacing.md,
    ...(Platform.OS === 'web' && {
      backdropFilter: `blur(${Cloud9Theme.blur.medium}px)`,
      WebkitBackdropFilter: `blur(${Cloud9Theme.blur.medium}px)`,
    }),
  },
  title: {
    fontSize: Cloud9Theme.typography.fontSize.xxxl,
    fontWeight: Cloud9Theme.typography.fontWeight.bold,
    textAlign: 'center',
    marginBottom: Cloud9Theme.spacing.xs,
    color: Cloud9Theme.colors.charcoal[700],
    fontFamily: Cloud9Theme.typography.fontFamily.primary,
    letterSpacing: -1,
  },
  tagline: {
    fontSize: Cloud9Theme.typography.fontSize.md,
    fontWeight: Cloud9Theme.typography.fontWeight.light,
    textAlign: 'center',
    color: Cloud9Theme.colors.charcoal[700],
    fontFamily: Cloud9Theme.typography.fontFamily.primary,
    fontStyle: 'italic',
  },
  subtitle: {
    fontSize: Cloud9Theme.typography.fontSize.md,
    textAlign: 'center',
    color: Cloud9Theme.colors.charcoal[600],
    marginBottom: Cloud9Theme.spacing.xl,
    lineHeight: 24,
    fontFamily: Cloud9Theme.typography.fontFamily.primary,
  },
  features: {
    marginBottom: Cloud9Theme.spacing.xl,
    width: '100%',
  },
  featureRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Cloud9Theme.spacing.sm,
    paddingLeft: Cloud9Theme.spacing.xs,
  },
  feature: {
    fontSize: Cloud9Theme.typography.fontSize.sm,
    color: Cloud9Theme.colors.charcoal[600],
    marginLeft: Cloud9Theme.spacing.sm,
    fontFamily: Cloud9Theme.typography.fontFamily.primary,
  },
  footerText: {
    fontSize: Cloud9Theme.typography.fontSize.sm,
    color: Cloud9Theme.colors.charcoal[700],
    textAlign: 'center',
    marginBottom: Cloud9Theme.spacing.lg,
    fontFamily: Cloud9Theme.typography.fontFamily.primary,
  },
  buttonContainer: {
    width: '100%',
    gap: Cloud9Theme.spacing.md,
  },
  button: {
    width: '100%',
  },
});
