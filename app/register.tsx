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

export default function RegisterScreen() {
  const [showPassword, setShowPassword] = useState(false);

  // Fungsi pura-pura untuk mendaftar, mengarahkan kembali ke login atau home
  const handleRegister = () => {
    router.replace("/otp");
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
              <TouchableOpacity onPress={() => router.back()}>
                <Ionicons name="arrow-back" size={24} color="#0f172a" />
              </TouchableOpacity>
              <Text className="text-lg font-bold text-slate-900 tracking-widest uppercase">
                Academic Portal
              </Text>
            </View>
            <TouchableOpacity>
              <Ionicons name="help-circle-outline" size={24} color="#0f172a" />
            </TouchableOpacity>
          </View>

          {/* Main Content */}
          <View className="flex-1 px-6 justify-center py-8">
            <View className="w-full bg-white p-6 rounded-2xl border border-slate-200 shadow-sm relative overflow-hidden">
              {/* Accent Bar */}
              <View className="absolute top-0 left-0 w-full h-1 bg-yellow-500" />

              <View className="mb-6 mt-2">
                <Text className="text-2xl font-bold text-blue-950">
                  Registrasi Mahasiswa Baru
                </Text>
                <Text className="text-sm text-slate-500 mt-2">
                  Silakan lengkapi data diri Anda untuk membuat akun portal akademik.
                </Text>
              </View>

              <View className="space-y-4">
                {/* Full Name */}
                <View>
                  <Text className="text-xs font-bold text-slate-500 mb-2 uppercase">
                    Full Name
                  </Text>
                  <View className="relative justify-center">
                    <View className="absolute left-3 z-10">
                      <Ionicons name="person-outline" size={20} color="#94a3b8" />
                    </View>
                    <TextInput
                      className="w-full pl-10 pr-4 py-3 bg-white border border-slate-300 rounded-lg text-slate-800"
                      placeholder="Masukkan nama lengkap"
                      placeholderTextColor="#94a3b8"
                    />
                  </View>
                </View>

                {/* University Email */}
                <View>
                  <Text className="text-xs font-bold text-slate-500 mb-2 uppercase">
                    University Email
                  </Text>
                  <View className="relative justify-center">
                    <View className="absolute left-3 z-10">
                      <Ionicons name="at-outline" size={20} color="#94a3b8" />
                    </View>
                    <TextInput
                      className="w-full pl-10 pr-4 py-3 bg-white border border-slate-300 rounded-lg text-slate-800"
                      placeholder="nama@univ.ac.id"
                      keyboardType="email-address"
                      autoCapitalize="none"
                      placeholderTextColor="#94a3b8"
                    />
                  </View>
                </View>

                {/* NIM (Student ID) */}
                <View>
                  <Text className="text-xs font-bold text-slate-500 mb-2 uppercase">
                    Student ID (NIM)
                  </Text>
                  <View className="relative justify-center">
                    <View className="absolute left-3 z-10">
                      <Ionicons name="id-card-outline" size={20} color="#94a3b8" />
                    </View>
                    <TextInput
                      className="w-full pl-10 pr-4 py-3 bg-white border border-slate-300 rounded-lg text-slate-800"
                      placeholder="Nomor Induk Mahasiswa"
                      keyboardType="numeric"
                      placeholderTextColor="#94a3b8"
                    />
                  </View>
                </View>

                {/* Password */}
                <View>
                  <Text className="text-xs font-bold text-slate-500 mb-2 uppercase">
                    Password
                  </Text>
                  <View className="relative justify-center">
                    <View className="absolute left-3 z-10">
                      <Ionicons name="lock-closed-outline" size={20} color="#94a3b8" />
                    </View>
                    <TextInput
                      className="w-full pl-10 pr-12 py-3 bg-white border border-slate-300 rounded-lg text-slate-800"
                      placeholder="Min. 8 karakter"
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

                {/* Confirm Password */}
                <View>
                  <Text className="text-xs font-bold text-slate-500 mb-2 uppercase">
                    Confirm Password
                  </Text>
                  <View className="relative justify-center">
                    <View className="absolute left-3 z-10">
                      <Ionicons name="lock-closed-outline" size={20} color="#94a3b8" />
                    </View>
                    <TextInput
                      className="w-full pl-10 pr-10 py-3 bg-white border border-slate-300 rounded-lg text-slate-800"
                      placeholder="Ulangi password"
                      secureTextEntry={!showPassword}
                      placeholderTextColor="#94a3b8"
                    />
                  </View>
                </View>
              </View>

              {/* Submit Button */}
              <View className="pt-6">
                <TouchableOpacity
                  onPress={handleRegister}
                  className="w-full py-4 bg-blue-950 rounded-lg items-center shadow-sm"
                >
                  <Text className="text-white font-bold text-sm tracking-widest uppercase">
                    Daftar
                  </Text>
                </TouchableOpacity>
              </View>

              {/* Footer Link */}
              <View className="mt-6 text-center items-center">
                <Text className="text-sm text-slate-500">
                  Sudah punya akun?{" "}
                  <Text 
                    className="text-blue-950 font-bold"
                    onPress={() => router.push('/login')}
                  >
                    Masuk
                  </Text>
                </Text>
              </View>

              {/* Academic Integrity Disclaimer */}
              <View className="mt-6 p-3 bg-slate-100 rounded-lg flex-row items-start gap-3">
                <Ionicons name="shield-checkmark-outline" size={16} color="#ca8a04" />
                <Text className="text-[10px] text-slate-500 flex-1 leading-relaxed">
                  Dengan mendaftar, Anda menyetujui Pakta Integritas Akademik dan Syarat Layanan Institusi.
                </Text>
              </View>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}