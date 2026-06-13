import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';

const trackingOptions = [
  { title: 'Hydration', icon: '💧', route: '/hydration', color: 'bg-accent-600' },
  { title: 'Sleep', icon: '😴', route: '/sleep', color: 'bg-primary-600' },
  { title: 'Habits', icon: '✅', route: '/habits', color: 'bg-green-600' },
  { title: 'Nutrition', icon: '🍎', route: '/nutrition', color: 'bg-orange-600' },
];

export default function TrackScreen() {
  return (
    <SafeAreaView className="flex-1 bg-dark-900">
      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        <View className="px-6 pt-12 pb-6">
          <Text className="text-4xl font-extrabold text-white mb-2 tracking-tight">Health Hub</Text>
          <Text className="text-lg text-dark-300 font-medium">Select a category to log your activity</Text>
        </View>

        <View className="px-6 pb-24">
          <View className="flex-row flex-wrap gap-4">
            {trackingOptions.map((option, index) => (
              <TouchableOpacity
                key={index}
                onPress={() => router.push(option.route as any)}
                activeOpacity={0.8}
                className="w-[47%] aspect-[1/1.1] bg-dark-800 rounded-[32px] p-6 justify-between border border-dark-700 shadow-lg"
              >
                <View className={`w-14 h-14 ${option.color.replace('bg-', 'bg-')}/20 rounded-2xl items-center justify-center`}>
                  <Text className="text-4xl">{option.icon}</Text>
                </View>
                <View>
                  <Text className="text-white text-xl font-bold mb-1">{option.title}</Text>
                  <View className="flex-row items-center">
                    <Text className="text-dark-400 text-xs font-semibold mr-1 uppercase">Track Now</Text>
                    <Text className="text-accent-400 text-sm">→</Text>
                  </View>
                </View>
              </TouchableOpacity>
            ))}
          </View>
          
          {/* AI Tip Section */}
          <View className="mt-8 bg-primary-600/10 rounded-3xl p-6 border border-primary-500/20">
            <View className="flex-row items-center mb-3">
              <Text className="text-2xl mr-3">💡</Text>
              <Text className="text-primary-300 font-bold uppercase tracking-wider text-xs">Pro Tip</Text>
            </View>
            <Text className="text-white text-base leading-6 font-medium">
              Consistency is key. Try to log your data at the same time every day to build a stronger habit streak.
            </Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
