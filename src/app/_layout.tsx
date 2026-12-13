import { DarkTheme, DefaultTheme, Stack, ThemeProvider } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { useColorScheme } from 'react-native';

import { AnimatedSplashOverlay } from '@/components/animated-icon';
import { useSession } from '@/hooks/use-session';

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const colorScheme = useColorScheme();
  const session = useSession();

  // Route guards: each role only sees its own screens. When the role changes
  // (finishing onboarding, logging out), the router moves to an allowed screen.
  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <AnimatedSplashOverlay />
      <Stack screenOptions={{ headerBackButtonDisplayMode: 'minimal' }}>
        <Stack.Protected guard={session.role === 'student'}>
          <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
          <Stack.Screen name="job/[id]" options={{ title: 'Job details' }} />
          <Stack.Screen name="apply/[id]" options={{ title: 'Apply', presentation: 'modal' }} />
        </Stack.Protected>

        <Stack.Protected guard={session.role === 'employer'}>
          <Stack.Screen name="employer" options={{ headerShown: false }} />
        </Stack.Protected>

        <Stack.Protected guard={session.role === null}>
          <Stack.Screen name="onboarding" options={{ headerShown: false }} />
        </Stack.Protected>
      </Stack>
    </ThemeProvider>
  );
}
