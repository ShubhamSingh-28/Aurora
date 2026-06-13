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
import { signUp } from '../../lib/supabase';
import { useStore } from '../../store/useStore';

export default function SignUpScreen() {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const { setUser } = useStore();

  const handleSignUp = async () => {
    // Validation
    if (!fullName.trim() || !email.trim() || !password.trim()) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    if (password !== confirmPassword) {
      Alert.alert('Error', 'Passwords do not match');
      return;
    }

    if (password.length < 6) {
      Alert.alert('Error', 'Password must be at least 6 characters');
      return;
    }

    setLoading(true);

    try {
      const data = await signUp(email, password, fullName);

      // Set user in store
      if (data.user) {
        setUser({
          id: data.user.id,
          email: data.user.email!,
          full_name: fullName,
          created_at: data.user.created_at!,
          updated_at: new Date().toISOString(),
        });

        // Navigate to profile setup
        router.replace('/(onboarding)/profile-setup');
      }
    } catch (error: any) {
      console.error('Signup error:', error);
      Alert.alert('Error', error.message || 'Failed to create account');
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
            <View className="pt-8">
            <View className="items-center mb-8">
              <View className="w-20 h-20 bg-accent-500/10 rounded-3xl items-center justify-center mb-4">
                <Text className="text-4xl">✨</Text>
              </View>
              <Text className="text-3xl font-bold text-white mb-2 text-center">Create Account</Text>
              <Text className="text-base text-dark-300 text-center px-4">
                Join Aurora and start your personal wellness journey today
              </Text>
            </View>

            {/* Full Name Input */}
            <View className="mb-5">
              <Text className="text-dark-300 mb-2 text-sm font-semibold ml-1">FULL NAME</Text>
              <TextInput
                value={fullName}
                onChangeText={setFullName}
                placeholder="John Doe"
                placeholderTextColor="#475569"
                className="bg-dark-800 text-white px-5 py-4 rounded-2xl text-base border border-dark-700 focus:border-accent-500"
                autoCapitalize="words"
              />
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
            <View className="mb-5">
              <Text className="text-dark-300 mb-2 text-sm font-semibold ml-1">PASSWORD</Text>
              <TextInput
                value={password}
                onChangeText={setPassword}
                placeholder="Min. 6 characters"
                placeholderTextColor="#475569"
                className="bg-dark-800 text-white px-5 py-4 rounded-2xl text-base border border-dark-700 focus:border-accent-500"
                secureTextEntry
                autoCapitalize="none"
              />
            </View>

            {/* Confirm Password Input */}
            <View className="mb-8">
              <Text className="text-dark-300 mb-2 text-sm font-semibold ml-1">CONFIRM PASSWORD</Text>
              <TextInput
                value={confirmPassword}
                onChangeText={setConfirmPassword}
                placeholder="Re-enter password"
                placeholderTextColor="#475569"
                className="bg-dark-800 text-white px-5 py-4 rounded-2xl text-base border border-dark-700 focus:border-accent-500"
                secureTextEntry
                autoCapitalize="none"
              />
            </View>

            {/* Sign Up Button */}
            <TouchableOpacity
              onPress={handleSignUp}
              disabled={loading}
              activeOpacity={0.8}
              className={`bg-accent-500 rounded-2xl py-4 items-center shadow-lg shadow-accent-500/20 mb-6 ${
                loading ? 'opacity-50' : ''
              }`}
            >
              <Text className="text-white text-lg font-bold">
                {loading ? 'Creating Account...' : 'Create Account'}
              </Text>
            </TouchableOpacity>

            {/* Login Link */}
            <View className="flex-row justify-center items-center pb-12">
              <Text className="text-dark-400 text-base">Already have an account? </Text>
              <TouchableOpacity onPress={() => router.push('/(auth)/login')}>
                <Text className="text-accent-400 font-bold text-base">Log In</Text>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
