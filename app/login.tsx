import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";

export default function LoginScreen() {
  const [showPassword, setShowPassword] = useState(false);

  // Fungsi pura-pura untuk login, langsung arahkan ke halaman utama
  const handleLogin = () => {
    router.replace("/"); // Mengarahkan ke app/(tabs)/index.tsx
  };

  return (
    <SafeAreaView className="flex-1 bg-slate-50">
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        className="flex-1"
      >
        <ScrollView
          contentContainerStyle={{ flexGrow: 1 }}
          keyboardShouldPersistTaps="handled"
        >
          {/* Header Mobile */}
          <View className="px-6 py-4 border-b border-slate-200 bg-white flex-row justify-between items-center">
            <Text className="text-lg font-bold text-slate-900 tracking-widest uppercase">
              Academic Portal
            </Text>
            <TouchableOpacity>
              <Ionicons name="help-circle-outline" size={24} color="#64748b" />
            </TouchableOpacity>
          </View>

          {/* Main Content */}
          <View className="flex-1 px-6 justify-center py-10">
            <View className="w-full bg-white p-6 rounded-2xl border border-slate-200 shadow-sm relative overflow-hidden">
              {/* Garis atas kuning/gold */}
              <View className="absolute top-0 left-0 w-full h-1 bg-yellow-500" />

              {/* Title & Icon */}
              <View className="items-center mb-8 mt-2">
                <View className="w-16 h-16 bg-blue-50 rounded-full items-center justify-center mb-4">
                  <Ionicons name="school" size={32} color="#1e3a8a" />
                </View>
                <Text className="text-2xl font-bold text-blue-950 mb-1">
                  Selamat Datang
                </Text>
                <Text className="text-sm text-slate-500">
                  Silakan masuk ke akun institusi Anda
                </Text>
              </View>

              {/* Form Input */}
              <View className="space-y-4 mb-6">
                {/* Email */}
                <View>
                  <Text className="text-xs font-bold text-slate-500 mb-2">
                    EMAIL INSTITUSI
                  </Text>
                  <View className="relative justify-center">
                    <View className="absolute left-3 z-10">
                      <Ionicons name="mail-outline" size={20} color="#94a3b8" />
                    </View>
                    <TextInput
                      className="w-full pl-10 pr-4 py-3 bg-white border border-slate-300 rounded-lg text-slate-800"
                      placeholder="nama@universitas.ac.id"
                      keyboardType="email-address"
                      autoCapitalize="none"
                      placeholderTextColor="#94a3b8"
                    />
                  </View>
                </View>

                {/* Password */}
                <View>
                  <View className="flex-row justify-between items-center mb-2">
                    <Text className="text-xs font-bold text-slate-500">
                      KATA SANDI
                    </Text>
                    <View className="items-end mb-6">
                        <TouchableOpacity onPress={() => router.push('/forgot-password' as any)}>
                            <Text className="text-sm font-semibold text-blue-950 hover:underline">
                            LUPA PASSWORD?
                            </Text>
                        </TouchableOpacity>
                    </View>
                  </View>
                  <View className="relative justify-center">
                    <View className="absolute left-3 z-10">
                      <Ionicons
                        name="lock-closed-outline"
                        size={20}
                        color="#94a3b8"
                      />
                    </View>
                    <TextInput
                      className="w-full pl-10 pr-12 py-3 bg-white border border-slate-300 rounded-lg text-slate-800"
                      placeholder="••••••••"
                      secureTextEntry={!showPassword}
                      placeholderTextColor="#94a3b8"
                    />
                    <TouchableOpacity
                      className="absolute right-3 z-10"
                      onPress={() => setShowPassword(!showPassword)}
                    >
                      <Ionicons
                        name={showPassword ? "eye-off-outline" : "eye-outline"}
                        size={20}
                        color="#94a3b8"
                      />
                    </TouchableOpacity>
                  </View>
                </View>
              </View>

              {/* Login Button */}
              <TouchableOpacity
                onPress={handleLogin}
                className="w-full py-3.5 bg-blue-950 rounded-lg items-center mb-6"
              >
                <Text className="text-white font-bold text-base">Masuk</Text>
              </TouchableOpacity>

              {/* Divider */}
              <View className="flex-row items-center mb-6">
                <View className="flex-1 h-[1px] bg-slate-200" />
                <Text className="px-4 text-xs font-bold text-slate-400">
                  ATAU
                </Text>
                <View className="flex-1 h-[1px] bg-slate-200" />
              </View>

              {/* Google Button */}
              <TouchableOpacity className="w-full py-3 border border-slate-300 rounded-lg items-center justify-center flex-row mb-6 bg-slate-50">
                <Ionicons
                  name="logo-google"
                  size={18}
                  color="#ea4335"
                  style={{ marginRight: 10 }}
                />
                <Text className="text-blue-950 font-bold text-sm">
                  Masuk dengan Google
                </Text>
              </TouchableOpacity>

              {/* Register Link */}
               <View className="pt-6 border-t border-slate-100 items-center">
                    <Text className="text-sm text-slate-500">
                    Belum memiliki akun?{" "}
                        <Text 
                            className="text-yellow-600 font-bold"
                            onPress={() => router.push('/register')}
                        >
                            Daftar
                        </Text>
                    </Text>
                </View>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}