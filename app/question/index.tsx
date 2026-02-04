import EmptyState from '@/components/EmptyState';
import QuestionCard from '@/components/QuestionCard';
import { useAppStore } from '@/store/useAppStore';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
  Alert,
  FlatList,
  RefreshControl,
  Text,
  TouchableOpacity,
  View
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function QuestionListScreen() {
  const router = useRouter();
  const user = useAppStore((state) => state.user);
  const questions = useAppStore((state) => state.questions);
  const logout = useAppStore((state) => state.logout);

  const [refreshing, setRefreshing] = useState(false);

  const handleLogout = () => {
    Alert.alert('Logout', 'Are you sure you want to logout?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Logout',
        style: 'destructive',
        onPress: () => {
          logout();
          router.replace('/');
        },
      },
    ]);
  };

  const handleCreateQuestion = () => {
    router.push('./question/form');
  };

  const onRefresh = () => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1000);
  };

  return (
    <SafeAreaView className="flex-1 bg-slate-50">
      <View className="px-6 pt-10 pb-6 bg-white border-b border-slate-50">
        <View className="flex-row justify-between items-center mb-4">
          <Text className="text-slate-400 text-lg font-bold tracking-tight">
            Welcome back, <Text className="text-blue-600">{user}</Text>
          </Text>

          <View className="flex-row gap-x-3">
            <TouchableOpacity
              onPress={handleLogout}
              className="w-11 h-11 bg-slate-50 rounded-2xl items-center justify-center border border-slate-100"
            >
              <Ionicons name="log-out-outline" size={20} color="#ef4444" />
            </TouchableOpacity>
          </View>
        </View>

        <View>
          <Text className="text-3xl font-black text-slate-900 tracking-wide">
            Explore Questions
          </Text>
        </View>
      </View>

      <FlatList
        data={questions}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <QuestionCard
            question={item}
          />
        )}
        ListEmptyComponent={<EmptyState />}
        contentContainerStyle={{
          paddingHorizontal: 20,
          paddingTop: 20,
          paddingBottom: 100,
        }}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor="#2563eb"
          />
        }
      />

      <TouchableOpacity
        onPress={handleCreateQuestion}
        className="absolute bottom-8 right-6 bg-blue-600 w-16 h-16 rounded-3xl items-center justify-center shadow-2xl shadow-blue-400"
        activeOpacity={0.9}
        style={{
          elevation: 10,
        }}
      >
        <Ionicons name="add" size={32} color="white" />
      </TouchableOpacity>
    </SafeAreaView>
  );
}