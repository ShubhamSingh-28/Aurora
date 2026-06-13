import { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Alert,
} from 'react-native';
import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { signIn } from '../../lib/supabase';
import { useStore } from '../../store/useStore';

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const { setUser, hasCompletedOnboarding } = useStore();

  const handleLogin = async () => {
    if (!email.trim() || !password.trim()) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    setLoading(true);

    try {
      const data = await signIn(email, password);

      if (data.user) {
        setUser({
          id: data.user.id,
          email: data.user.email!,
          full_name: data.user.user_metadata?.full_name || '',
          created_at: data.user.created_at!,
          updated_at: new Date().toISOString(),
        });

        // Navigate based on onboarding status
        if (hasCompletedOnboarding) {
          router.replace('/(tabs)');
        } else {
          router.replace('/(onboarding)/profile-setup');
        }
      }
    } catch (error: any) {
      console.error('Login error:', error);
      Alert.alert('Error', error.message || 'Failed to log in');
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-dark-900">
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        className="flex-1"
      >
        <ScrollView className="flex-1 px-6">
          <View className="pt-12">
            <View className="items-center mb-10">
              <View className="w-20 h-20 bg-accent-500/10 rounded-3xl items-center justify-center mb-4">
                <Text className="text-4xl">👋</Text>
              </View>
              <Text className="text-3xl font-bold text-white mb-2 text-center">Welcome Back</Text>
              <Text className="text-base text-dark-300 text-center px-4">
                Log in to continue your personal health journey with Aurora
              </Text>
            </View>

            {/* Email Input */}
            <View className="mb-5">
              <Text className="text-dark-300 mb-2 text-sm font-semibold ml-1">EMAIL ADDRESS</Text>
              <TextInput
                value={email}
                onChangeText={setEmail}
                placeholder="name@example.com"
                placeholderTextColor="#475569"
                className="bg-dark-800 text-white px-5 py-4 rounded-2xl text-base border border-dark-700 focus:border-accent-500"
                keyboardType="email-address"
                autoCapitalize="none"
              />
            </View>

            {/* Password Input */}
            <View className="mb-8">
              <Text className="text-dark-300 mb-2 text-sm font-semibold ml-1">PASSWORD</Text>
              <TextInput
                value={password}
                onChangeText={setPassword}
                placeholder="Enter your password"
                placeholderTextColor="#475569"
                className="bg-dark-800 text-white px-5 py-4 rounded-2xl text-base border border-dark-700 focus:border-accent-500"
                secureTextEntry
                autoCapitalize="none"
              />
            </View>

            {/* Login Button */}
            <TouchableOpacity
              onPress={handleLogin}
              disabled={loading}
              activeOpacity={0.8}
              className={`bg-accent-500 rounded-2xl py-4 items-center shadow-lg shadow-accent-500/20 mb-6 ${
                loading ? 'opacity-50' : ''
              }`}
            >
              <Text className="text-white text-lg font-bold">
                {loading ? 'Logging in...' : 'Log In'}
              </Text>
            </TouchableOpacity>

            {/* Sign Up Link */}
            <View className="flex-row justify-center items-center pb-12">
              <Text className="text-dark-400 text-base">Don't have an account? </Text>
              <TouchableOpacity onPress={() => router.push('/(auth)/signup')}>
                <Text className="text-accent-400 font-bold text-base">Sign Up</Text>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
