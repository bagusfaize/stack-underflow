import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { Question } from '../types';

interface QuestionCardProps {
    question: Question;
}

export default function QuestionCard({ question }: QuestionCardProps) {
    const router = useRouter();
    const commentCount = question.comments?.length ?? 0;

    const statusColor = {
        open: { bg: 'bg-emerald-50', text: 'text-emerald-600', dot: 'bg-emerald-500' },
        closed: { bg: 'bg-slate-100', text: 'text-slate-500', dot: 'bg-slate-400' },
        answered: { bg: 'bg-blue-50', text: 'text-blue-600', dot: 'bg-blue-500' },
    };

    const badgeConfig = statusColor[question.status.toLowerCase() as keyof typeof statusColor] || statusColor.open;

    const formatDate = (dateString: string) => {
        const date = new Date(dateString);
        const now = new Date();
        const diffInMs = now.getTime() - date.getTime();
        const diffInHours = diffInMs / (1000 * 60 * 60);

        if (diffInHours < 1) {
            const minutes = Math.floor(diffInMs / (1000 * 60));
            return `${minutes}m ago`;
        } else if (diffInHours < 24) {
            return `${Math.floor(diffInHours)}h ago`;
        } else {
            const days = Math.floor(diffInHours / 24);
            return `${days}d ago`;
        }
    };

    return (
        <TouchableOpacity
            onPress={() => router.push(`/question/detail/${question.id}` as any)}
            activeOpacity={0.9}
            className="bg-white rounded-[24px] p-5 mb-4 shadow-sm border border-slate-50"
            style={{
                shadowColor: '#64748b',
                shadowOffset: { width: 0, height: 4 },
                shadowOpacity: 0.05,
                shadowRadius: 12,
                elevation: 2,
            }}
        >
            <View className="flex-row justify-between items-center mb-3">
                <View className={`flex-row items-center px-3 py-1 rounded-full ${badgeConfig.bg}`}>
                    <View className={`w-1.5 h-1.5 rounded-full mr-2 ${badgeConfig.dot}`} />
                    <Text className={`text-[10px] font-black uppercase tracking-widest ${badgeConfig.text}`}>
                        {question.status}
                    </Text>
                </View>
                <Text className="text-sm font-bold text-slate-300 tracking-tighter">
                    {formatDate(question.createdAt)}
                </Text>
            </View>

            <View className="mb-5">
                <Text className="text-xl font-bold text-slate-900 leading-7 mb-1.5" numberOfLines={2}>
                    {question.title}
                </Text>
                <Text className="text-sm text-slate-500 leading-5" numberOfLines={2}>
                    {question.description}
                </Text>
            </View>

            <View className="flex-row justify-between items-center pt-4 border-t border-slate-50">
                <View className="flex-row items-center gap-x-4">
                    <View className="flex-row items-center">
                        <View className="w-6 h-6 rounded-full bg-blue-100 items-center justify-center mr-2">
                            <Text className="text-[10px] font-bold text-blue-600">
                                {question.authorUsername.charAt(0).toUpperCase()}
                            </Text>
                        </View>
                        <Text className="text-xs font-bold text-slate-700">
                            {question.authorUsername}
                        </Text>
                    </View>

                    {commentCount > 0 && (
                        <View className="flex-row items-center bg-slate-50 px-2 py-1.5 rounded-lg">
                            <Ionicons name="chatbubble-outline" size={12} color="#64748b" />
                            <Text className="text-[10px] font-black text-slate-500 ml-1.5">
                                {commentCount}
                            </Text>
                        </View>
                    )}
                </View>
            </View>
        </TouchableOpacity>
    );
}