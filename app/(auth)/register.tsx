import { View, Text, Alert, StyleSheet, ScrollView, TouchableOpacity, Platform } from 'react-native';
import { useState } from 'react';
import { useAuth } from '../../src/context/AuthContext';
import { useRouter } from 'expo-router';
import { GlassCard } from '../../components/glass/GlassCard';
import { GlassInput } from '../../components/glass/GlassInput';
import { GlassButton } from '../../components/glass/GlassButton';
import { BackgroundShapes } from '../../components/glass/BackgroundShapes';
import { Cloud9Theme } from '../../constants/cloud9-theme';
import { Ionicons } from '@expo/vector-icons';

export default function RegisterScreen() {
  const { register } = useAuth();
  const router = useRouter();

  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleRegister = async () => {
    if (!username || !email || !password) {
      Alert.alert('All fields are required');
      return;
    }

    const result = await register({ username, email, password });

    if (!result.success) {
      Alert.alert(result.message ?? 'Registration failed');
      return;
    }

    Alert.alert('Registration successful', 'Please login');
    router.replace('/(auth)/login');
  };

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
        <View style={styles.logoContainer}>
          <View style={styles.logoCircle}>
            <Ionicons name="cloud" size={40} color={Cloud9Theme.colors.primary[500]} />
          </View>
          <Text style={styles.title}>Cloud 9</Text>
          <Text style={styles.subtitle}>Create your account</Text>
        </View>

        <GlassCard variant="medium" style={styles.formCard}>
          <GlassInput
            label="Username"
            value={username}
            onChangeText={setUsername}
            placeholder="Choose a username"
            containerStyle={styles.inputContainer}
          />

          <GlassInput
            label="Email"
            value={email}
            onChangeText={setEmail}
            placeholder="Enter your email"
            keyboardType="email-address"
            autoCapitalize="none"
            containerStyle={styles.inputContainer}
          />

          <GlassInput
            label="Password"
            value={password}
            onChangeText={setPassword}
            placeholder="Create a password"
            secureTextEntry
            containerStyle={styles.inputContainer}
          />

          <GlassButton
            title="Register"
            onPress={handleRegister}
            variant="primary"
            style={styles.button}
          />

          <TouchableOpacity
            onPress={() => router.push('/(auth)/login')}
            style={styles.linkContainer}
          >
            <Text style={styles.linkText}>
              Already have an account? <Text style={styles.linkBold}>Login</Text>
            </Text>
          </TouchableOpacity>
        </GlassCard>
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
    padding: Cloud9Theme.spacing.md,
    paddingVertical: 40,
  },
  logoContainer: {
    alignItems: 'center',
    marginBottom: Cloud9Theme.spacing.xl,
  },
  logoCircle: {
    width: 80,
    height: 80,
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
    fontSize: Cloud9Theme.typography.fontSize.xxl,
    fontWeight: Cloud9Theme.typography.fontWeight.bold,
    color: Cloud9Theme.colors.charcoal[700],
    marginBottom: Cloud9Theme.spacing.xs,
    fontFamily: Cloud9Theme.typography.fontFamily.primary,
  },
  subtitle: {
    fontSize: Cloud9Theme.typography.fontSize.md,
    color: Cloud9Theme.colors.charcoal[700],
    fontFamily: Cloud9Theme.typography.fontFamily.primary,
  },
  formCard: {
    width: '100%',
    maxWidth: 400,
  },
  inputContainer: {
    marginBottom: Cloud9Theme.spacing.lg,
  },
  button: {
    width: '100%',
    marginTop: Cloud9Theme.spacing.md,
  },
  linkContainer: {
    marginTop: Cloud9Theme.spacing.lg,
    alignItems: 'center',
  },
  linkText: {
    fontSize: Cloud9Theme.typography.fontSize.sm,
    color: Cloud9Theme.colors.charcoal[600],
    fontFamily: Cloud9Theme.typography.fontFamily.primary,
  },
  linkBold: {
    fontWeight: Cloud9Theme.typography.fontWeight.semibold,
    color: Cloud9Theme.colors.primary[600],
  },
});
