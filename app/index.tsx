import { useEffect } from 'react';
import { View, Text, ActivityIndicator } from 'react-native';
import { router } from 'expo-router';
import { useStore } from '../store/useStore';
import { getCurrentUser } from '../lib/supabase';

export default function Index() {
  const { user, hasCompletedOnboarding, setUser } = useStore();

  useEffect(() => {
    checkAuthStatus();
  }, []);

  const checkAuthStatus = async () => {
    try {
      const currentUser = await getCurrentUser();

      if (!currentUser) {
        // Not authenticated, go to onboarding
        setTimeout(() => {
          router.replace('/(onboarding)');
        }, 1000);
        return;
      }

      // Set user in store
      setUser({
        id: currentUser.id,
        email: currentUser.email!,
        full_name: currentUser.user_metadata?.full_name || '',
        created_at: currentUser.created_at!,
        updated_at: new Date().toISOString(),
      });

      // Check if onboarding is complete
      if (!hasCompletedOnboarding) {
        setTimeout(() => {
          router.replace('/(onboarding)/profile-setup');
        }, 1000);
      } else {
        setTimeout(() => {
          router.replace('/(tabs)');
        }, 1000);
      }
    } catch (error) {
      console.error('Error checking auth:', error);
      setTimeout(() => {
        router.replace('/(onboarding)');
      }, 1000);
    }
  };

  return (
    <View className="flex-1 bg-dark-900 items-center justify-center px-6">
      <View className="w-24 h-24 bg-accent-500/10 rounded-3xl items-center justify-center mb-6">
        <Text className="text-5xl">✨</Text>
      </View>
      <Text className="text-5xl font-bold text-white mb-2">Aurora</Text>
      <Text className="text-xl text-dark-300 mb-12 text-center">Your AI Health Companion</Text>
      <View className="h-1 w-48 bg-dark-800 rounded-full overflow-hidden">
        <ActivityIndicator size="small" color="#14b8a6" />
      </View>
    </View>
  );
}
