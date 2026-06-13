import { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Alert,
} from 'react-native';
import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useStore } from '../../store/useStore';
import { updateUserProfile } from '../../lib/supabase';

export default function ProfileSetupScreen() {
  const { user, setUser, setHasCompletedOnboarding } = useStore();
  const [age, setAge] = useState('');
  const [height, setHeight] = useState('');
  const [weight, setWeight] = useState('');
  const [gender, setGender] = useState<string>('');
  const [loading, setLoading] = useState(false);

  const genderOptions = [
    { label: 'Male', value: 'male' },
    { label: 'Female', value: 'female' },
    { label: 'Other', value: 'other' },
    { label: 'Prefer not to say', value: 'prefer_not_to_say' },
  ];

  const handleContinue = async () => {
    // Optional validation - users can skip
    if (!user) {
      Alert.alert('Error', 'User not found. Please log in again.');
      return;
    }

    setLoading(true);

    try {
      const updates = {
        age: age ? parseInt(age) : null,
        height: height ? parseFloat(height) : null,
        weight: weight ? parseFloat(weight) : null,
        gender: gender || null,
        updated_at: new Date().toISOString(),
      };

      await updateUserProfile(user.id, updates);

      // Update local state
      setUser({
        ...user,
        ...updates,
      });

      // Mark onboarding as complete
      setHasCompletedOnboarding(true);

      // Navigate to main app
      router.replace('/(tabs)');
    } catch (error: any) {
      console.error('Profile update error:', error);
      Alert.alert('Error', error.message || 'Failed to update profile');
    } finally {
      setLoading(false);
    }
  };

  const handleSkip = () => {
    setHasCompletedOnboarding(true);
    router.replace('/(tabs)');
  };

  return (
    <SafeAreaView className="flex-1 bg-dark-900">
      <ScrollView className="flex-1 px-6">
          <View className="items-center mb-8">
            <View className="w-20 h-20 bg-accent-500/10 rounded-3xl items-center justify-center mb-4">
              <Text className="text-4xl">👤</Text>
            </View>
            <Text className="text-3xl font-bold text-white mb-2 text-center">Tell us about yourself</Text>
            <Text className="text-base text-dark-300 text-center px-4">
              Help us personalize your health insights and goals
            </Text>
          </View>

          {/* Age Input */}
          <View className="mb-5">
            <Text className="text-dark-300 mb-2 text-sm font-semibold ml-1">AGE</Text>
            <TextInput
              value={age}
              onChangeText={setAge}
              placeholder="e.g. 25"
              placeholderTextColor="#475569"
              className="bg-dark-800 text-white px-5 py-4 rounded-2xl text-base border border-dark-700 focus:border-accent-500"
              keyboardType="number-pad"
            />
          </View>

          {/* Height Input */}
          <View className="mb-5">
            <Text className="text-dark-300 mb-2 text-sm font-semibold ml-1">HEIGHT (CM)</Text>
            <TextInput
              value={height}
              onChangeText={setHeight}
              placeholder="e.g. 175"
              placeholderTextColor="#475569"
              className="bg-dark-800 text-white px-5 py-4 rounded-2xl text-base border border-dark-700 focus:border-accent-500"
              keyboardType="decimal-pad"
            />
          </View>

          {/* Weight Input */}
          <View className="mb-5">
            <Text className="text-dark-300 mb-2 text-sm font-semibold ml-1">WEIGHT (KG)</Text>
            <TextInput
              value={weight}
              onChangeText={setWeight}
              placeholder="e.g. 70"
              placeholderTextColor="#475569"
              className="bg-dark-800 text-white px-5 py-4 rounded-2xl text-base border border-dark-700 focus:border-accent-500"
              keyboardType="decimal-pad"
            />
          </View>

          {/* Gender Selection */}
          <View className="mb-8">
            <Text className="text-dark-300 mb-3 text-sm font-semibold ml-1">GENDER</Text>
            <View className="flex-row flex-wrap gap-3">
              {genderOptions.map((option) => (
                <TouchableOpacity
                  key={option.value}
                  onPress={() => setGender(option.value)}
                  activeOpacity={0.7}
                  className={`px-5 py-3 rounded-2xl border ${
                    gender === option.value 
                      ? 'bg-accent-500 border-accent-400' 
                      : 'bg-dark-800 border-dark-700'
                  }`}
                >
                  <Text
                    className={`${
                      gender === option.value ? 'text-white' : 'text-dark-300'
                    } font-semibold`}
                  >
                    {option.label}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Continue Button */}
          <TouchableOpacity
            onPress={handleContinue}
            disabled={loading}
            activeOpacity={0.8}
            className={`bg-accent-500 rounded-2xl py-4 items-center shadow-lg shadow-accent-500/20 mb-4 ${
              loading ? 'opacity-50' : ''
            }`}
          >
            <Text className="text-white text-lg font-bold">
              {loading ? 'Saving Profile...' : 'Complete Setup'}
            </Text>
          </TouchableOpacity>

          {/* Skip Button */}
          <TouchableOpacity onPress={handleSkip} className="items-center py-4 mb-8">
            <Text className="text-dark-400 text-base font-medium">Skip for now</Text>
          </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}
