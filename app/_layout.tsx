import { ClerkProvider } from '@clerk/clerk-expo'
import { tokenCache } from '@clerk/clerk-expo/token-cache'
import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';
import { QueryClient, QueryClientProvider } from "@tanstack/react-query"

import { useColorScheme } from '@/hooks/use-color-scheme';




export default function RootLayout() {
  const queryClient = new QueryClient();
  const colorScheme = useColorScheme();

  return (

 <ClerkProvider 
 tokenCache={tokenCache}
   publishableKey={process.env.EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY}
 >
      <QueryClientProvider client={queryClient}>
        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Screen name="(auth)" />
          <Stack.Screen name="(tabs)" />
        </Stack>
        <StatusBar style="dark" />
      </QueryClientProvider>
    </ClerkProvider>
  );
}
 