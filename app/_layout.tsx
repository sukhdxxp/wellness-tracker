import { useFonts } from 'expo-font';
import { Stack, useRouter, useSegments } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { Platform } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import {
  SpaceGrotesk_700Bold,
} from '@expo-google-fonts/space-grotesk';
import {
  Inter_400Regular,
  Inter_500Medium,
  Inter_700Bold,
} from '@expo-google-fonts/inter';
import { ToastProvider } from '@/components/ui/ToastProvider';
import { AuthProvider } from '@/components/AuthProvider';
import { colors } from '@/config/theme';
import { isOnboarded } from '@/lib/storage';

// H5: Web keyboard focus indicators
if (Platform.OS === 'web' && typeof document !== 'undefined') {
  const style = document.createElement('style');
  style.textContent = `
    [role="button"]:focus-visible,
    [role="tab"]:focus-visible,
    [role="radio"]:focus-visible,
    [role="checkbox"]:focus-visible,
    a:focus-visible,
    button:focus-visible,
    input[type="range"]:focus-visible {
      outline: 2px solid ${colors.teal} !important;
      outline-offset: 2px !important;
    }
    /* Remove default outline for mouse users */
    :focus:not(:focus-visible) {
      outline: none;
    }
  `;
  document.head.appendChild(style);
}

export { ErrorBoundary } from 'expo-router';

// Context so onboarding screen can signal completion
const OnboardingContext = createContext<{ completeOnboarding: () => void }>({
  completeOnboarding: () => {},
});
export const useOnboarding = () => useContext(OnboardingContext);

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [loaded, error] = useFonts({
    SpaceGrotesk_700Bold,
    Inter_400Regular,
    Inter_500Medium,
    Inter_700Bold,
  });
  const [onboarded, setOnboardedState] = useState<boolean | null>(null);
  const router = useRouter();
  const segments = useSegments();

  useEffect(() => {
    if (error) throw error;
  }, [error]);

  // Check onboarding flag once fonts are loaded
  useEffect(() => {
    if (loaded) {
      isOnboarded().then((val) => {
        setOnboardedState(val);
        SplashScreen.hideAsync();
      });
    }
  }, [loaded]);

  const completeOnboarding = useCallback(() => {
    setOnboardedState(true);
  }, []);

  // Redirect based on onboarding state
  useEffect(() => {
    if (onboarded === null) return;

    const inOnboarding = segments[0] === 'onboarding';

    if (!onboarded && !inOnboarding) {
      router.replace('/onboarding');
    } else if (onboarded && inOnboarding) {
      router.replace('/(tabs)');
    }
  }, [onboarded, segments]);

  if (!loaded || onboarded === null) {
    return null;
  }

  return (
    <OnboardingContext.Provider value={{ completeOnboarding }}>
      <ToastProvider>
        <AuthProvider>
          <StatusBar style="dark" />
          <Stack screenOptions={{ headerShown: false }}>
            <Stack.Screen name="(tabs)" />
            <Stack.Screen name="onboarding" options={{ gestureEnabled: false }} />
          </Stack>
        </AuthProvider>
      </ToastProvider>
    </OnboardingContext.Provider>
  );
}
