import React from 'react';
import { Text, View } from 'react-native';

export default function EmptyState() {
  return (
    <View className="flex-1 justify-center items-center px-6 py-12">
      <Text className="text-xl font-bold text-gray-800 mb-2 text-center">
        No Questions Yet
      </Text>
      <Text className="text-sm text-gray-600 text-center">
        Be the first to ask a question!
      </Text>
    </View>
  );
}