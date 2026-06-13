import { useEffect, useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, RefreshControl } from 'react-native';
import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useStore } from '../../store/useStore';
import { getGreeting, calculateTodayHydration, calculateHydrationPercentage } from '../../utils/health-calculations';

export default function HomeScreen() {
  const {
    user,
    hydrationGoal,
    todayHydration,
    sleepGoal,
    recentSleep,
    habits,
    habitLogs,
    todayMeals,
    nutritionGoal,
    streaks,
  } = useStore();

  const [refreshing, setRefreshing] = useState(false);

  const onRefresh = async () => {
    setRefreshing(true);
    // Here you would fetch fresh data from Supabase
    setTimeout(() => setRefreshing(false), 1000);
  };

  // Calculate current stats
  const currentHydration = calculateTodayHydration(todayHydration);
  const hydrationPercentage = calculateHydrationPercentage(currentHydration, hydrationGoal);

  const lastSleep = recentSleep[0];
  const sleepHours = lastSleep?.duration_hours || 0;

  const activeHabits = habits.filter(h => h.is_active);
  const todayHabitLogs = habitLogs.filter(log => {
    const logDate = new Date(log.logged_at).toDateString();
    const today = new Date().toDateString();
    return logDate === today && log.completed;
  });
  const habitCompletion = activeHabits.length > 0
    ? Math.round((todayHabitLogs.length / activeHabits.length) * 100)
    : 0;

  const todayCalories = todayMeals.reduce((sum, meal) => sum + (meal.calories || 0), 0);
  const caloriePercentage = Math.round((todayCalories / nutritionGoal.calories) * 100);

  const longestStreak = streaks.reduce((max, s) => Math.max(max, s.longest_streak), 0);

  return (
    <SafeAreaView className="flex-1 bg-dark-900">
      <ScrollView
        className="flex-1"
        showsVerticalScrollIndicator={false}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor="#14b8a6" />}
      >
        {/* Header Section */}
        <View className="px-6 pt-8 pb-8 flex-row justify-between items-center">
          <View>
            <Text className="text-dark-300 text-base font-medium">{getGreeting()},</Text>
            <Text className="text-3xl font-bold text-white mt-1">{user?.full_name?.split(' ')[0] || 'Health Mate'}</Text>
          </View>
          <TouchableOpacity 
            onPress={() => router.push('/(tabs)/profile')}
            className="w-14 h-14 bg-dark-800 rounded-2xl items-center justify-center border border-dark-700 shadow-sm"
          >
            <Text className="text-3xl">👤</Text>
          </TouchableOpacity>
        </View>

        {/* Daily Progress Highlights */}
        <View className="px-6 pb-2">
          <Text className="text-white text-xl font-bold mb-4 ml-1">Today's Progress</Text>
          
          <View className="flex-row gap-4 mb-4">
            {/* Hydration Card */}
            <TouchableOpacity
              onPress={() => router.push('/hydration')}
              activeOpacity={0.8}
              className="flex-1 bg-dark-800 rounded-3xl p-5 border border-dark-700"
            >
              <View className="w-10 h-10 bg-accent-500/10 rounded-xl items-center justify-center mb-3">
                <Text className="text-xl">💧</Text>
              </View>
              <Text className="text-dark-300 text-xs font-semibold uppercase tracking-wider mb-1">Water</Text>
              <Text className="text-white text-xl font-bold mb-3">{currentHydration}ml</Text>
              <View className="h-1.5 bg-dark-700 rounded-full overflow-hidden">
                <View
                  className="bg-accent-500 h-full rounded-full"
                  style={{ width: `${Math.min(hydrationPercentage, 100)}%` }}
                />
              </View>
            </TouchableOpacity>

            {/* Sleep Card */}
            <TouchableOpacity
              onPress={() => router.push('/sleep')}
              activeOpacity={0.8}
              className="flex-1 bg-dark-800 rounded-3xl p-5 border border-dark-700"
            >
              <View className="w-10 h-10 bg-primary-500/10 rounded-xl items-center justify-center mb-3">
                <Text className="text-xl">😴</Text>
              </View>
              <Text className="text-dark-300 text-xs font-semibold uppercase tracking-wider mb-1">Sleep</Text>
              <Text className="text-white text-xl font-bold mb-3">{sleepHours}h</Text>
              <View className="h-1.5 bg-dark-700 rounded-full overflow-hidden">
                <View
                  className="bg-primary-500 h-full rounded-full"
                  style={{ width: `${Math.min((sleepHours / sleepGoal) * 100, 100)}%` }}
                />
              </View>
            </TouchableOpacity>
          </View>

          <View className="flex-row gap-4 mb-8">
            {/* Habits Card */}
            <TouchableOpacity
              onPress={() => router.push('/habits')}
              activeOpacity={0.8}
              className="flex-1 bg-dark-800 rounded-3xl p-5 border border-dark-700"
            >
              <View className="w-10 h-10 bg-green-500/10 rounded-xl items-center justify-center mb-3">
                <Text className="text-xl">✅</Text>
              </View>
              <Text className="text-dark-300 text-xs font-semibold uppercase tracking-wider mb-1">Habits</Text>
              <Text className="text-white text-xl font-bold mb-3">{habitCompletion}%</Text>
              <View className="h-1.5 bg-dark-700 rounded-full overflow-hidden">
                <View
                  className="bg-green-500 h-full rounded-full"
                  style={{ width: `${habitCompletion}%` }}
                />
              </View>
            </TouchableOpacity>

            {/* Calories Card */}
            <TouchableOpacity
              onPress={() => router.push('/nutrition')}
              activeOpacity={0.8}
              className="flex-1 bg-dark-800 rounded-3xl p-5 border border-dark-700"
            >
              <View className="w-10 h-10 bg-orange-500/10 rounded-xl items-center justify-center mb-3">
                <Text className="text-xl">🍎</Text>
              </View>
              <Text className="text-dark-300 text-xs font-semibold uppercase tracking-wider mb-1">Calories</Text>
              <Text className="text-white text-xl font-bold mb-3">{todayCalories}</Text>
              <View className="h-1.5 bg-dark-700 rounded-full overflow-hidden">
                <View
                  className="bg-orange-500 h-full rounded-full"
                  style={{ width: `${Math.min(caloriePercentage, 100)}%` }}
                />
              </View>
            </TouchableOpacity>
          </View>

          {/* Streak Section */}
          <TouchableOpacity
            onPress={() => router.push('/(tabs)/progress')}
            activeOpacity={0.9}
            className="bg-accent-600 rounded-[32px] p-6 border border-accent-500 shadow-xl shadow-accent-600/30 mb-8 overflow-hidden"
          >
            <View className="flex-row items-center justify-between z-10">
              <View className="flex-1 pr-4">
                <Text className="text-accent-100 text-sm font-bold uppercase tracking-widest mb-1">Active Streak</Text>
                <Text className="text-white text-3xl font-extrabold mb-1">{longestStreak} Days Strong!</Text>
                <Text className="text-accent-100/80 text-sm font-medium">You're doing amazing! Keep pushing forward.</Text>
              </View>
              <View className="w-20 h-20 bg-white/20 rounded-full items-center justify-center">
                <Text className="text-5xl">🔥</Text>
              </View>
            </View>
            {/* Subtle background circle decorations */}
            <View className="absolute -bottom-10 -left-10 w-40 h-40 bg-white/5 rounded-full" />
            <View className="absolute -top-10 -right-10 w-32 h-32 bg-white/5 rounded-full" />
          </TouchableOpacity>
        </View>

        {/* AI & Quick Actions */}
        <View className="px-6 pb-12">
          <Text className="text-white text-xl font-bold mb-5 ml-1">Quick Actions</Text>
          <View className="flex-row gap-4">
            <TouchableOpacity
              onPress={() => router.push('/(tabs)/companion')}
              activeOpacity={0.8}
              className="bg-dark-800 rounded-3xl p-6 flex-1 items-center border border-dark-700"
            >
              <View className="w-14 h-14 bg-accent-500/20 rounded-2xl items-center justify-center mb-4">
                <Text className="text-3xl">🤖</Text>
              </View>
              <Text className="text-white font-bold text-base">Ask Aurora</Text>
              <Text className="text-dark-400 text-xs mt-1 text-center font-medium">AI Coaching</Text>
            </TouchableOpacity>
            
            <TouchableOpacity
              onPress={() => router.push('/(tabs)/track')}
              activeOpacity={0.8}
              className="bg-dark-800 rounded-3xl p-6 flex-1 items-center border border-dark-700"
            >
              <View className="w-14 h-14 bg-primary-500/20 rounded-2xl items-center justify-center mb-4">
                <Text className="text-3xl">📈</Text>
              </View>
              <Text className="text-white font-bold text-base">Track Hub</Text>
              <Text className="text-dark-400 text-xs mt-1 text-center font-medium">Log Activity</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
