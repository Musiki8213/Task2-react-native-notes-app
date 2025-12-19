import { View, Text, Alert, StyleSheet, ScrollView, TouchableOpacity, Platform } from 'react-native';
import { useState, useEffect } from 'react';
import { useAuth } from '../../src/context/AuthContext';
import { useRouter } from 'expo-router';
import { GlassCard } from '../../components/glass/GlassCard';
import { GlassInput } from '../../components/glass/GlassInput';
import { GlassButton } from '../../components/glass/GlassButton';
import { BackgroundShapes } from '../../components/glass/BackgroundShapes';
import { Cloud9Theme } from '../../constants/cloud9-theme';
import { Ionicons } from '@expo/vector-icons';

export default function ProfileScreen() {
  const router = useRouter();
  const { user, updateUser, logout } = useAuth();
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  useEffect(() => {
    if (user) {
      setUsername(user.username);
      setEmail(user.email);
      setPassword(user.password);
    }
  }, [user]);

  const handleUpdate = async () => {
    if (!username || !email || !password) {
      Alert.alert('Please fill all fields');
      return;
    }

    try {
      await updateUser({ username, email, password });
      Alert.alert('Profile updated!');
      router.replace('/');
    } catch (error) {
      console.log(error);
      Alert.alert('Failed to update profile');
    }
  };

  const handleLogout = () => {
    logout();
    router.replace('/(auth)/login');
  };

  const containerStyle = Platform.OS === 'web' ? {
    background: Cloud9Theme.colors.background.primary,
    minHeight: '100vh',
  } : {
    backgroundColor: Cloud9Theme.colors.primary[50],
  };

  if (!user) {
    return (
      <View style={[styles.container, containerStyle]}>
        <BackgroundShapes />
        <View style={styles.centerContent}>
          <GlassCard variant="medium" style={styles.emptyCard}>
            <Ionicons name="person-circle-outline" size={64} color={Cloud9Theme.colors.charcoal[400]} />
            <Text style={styles.emptyText}>Please log in to access your profile.</Text>
            <GlassButton
              title="Go to Login"
              onPress={() => router.push('/(auth)/login')}
              variant="primary"
              style={styles.button}
            />
          </GlassCard>
        </View>
      </View>
    );
  }

  return (
    <View style={[styles.container, containerStyle]}>
      <BackgroundShapes />
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => router.back()}
          >
            <Ionicons name="arrow-back" size={24} color={Cloud9Theme.colors.charcoal[700]} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Profile</Text>
          <View style={styles.backButton} />
        </View>

        <GlassCard variant="medium" style={styles.profileCard}>
          <View style={styles.avatarSection}>
            <View style={styles.avatarLarge}>
              <Text style={styles.avatarText}>
                {user.username?.charAt(0).toUpperCase() || 'U'}
              </Text>
            </View>
            <Text style={styles.userName}>{user.username}</Text>
            <Text style={styles.userEmail}>{user.email}</Text>
          </View>

          <View style={styles.formSection}>
            <GlassInput
              label="Username"
              value={username}
              onChangeText={setUsername}
              containerStyle={styles.inputContainer}
            />

            <GlassInput
              label="Email"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
              containerStyle={styles.inputContainer}
            />

            <GlassInput
              label="Password"
              value={password}
              onChangeText={setPassword}
              secureTextEntry
              containerStyle={styles.inputContainer}
            />

            <View style={styles.buttonContainer}>
              <GlassButton
                title="Update Profile"
                onPress={handleUpdate}
                variant="primary"
                style={styles.updateButton}
              />
              <GlassButton
                title="Logout"
                onPress={handleLogout}
                variant="outline"
                style={styles.logoutButton}
                textStyle={styles.logoutText}
              />
            </View>
          </View>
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
    padding: Cloud9Theme.spacing.md,
    paddingTop: Cloud9Theme.spacing.lg,
  },
  centerContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: Cloud9Theme.spacing.md,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: Cloud9Theme.spacing.lg,
  },
  backButton: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    fontSize: Cloud9Theme.typography.fontSize.xxl,
    fontWeight: Cloud9Theme.typography.fontWeight.bold,
    color: Cloud9Theme.colors.charcoal[700],
    fontFamily: Cloud9Theme.typography.fontFamily.primary,
  },
  profileCard: {
    width: '100%',
    maxWidth: 600,
    alignSelf: 'center',
  },
  avatarSection: {
    alignItems: 'center',
    marginBottom: Cloud9Theme.spacing.xl,
    paddingBottom: Cloud9Theme.spacing.xl,
    borderBottomWidth: 1,
    borderBottomColor: Cloud9Theme.colors.glass.border,
  },
  avatarLarge: {
    width: 100,
    height: 100,
    borderRadius: Cloud9Theme.borderRadius.round,
    backgroundColor: Cloud9Theme.colors.primary[500],
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Cloud9Theme.spacing.md,
    ...(Platform.OS === 'web' && {
      background: Cloud9Theme.colors.background.accent,
    }),
  },
  avatarText: {
    fontSize: Cloud9Theme.typography.fontSize.xxxl,
    fontWeight: Cloud9Theme.typography.fontWeight.bold,
    color: '#FFFFFF',
    fontFamily: Cloud9Theme.typography.fontFamily.primary,
  },
  userName: {
    fontSize: Cloud9Theme.typography.fontSize.xl,
    fontWeight: Cloud9Theme.typography.fontWeight.semibold,
    color: Cloud9Theme.colors.charcoal[700],
    marginBottom: Cloud9Theme.spacing.xs,
    fontFamily: Cloud9Theme.typography.fontFamily.primary,
  },
  userEmail: {
    fontSize: Cloud9Theme.typography.fontSize.sm,
    color: Cloud9Theme.colors.charcoal[700],
    fontFamily: Cloud9Theme.typography.fontFamily.primary,
  },
  formSection: {
    width: '100%',
  },
  inputContainer: {
    marginBottom: Cloud9Theme.spacing.lg,
  },
  buttonContainer: {
    gap: Cloud9Theme.spacing.md,
    marginTop: Cloud9Theme.spacing.lg,
  },
  updateButton: {
    width: '100%',
  },
  logoutButton: {
    width: '100%',
  },
  logoutText: {
    color: Cloud9Theme.colors.primary[600],
  },
  emptyCard: {
    alignItems: 'center',
    paddingVertical: Cloud9Theme.spacing.xxl,
    maxWidth: 400,
  },
  emptyText: {
    fontSize: Cloud9Theme.typography.fontSize.md,
    color: Cloud9Theme.colors.charcoal[600],
    marginTop: Cloud9Theme.spacing.md,
    marginBottom: Cloud9Theme.spacing.lg,
    textAlign: 'center',
    fontFamily: Cloud9Theme.typography.fontFamily.primary,
  },
  button: {
    width: '100%',
  },
});
