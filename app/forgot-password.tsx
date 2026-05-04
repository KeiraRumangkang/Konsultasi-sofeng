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

export default function ForgotPasswordScreen() {
  const [email, setEmail] = useState("");

  // Mengarahkan user ke halaman OTP setelah menekan tombol "Kirim Instruksi"
  const handleSendInstruction = () => {
    router.push("/otp");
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
          {/* Top Navigation Bar */}
          <View className="px-6 py-4 border-b border-slate-200 bg-white flex-row justify-between items-center">
            <View className="flex-row items-center gap-4">
              <TouchableOpacity
                className="w-10 h-10 items-center justify-center rounded-full active:bg-slate-100"
                onPress={() => router.back()}
              >
                <Ionicons name="arrow-back" size={24} color="#0f172a" />
              </TouchableOpacity>
              <Text className="text-sm font-bold text-slate-900 tracking-widest uppercase">
                Academic Portal
              </Text>
            </View>
            <TouchableOpacity className="w-10 h-10 items-center justify-center rounded-full active:bg-slate-100">
              <Ionicons name="help-circle-outline" size={24} color="#0f172a" />
            </TouchableOpacity>
          </View>

          {/* Main Content */}
          <View className="flex-1 px-6 justify-center py-8">
            <View className="w-full bg-white px-6 py-10 rounded-2xl border border-slate-200 shadow-sm relative overflow-hidden">
              {/* Accent Bar */}
              <View className="absolute top-0 left-0 w-full h-1 bg-yellow-500" />

              {/* Icon & Title */}
              <View className="items-center mb-8">
                <View className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mb-6">
                  <Ionicons name="key-outline" size={32} color="#1e3a8a" />
                </View>
                <Text className="text-2xl font-bold text-blue-950 mb-3">
                  Lupa Password?
                </Text>
                <Text className="text-center text-slate-500 text-sm leading-relaxed px-4">
                  Masukkan email kampus Anda untuk menerima instruksi pemulihan
                  password.
                </Text>
              </View>

              {/* Form Input */}
              <View className="space-y-6">
                <View>
                  <Text className="text-xs font-bold text-slate-500 mb-2 uppercase tracking-wider">
                    Email Kampus
                  </Text>
                  <View className="relative justify-center">
                    <TextInput
                      className="w-full pl-4 pr-10 py-3.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-800 text-base"
                      placeholder="name@university.edu"
                      placeholderTextColor="#94a3b8"
                      keyboardType="email-address"
                      autoCapitalize="none"
                      value={email}
                      onChangeText={setEmail}
                    />
                    <View className="absolute right-3 z-10">
                      <Ionicons name="at-outline" size={20} color="#94a3b8" />
                    </View>
                  </View>
                </View>

                {/* Submit Button */}
                <View className="pt-2">
                  <TouchableOpacity
                    onPress={handleSendInstruction}
                    className="w-full py-4 bg-blue-950 rounded-lg flex-row items-center justify-center gap-2 shadow-sm active:opacity-90"
                  >
                    <Text className="text-white font-bold text-sm tracking-widest uppercase">
                      Kirim Instruksi
                    </Text>
                    <Ionicons name="send" size={16} color="white" />
                  </TouchableOpacity>
                </View>
              </View>

              {/* Support Link */}
              <View className="mt-8 pt-6 border-t border-slate-100 flex items-center gap-2">
                <Text className="text-sm text-slate-500">
                  Masih mengalami kendala?
                </Text>
                <TouchableOpacity>
                  <Text className="text-xs font-bold text-yellow-600 uppercase tracking-wider underline">
                    Hubungi Support Akademik
                  </Text>
                </TouchableOpacity>
              </View>
            </View>

            {/* Decorative Institutional Text */}
            <View className="mt-12 flex-row justify-center items-center gap-4 opacity-40">
              <View className="h-[1px] flex-1 bg-slate-300" />
              <Text className="text-xs font-bold text-slate-400 uppercase tracking-[0.2em]">
                Institutional
              </Text>
              <View className="h-[1px] flex-1 bg-slate-300" />
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}