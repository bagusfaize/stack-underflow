import { useAppStore } from '@/store/useAppStore';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import type { QuestionStatus } from '../../types';

export default function QuestionFormScreen() {
  const router = useRouter();
  const { questionId } = useLocalSearchParams();
  const getQuestionById = useAppStore((state) => state.getQuestionById);
  const addQuestion = useAppStore((state) => state.addQuestion);
  const updateQuestion = useAppStore((state) => state.updateQuestion);

  const existingQuestion = questionId ? getQuestionById(questionId as string) : null;
  const isEditMode = !!existingQuestion;

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [status, setStatus] = useState<QuestionStatus>('open');

  useEffect(() => {
    if (existingQuestion) {
      setTitle(existingQuestion.title);
      setDescription(existingQuestion.description);
      setStatus(existingQuestion.status);
    }
  }, [existingQuestion]);

  const handleSubmit = () => {
    if (!title.trim()) {
      Alert.alert('Error', 'Please enter a title');
      return;
    }
    if (!description.trim()) {
      Alert.alert('Error', 'Please enter a description');
      return;
    }

    if (isEditMode && existingQuestion) {
      updateQuestion(existingQuestion.id, title.trim(), description.trim(), status);
    } else {
      addQuestion(title.trim(), description.trim());
    }

    router.back();
  };

  const statusOptions: QuestionStatus[] = ['open', 'answered', 'closed'];

  return (
    <SafeAreaView className="flex-1 bg-slate-50">
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        className="flex-1"
      >
        <ScrollView
          className="flex-1"
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ padding: 24, paddingBottom: 40 }}
        >
          <View className="mb-8">
            <Text className="text-3xl font-black text-slate-900">
              {isEditMode ? 'Edit Question' : 'New Question'}
            </Text>
            <Text className="text-slate-500 mt-1 text-base">
              {isEditMode ? 'Update your question details' : 'Share your question with the community'}
            </Text>
          </View>

          <View className="mb-6">
            <Text className="text-sm font-black text-slate-400 uppercase tracking-wider mb-2 px-1">
              Title
            </Text>
            <View className="bg-white rounded-2xl border border-slate-100 shadow-sm px-4 py-2">
              <TextInput
                className="text-lg text-slate-900 py-2"
                placeholder="Input title"
                value={title}
                onChangeText={setTitle}
                multiline
              />
            </View>
          </View>

          <View className="mb-8">
            <Text className="text-sm font-black text-slate-400 uppercase tracking-wider mb-2 px-1">
              Description
            </Text>
            <View className="bg-white rounded-[24px] border border-slate-100 shadow-sm px-4 py-4 min-h-[250px]">
              <TextInput
                className="text-lg text-slate-700 leading-6"
                placeholder="Input description"
                value={description}
                onChangeText={setDescription}
                multiline
                textAlignVertical="top"
              />
            </View>
          </View>

          {isEditMode && (
            <View className="mb-10">
              <Text className="text-sm font-black text-slate-400 uppercase tracking-wider mb-2 px-1">
                Status
              </Text>
              <View className="flex-row gap-x-3">
                {statusOptions.map((option) => {
                  const isActive = status === option;
                  return (
                    <TouchableOpacity
                      key={option}
                      onPress={() => setStatus(option)}
                      activeOpacity={0.8}
                      className={`flex-1 py-4 rounded-2xl border-2 items-center justify-center shadow-sm ${isActive ? 'bg-white border-blue-500 text-blue-500' : 'bg-white border-slate-100'}`}
                    >
                      <Text className={`text-[10px] font-black uppercase tracking-widest ${isActive ? 'text-blue-500' : 'text-slate-400'}`}>
                        {option}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </View>
            </View>
          )}
        </ScrollView>

        <View className="px-6 py-4 bg-white/80 border-t border-slate-100 flex-row gap-x-3">
          <TouchableOpacity
            onPress={() => router.back()}
            className="flex-1 bg-slate-100 rounded-2xl py-5 items-center justify-center"
            activeOpacity={0.7}
          >
            <Text className="text-slate-600 text-lg font-bold">
              Cancel
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={handleSubmit}
            className="flex-[2] bg-blue-600 rounded-2xl py-5 shadow-xl shadow-blue-200 flex-row justify-center items-center"
            activeOpacity={0.9}
          >
            <Text className="text-center text-lg font-black text-white">
              {isEditMode ? 'Save Changes' : 'Post Question'}
            </Text>
          </TouchableOpacity>
        </View>

      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}