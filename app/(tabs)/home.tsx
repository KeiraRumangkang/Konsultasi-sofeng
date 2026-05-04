import { MaterialIcons } from "@expo/vector-icons";
import React from "react";
// ✅ Hapus SafeAreaView dari react-native
import { Image, ScrollView, Text, TouchableOpacity, View } from "react-native";
// ✅ Import dari safe-area-context
import { SafeAreaView } from "react-native-safe-area-context";

export default function HomeScreen() {
  return (
    <SafeAreaView className="flex-1 bg-slate-50">
      <ScrollView className="flex-1" contentContainerStyle={{ paddingBottom: 40 }}>
        <View className="px-6 pt-6 pb-6 bg-white border-b border-slate-200">
          <View className="flex-row items-center gap-4">
            <Image
              source={{ uri: "https://i.pravatar.cc/150?img=11" }}
              className="w-14 h-14 rounded-full border-2 border-blue-950"
            />
            <View>
              <Text className="text-xs font-bold text-slate-500 uppercase tracking-widest">Academic Portal</Text>
              <Text className="text-2xl font-bold text-blue-950 mt-1">Halo, Budi Santoso</Text>
            </View>
          </View>
        </View>

        <View className="px-6 py-6 space-y-5">
          <View className="bg-blue-950 rounded-3xl p-5 shadow-sm">
            <Text className="text-sm font-bold text-amber-200 uppercase tracking-widest mb-3">Sesi Mendatang</Text>
            <Text className="text-xl font-bold text-white mb-2">Konsultasi Proposal</Text>
            <Text className="text-sm text-blue-100 mb-4">Besok, 10:00 • Zoom 04</Text>
            <TouchableOpacity className="bg-white rounded-3xl px-4 py-3 items-center">
              <Text className="text-sm font-bold text-blue-950">Lihat Detail</Text>
            </TouchableOpacity>
          </View>

          <View className="bg-white rounded-3xl border border-slate-200 p-5 shadow-sm">
            <Text className="text-sm font-bold text-blue-950 mb-3">Informasi Penting</Text>
            <View className="space-y-3">
              <View className="flex-row items-start gap-3">
                <View className="mt-1 w-2 h-2 rounded-full bg-amber-500" />
                <Text className="text-sm text-slate-600">Pilih maksimal 3 dosen untuk prioritas pembimbingan.</Text>
              </View>
              <View className="flex-row items-start gap-3">
                <View className="mt-1 w-2 h-2 rounded-full bg-blue-950" />
                <Text className="text-sm text-slate-600">Pastikan draf proposal Anda sudah mencapai minimal 60%.</Text>
              </View>
            </View>
          </View>

          <View className="bg-white rounded-3xl border border-slate-200 p-5 shadow-sm">
            <Text className="text-sm font-bold text-blue-950 mb-4">Rekomendasi AI</Text>
            <View className="flex-row items-center gap-4">
              <View className="w-14 h-14 rounded-3xl bg-slate-100 items-center justify-center">
                {/* ✅ Ganti dari Ionicons "auto-awesome" ke MaterialIcons */}
                <MaterialIcons name="auto-awesome" size={24} color="#0f172a" />
              </View>
              <View className="flex-1">
                <Text className="font-bold text-blue-950">Prof. Sarah K. Wijaya</Text>
                <Text className="text-xs text-slate-500 mt-1">Pakar Machine Learning & Data Ethics</Text>
              </View>
            </View>
          </View>

          <View className="bg-white rounded-3xl border border-slate-200 p-5 shadow-sm">
            <Text className="text-sm font-bold text-blue-950 mb-3">Aksi Cepat</Text>
            <View className="flex-row gap-3">
              <TouchableOpacity className="flex-1 rounded-3xl bg-slate-50 p-4 items-center">
                <MaterialIcons name="person-search" size={24} color="#0f172a" />
                <Text className="text-xs font-bold text-slate-900 mt-3">Cari Pembimbing</Text>
              </TouchableOpacity>
              <TouchableOpacity className="flex-1 rounded-3xl bg-slate-50 p-4 items-center">
                <MaterialIcons name="event-available" size={24} color="#b45309" />
                <Text className="text-xs font-bold text-slate-900 mt-3">Booking Sesi</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}