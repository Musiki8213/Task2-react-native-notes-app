import { Stack } from 'expo-router';
import { useEffect, useState } from 'react';
import { Text, View } from 'react-native';
import { AuthProvider, useAuth } from '../src/context/AuthContext';

function RootNavigation() {
  const { user } = useAuth();
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    setIsReady(true);
  }, []);

  if (!isReady) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <Text>Loading...</Text>
      </View>
    );
  }

  if (!user) {
    // Not logged in → show auth screens
    return (
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="login" />
        <Stack.Screen name="register" />
      </Stack>
    );
  }

  // Logged in → show main app screens (tabs)
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" />         {/* app/(tabs)/index.tsx */}
      <Stack.Screen name="add-note" />     {/* app/(tabs)/add-note.tsx */}
      <Stack.Screen name="profile" />      {/* app/(tabs)/profile.tsx */}
    </Stack>
  );
}

export default function RootLayout() {
  return (
    <AuthProvider>
      <RootNavigation />
    </AuthProvider>
  );
}
