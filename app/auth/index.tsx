import { useAppStore } from '@/store/useAppStore';
import { Ionicons } from '@expo/vector-icons';
import { Redirect } from 'expo-router';
import React, { useState } from 'react';
import {
    Alert,
    KeyboardAvoidingView,
    Platform,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function LoginScreen() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);

    const user = useAppStore((state) => state.user);
    const login = useAppStore((state) => state.login);

    if (user) {
        return <Redirect href="/question" />;
    }

    const handleLogin = () => {
        if (!username.trim() || !password.trim()) {
            Alert.alert('Error', 'Please fill in all fields');
            return;
        }
        login(username.trim());
    };

    return (
        <SafeAreaView className="flex-1 bg-slate-50">
            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                className="flex-1"
            >
                <View className="flex-1 justify-center px-8">
                    <View className="items-center mb-12">
                        <View className="w-20 h-20 bg-blue-600 rounded-2xl items-center justify-center mb-6">
                            <Ionicons name="code-working" size={40} color="white" />
                        </View>
                        <Text className="text-2xl font-black text-slate-900 uppercase">
                            Stack<Text className="text-blue-600"> Underflow</Text>
                        </Text>
                        <Text className="text-slate-500 mt-2 text-base">
                            Log in to your account
                        </Text>
                    </View>

                    <View className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
                        <Text className="text-xl font-bold text-slate-800 mb-6">Sign In</Text>

                        <View className="mb-4">
                            <Text className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2 ml-1">
                                Username
                            </Text>
                            <TextInput
                                className="bg-slate-50 rounded-2xl px-4 py-4 text-base text-slate-900 border border-slate-100"
                                placeholder="Input username"
                                placeholderTextColor="#94a3b8"
                                value={username}
                                onChangeText={setUsername}
                                autoCapitalize="none"
                            />
                        </View>

                        <View className="mb-8">
                            <Text className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2 ml-1">
                                Password
                            </Text>
                            <View className="relative">
                                <TextInput
                                    className="bg-slate-50 rounded-2xl px-4 py-4 text-base text-slate-900 border border-slate-100"
                                    placeholder="Input password"
                                    placeholderTextColor="#94a3b8"
                                    value={password}
                                    onChangeText={setPassword}
                                    secureTextEntry={!showPassword}
                                />
                                <TouchableOpacity
                                    onPress={() => setShowPassword(!showPassword)}
                                    className="absolute right-4 top-4"
                                >
                                    <Ionicons
                                        name={showPassword ? "eye-off-outline" : "eye-outline"}
                                        size={22}
                                        color="#64748b"
                                    />
                                </TouchableOpacity>
                            </View>
                        </View>

                        <TouchableOpacity
                            className="bg-blue-600 rounded-xl py-4 shadow-lg shadow-blue-200"
                            onPress={handleLogin}
                            activeOpacity={0.9}
                        >
                            <Text className="text-white text-center text-lg font-bold">
                                Login
                            </Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
}