import { useAppStore } from '@/store/useAppStore';
import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function QuestionDetailScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();

  const user = useAppStore((state) => state.user);
  const question = useAppStore((state) => state.questions.find((q) => q.id === id));
  const addComment = useAppStore((state) => state.addComment);
  const deleteComment = useAppStore((state) => state.deleteComment);
  const updateComment = useAppStore((state) => state.updateComment);
  const deleteQuestion = useAppStore((state) => state.deleteQuestion);

  const [commentText, setCommentText] = useState('');
  const [editingCommentId, setEditingCommentId] = useState<string | null>(null);

  if (!question || typeof id !== 'string') return null;

  const isAuthor = question.authorUsername === user;
  const comments = question.comments ?? [];

  const handleCommentSubmit = () => {
    if (!commentText.trim()) return;

    if (editingCommentId) {
      updateComment(id, editingCommentId, commentText.trim());
      setEditingCommentId(null);
    } else {
      addComment(id, commentText.trim());
    }
    setCommentText('');
  };

  const startEditing = (commentId: string, content: string) => {
    setEditingCommentId(commentId);
    setCommentText(content);
  };

  const handleDeleteComment = (commentId: string) => {
    Alert.alert("Delete Comment", "Are you sure you want to remove this?", [
      { text: "Cancel", style: "cancel" },
      { text: "Delete", style: "destructive", onPress: () => deleteComment(id, commentId) }
    ]);
  };

  const handleDelete = () => {
    Alert.alert(
      "Delete Post",
      "Are you sure you want to delete this question? This action cannot be undone.",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete",
          style: "destructive",
          onPress: () => {
            deleteQuestion(id);
            router.replace('/question');
          }
        }
      ]
    );
  };

  const statusColor = {
    open: { bg: 'bg-emerald-50', text: 'text-emerald-600', dot: 'bg-emerald-500' },
    closed: { bg: 'bg-slate-100', text: 'text-slate-500', dot: 'bg-slate-400' },
    answered: { bg: 'bg-blue-50', text: 'text-blue-600', dot: 'bg-blue-500' },
  };

  const badgeConfig = statusColor[question.status.toLowerCase() as keyof typeof statusColor] || statusColor.open;

  return (
    <SafeAreaView className="flex-1 bg-white">
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{ flex: 1 }}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 0}
      >
        <View className="flex-row justify-between items-center px-6 py-4 border-b border-slate-50">
          <TouchableOpacity onPress={() => router.back()} className="p-2 -ml-2">
            <Ionicons name="arrow-back" size={24} color="black" />
          </TouchableOpacity>

          {isAuthor && (
            <View className="flex-row items-center gap-x-4">
              <TouchableOpacity
                onPress={() => router.push({ pathname: '/question/form', params: { questionId: id } })}
                className="bg-blue-50 px-4 py-2 rounded-xl flex-row items-center"
              >
                <Ionicons name="pencil" size={16} color="#2563eb" />
                <Text className="ml-2 font-bold text-blue-600">Edit Post</Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={handleDelete}
                className="w-10 h-10 bg-red-50 rounded-xl items-center justify-center"
                activeOpacity={0.7}
              >
                <Ionicons name="trash-outline" size={20} color="#ef4444" />
              </TouchableOpacity>
            </View>
          )}
        </View>

        <ScrollView className="flex-1"
          showsVerticalScrollIndicator={false}
          automaticallyAdjustKeyboardInsets={true}
        >
          <View className="px-6 pt-6">
            <View className={`self-start px-3 py-1 rounded-full flex-row items-center mb-4 ${badgeConfig.bg}`}>
              <View className={`w-1.5 h-1.5 rounded-full mr-2 ${badgeConfig.dot}`} />
              <Text className={`text-[10px] font-black uppercase tracking-widest ${badgeConfig.text}`}>
                {question.status}
              </Text>
            </View>

            <Text className="text-3xl font-black text-slate-900 leading-tight mb-4">
              {question.title}
            </Text>

            <View className="flex-row items-center mb-8">
              <View className="w-10 h-10 rounded-full bg-blue-50 items-center justify-center mr-3">
                <Text className="text-blue-600 font-bold text-base">{question.authorUsername.charAt(0).toUpperCase()}</Text>
              </View>
              <Text className="text-slate-500"><Text className="text-slate-900 font-bold">{question.authorUsername}</Text></Text>
            </View>

            <Text className="text-lg text-slate-700 leading-8 mb-10">
              {question.description}
            </Text>

            <View className="h-[1px] bg-slate-100 w-full mb-10" />

            <Text className="text-xl font-black text-slate-900 mb-6">Answers</Text>

            {comments.map((comment) => (
              <View key={comment.id} className="mb-6 flex-row">
                <View className="w-10 h-10 rounded-full bg-blue-50 items-center justify-center mr-3">
                  <Text className="text-blue-600 font-bold text-sm">{comment.authorUsername.charAt(0).toUpperCase()}</Text>
                </View>
                <View className="flex-1 bg-slate-50 rounded-3xl p-4">
                  <View className="flex-row justify-between items-center mb-1">
                    <Text className="font-bold text-slate-900 text-base">{comment.authorUsername}</Text>
                    {comment.authorUsername === user && (
                      <View className="flex-row gap-x-3">
                        <TouchableOpacity onPress={() => startEditing(comment.id, comment.content)}>
                          <Ionicons name="pencil" size={14} color="#64748b" />
                        </TouchableOpacity>
                        <TouchableOpacity onPress={() => handleDeleteComment(comment.id)}>
                          <Ionicons name="trash-outline" size={14} color="#ef4444" />
                        </TouchableOpacity>
                      </View>
                    )}
                  </View>
                  <Text className="text-slate-600 text-base leading-5">{comment.content}</Text>
                </View>
              </View>
            ))}

            {comments.length === 0 && (
              <Text className="text-slate-400 text-center py-10">No answers yet.</Text>
            )}
          </View>
        </ScrollView>

        {question.status === 'open' && (
          <View className="p-4 border-t border-slate-50 bg-white">
          <View className="flex-row items-end bg-slate-100 rounded-[24px] px-4 py-2">
            <TextInput
              className="flex-1 text-slate-900 text-base py-2 max-h-24"
              placeholder={editingCommentId ? "Edit your comment" : "Add a comment"}
              value={commentText}
              onChangeText={setCommentText}
              multiline
            />
            {editingCommentId &&
              <TouchableOpacity
                onPress={() => { setEditingCommentId(null); setCommentText(''); }}
                className="bg-white w-10 h-10 rounded-full items-center justify-center ml-2 mb-1 shadow-sm"
              >
                <Ionicons name="close" size={18} color="red" />
              </TouchableOpacity>
            }
            <TouchableOpacity
              onPress={handleCommentSubmit}
              className="bg-blue-600 w-10 h-10 rounded-full items-center justify-center ml-2 mb-1 shadow-sm"
            >
              <Ionicons name={editingCommentId ? "checkmark" : "send"} size={18} color="white" />
            </TouchableOpacity>
          </View>
        </View>
        )}
      
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}