import { Ionicons, MaterialIcons } from "@expo/vector-icons";
import React, { useState } from "react";
import {
  Image,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";


export default function AcademicSchedule() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = () => {
    setIsLoggedIn(true);
  };

  if (!isLoggedIn) {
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
            <View className="px-6 py-4 border-b border-slate-200 bg-white flex-row justify-between items-center">
              <Text className="text-lg font-bold text-slate-900 tracking-widest uppercase">
                Academic Schedule
              </Text>
              <TouchableOpacity>
                <Ionicons name="notifications-outline" size={24} color="#0f172a" />
              </TouchableOpacity>
            </View>

            <View className="flex-1 px-6 justify-center py-10">
              <View className="w-full bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
                <View className="items-center mb-8">
                  <View className="w-16 h-16 rounded-full bg-blue-950 items-center justify-center mb-4">
                    <Ionicons name="school" size={32} color="white" />
                  </View>
                  <Text className="text-2xl font-bold text-blue-950 mb-2">Masuk</Text>
                  <Text className="text-sm text-slate-600 text-center">
                    Masukkan kredensial Anda untuk melanjutkan
                  </Text>
                </View>

                <View className="space-y-4">
                  <View>
                    <Text className="text-sm font-medium text-slate-700 mb-2">Email</Text>
                    <TextInput
                      className="w-full px-4 py-3 border border-slate-300 rounded-2xl bg-slate-50 text-slate-900"
                      placeholder="nama@domain.com"
                      keyboardType="email-address"
                      autoCapitalize="none"
                      placeholderTextColor="#64748b"
                    />
                  </View>

                  <View>
                    <Text className="text-sm font-medium text-slate-700 mb-2">Password</Text>
                    <View className="relative">
                      <TextInput
                        className="w-full px-4 py-3 pr-12 border border-slate-300 rounded-2xl bg-slate-50 text-slate-900"
                        placeholder="Masukkan password"
                        secureTextEntry={!showPassword}
                        autoCapitalize="none"
                        placeholderTextColor="#64748b"
                      />
                      <TouchableOpacity
                        className="absolute right-3 top-3"
                        onPress={() => setShowPassword(!showPassword)}
                      >
                        <Ionicons
                          name={showPassword ? "eye-off" : "eye"}
                          size={20}
                          color="#64748b"
                        />
                      </TouchableOpacity>
                    </View>
                  </View>

                  <TouchableOpacity className="items-end mb-6">
                    <Text className="text-sm text-blue-600 font-medium">Lupa Password?</Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    className="w-full bg-blue-950 py-4 rounded-2xl items-center"
                    onPress={handleLogin}
                  >
                    <Text className="text-white font-bold text-base">Masuk</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-slate-50">
      <View className="bg-white border-b border-slate-200 px-6 py-4 flex-row justify-between items-center">
        <View className="flex-row items-center gap-3">
          <View className="w-10 h-10 rounded-2xl bg-slate-100 items-center justify-center">
            <MaterialIcons name="account-balance" size={24} color="#0f172a" />
          </View>
          <View>
            <Text className="text-xs uppercase tracking-widest text-slate-500">Academic Portal</Text>
            <Text className="text-lg font-bold text-slate-950">Academic Schedule</Text>
          </View>
        </View>

        <View className="flex-row items-center gap-3">
          <TouchableOpacity>
            <MaterialIcons name="notifications-none" size={24} color="#0f172a" />
          </TouchableOpacity>
          <Image
            source={{ uri: "https://i.pravatar.cc/150?img=11" }}
            className="w-10 h-10 rounded-full bg-slate-200"
          />
        </View>
      </View>

      <ScrollView className="flex-1" contentContainerStyle={{ paddingBottom: 40 }}>
        <View className="px-6 py-6 space-y-6">
          <View className="space-y-3">
            <View className="flex-row items-center gap-2">
              <Text className="text-xs uppercase tracking-widest text-slate-400">Dashboard</Text>
              <MaterialIcons name="chevron-right" size={16} color="#94a3b8" />
              <Text className="text-xs uppercase tracking-widest text-slate-900 font-bold">
                Jadwal Bimbingan
              </Text>
            </View>
            <Text className="text-3xl font-bold text-slate-950">Jadwal Bimbingan</Text>
            <Text className="text-sm text-slate-600">
              Kelola sesi konsultasi akademik Anda bersama dosen pembimbing.
            </Text>
          </View>

          <View className="border-b border-slate-200 flex-row items-end gap-4">
            <TouchableOpacity className="pb-3 border-b-2 border-blue-950 flex-row items-center gap-2">
              <MaterialIcons name="calendar-today" size={18} color="#0f172a" />
              <Text className="text-sm font-semibold text-slate-950">Mendatang</Text>
            </TouchableOpacity>
            <TouchableOpacity className="pb-3 flex-row items-center gap-2">
              <MaterialIcons name="history" size={18} color="#64748b" />
              <Text className="text-sm text-slate-500">Riwayat</Text>
            </TouchableOpacity>
          </View>

          <View className="space-y-4">
            <View className="bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-sm">
              <View className="bg-slate-100 p-5 border-b border-slate-200">
                <Text className="text-xs uppercase tracking-widest text-slate-500">OCTOBER</Text>
                <Text className="text-2xl font-bold text-slate-950 mt-2">14</Text>
                <Text className="text-sm text-slate-600 mt-1">10:00 - 11:30</Text>
              </View>
              <View className="p-5 space-y-4">
                <View className="flex-row items-center gap-2">
                  <MaterialIcons name="stars" size={20} color="#0f172a" />
                  <Text className="text-lg font-bold text-slate-950">Dr. Aris Setiawan, M.T.</Text>
                </View>
                <View className="flex-row items-center gap-2">
                  <MaterialIcons name="topic" size={20} color="#94a3b8" />
                  <Text className="text-sm text-slate-600">Review Metodologi Penelitian</Text>
                </View>
                <View className="flex-row flex-wrap gap-2">
                  <View className="inline-flex items-center gap-1.5 px-3 py-1 bg-slate-100 rounded-full">
                    <MaterialIcons name="school" size={14} color="#334155" />
                    <Text className="text-[12px] text-slate-600 font-semibold">Undergraduate</Text>
                  </View>
                  <View className="inline-flex items-center gap-1.5 px-3 py-1 bg-slate-100 rounded-full">
                    <MaterialIcons name="bookmark" size={14} color="#334155" />
                    <Text className="text-[12px] text-slate-600 font-semibold">Prerequisite</Text>
                  </View>
                </View>
                <View className="flex-row flex-wrap gap-3 mt-4 border-t border-slate-200 pt-4">
                  <TouchableOpacity className="bg-blue-950 px-5 py-3 rounded-2xl flex-row items-center gap-2">
                    <MaterialIcons name="video-chat" size={18} color="white" />
                    <Text className="text-sm font-bold text-white">Buka Zoom</Text>
                  </TouchableOpacity>
                  <TouchableOpacity className="border border-slate-300 px-5 py-3 rounded-2xl flex-row items-center gap-2">
                    <MaterialIcons name="calendar-month" size={18} color="#0f172a" />
                    <Text className="text-sm font-bold text-slate-950">Reschedule</Text>
                  </TouchableOpacity>
                  <TouchableOpacity className="px-4 py-3 rounded-2xl">
                    <Text className="text-sm font-semibold text-red-600">Batalkan Sesi</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>

            <View className="bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-sm">
              <View className="bg-slate-100 p-5 border-b border-slate-200">
                <Text className="text-xs uppercase tracking-widest text-slate-500">OCTOBER</Text>
                <Text className="text-2xl font-bold text-slate-950 mt-2">18</Text>
                <Text className="text-sm text-slate-600 mt-1">13:00 - 14:30</Text>
              </View>
              <View className="p-5 space-y-4">
                <View className="flex-row items-center gap-2">
                  <MaterialIcons name="stars" size={20} color="#0f172a" />
                  <Text className="text-lg font-bold text-slate-950">Prof. Siti Aminah, Ph.D.</Text>
                </View>
                <View className="flex-row items-center gap-2">
                  <MaterialIcons name="location-on" size={20} color="#94a3b8" />
                  <Text className="text-sm text-slate-600">Finalisasi Bab 3 & Pengumpulan Data Primer</Text>
                </View>
                <View className="flex-row flex-wrap gap-3 mt-4 border-t border-slate-200 pt-4">
                  <TouchableOpacity className="bg-blue-950 px-5 py-3 rounded-2xl flex-row items-center gap-2">
                    <MaterialIcons name="meeting-room" size={18} color="white" />
                    <Text className="text-sm font-bold text-white">Ruang 302</Text>
                  </TouchableOpacity>
                  <TouchableOpacity className="border border-slate-300 px-5 py-3 rounded-2xl flex-row items-center gap-2">
                    <MaterialIcons name="calendar-month" size={18} color="#0f172a" />
                    <Text className="text-sm font-bold text-slate-950">Reschedule</Text>
                  </TouchableOpacity>
                  <TouchableOpacity className="px-4 py-3 rounded-2xl">
                    <Text className="text-sm font-semibold text-red-600">Batalkan Sesi</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          </View>

          <View className="space-y-4">
            <Text className="text-lg font-bold text-slate-950">Sesi Terakhir</Text>
            <View className="bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-sm">
              <View className="flex-row px-4 py-3 border-b border-slate-200 bg-slate-50">
                <Text className="flex-1 text-[11px] uppercase tracking-widest text-slate-500">Tanggal</Text>
                <Text className="flex-1 text-[11px] uppercase tracking-widest text-slate-500">Dosen</Text>
                <Text className="flex-1 text-[11px] uppercase tracking-widest text-slate-500">Status</Text>
                <Text className="flex-1 text-right text-[11px] uppercase tracking-widest text-slate-500">
                  Aksi
                </Text>
              </View>
              <View className="flex-row px-4 py-4 border-b border-slate-200 items-center">
                <Text className="flex-1 text-sm font-medium text-slate-900">05 Okt, 09:00</Text>
                <Text className="flex-1 text-sm text-slate-700">Dr. Aris Setiawan, M.T.</Text>
                <Text className="flex-1 text-sm text-emerald-700">Selesai</Text>
                <TouchableOpacity className="flex-1 items-end">
                  <Text className="text-sm font-bold text-blue-950">Lihat</Text>
                </TouchableOpacity>
              </View>
              <View className="flex-row px-4 py-4 bg-slate-50 items-center">
                <Text className="flex-1 text-sm font-medium text-slate-900">28 Sep, 15:30</Text>
                <Text className="flex-1 text-sm text-slate-700">Prof. Siti Aminah, Ph.D.</Text>
                <Text className="flex-1 text-sm text-slate-600">Dibatalkan</Text>
                <Text className="flex-1 text-right text-sm text-slate-400 italic">-</Text>
              </View>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
