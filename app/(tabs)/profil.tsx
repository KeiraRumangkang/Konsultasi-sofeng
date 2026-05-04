import { MaterialIcons } from "@expo/vector-icons";
import React from "react";
import { Image, SafeAreaView, ScrollView, Text, TouchableOpacity, View } from "react-native";

export default function ProfileScreen() {
  return (
    <SafeAreaView className="flex-1 bg-slate-50">
      <ScrollView className="flex-1" contentContainerStyle={{ paddingBottom: 40 }}>
        <View className="px-6 pt-8 pb-6 bg-white border-b border-slate-200">
          <View className="items-center">
            <Image
              source={{ uri: "https://i.pravatar.cc/150?img=20" }}
              className="w-24 h-24 rounded-full border-4 border-blue-950"
            />
            <Text className="text-xl font-bold text-blue-950 mt-4">Budi Santoso</Text>
            <Text className="text-sm text-slate-500 mt-1">Mahasiswa Teknik Informatika</Text>
          </View>
        </View>

        <View className="px-6 py-6 space-y-4">
          <View className="bg-white rounded-3xl border border-slate-200 p-5 shadow-sm">
            <Text className="text-sm uppercase tracking-widest text-slate-400 mb-3">Akun</Text>
            <View className="space-y-3">
              <View className="flex-row justify-between items-center">
                <Text className="text-sm text-slate-800">Email</Text>
                <Text className="text-sm text-slate-500">budi@example.com</Text>
              </View>
              <View className="flex-row justify-between items-center">
                <Text className="text-sm text-slate-800">NIM</Text>
                <Text className="text-sm text-slate-500">1234567890</Text>
              </View>
            </View>
          </View>

          <View className="bg-white rounded-3xl border border-slate-200 p-5 shadow-sm">
            <Text className="text-sm uppercase tracking-widest text-slate-400 mb-3">Detail Akademik</Text>
            <View className="space-y-3">
              <View className="flex-row justify-between items-center">
                <Text className="text-sm text-slate-800">Program Studi</Text>
                <Text className="text-sm text-slate-500">Teknik Informatika</Text>
              </View>
              <View className="flex-row justify-between items-center">
                <Text className="text-sm text-slate-800">Pembimbing</Text>
                <Text className="text-sm text-slate-500">Dr. Aris</Text>
              </View>
            </View>
          </View>

          <View className="bg-white rounded-3xl border border-slate-200 p-5 shadow-sm">
            <Text className="text-sm uppercase tracking-widest text-slate-400 mb-3">Pengaturan</Text>
            <View className="space-y-3">
              <TouchableOpacity className="flex-row justify-between items-center rounded-2xl bg-slate-50 px-4 py-4">
                <View className="flex-row items-center gap-3">
                  <View className="w-10 h-10 rounded-2xl bg-blue-950 items-center justify-center">
                    <MaterialIcons name="settings" size={20} color="white" />
                  </View>
                  <Text className="text-sm text-slate-800">Pengaturan Akun</Text>
                </View>
                <MaterialIcons name="chevron-right" size={20} color="#64748b" />
              </TouchableOpacity>
              <TouchableOpacity className="flex-row justify-between items-center rounded-2xl bg-slate-50 px-4 py-4">
                <View className="flex-row items-center gap-3">
                  <View className="w-10 h-10 rounded-2xl bg-yellow-500 items-center justify-center">
                    <MaterialIcons name="logout" size={20} color="white" />
                  </View>
                  <Text className="text-sm text-slate-800">Keluar</Text>
                </View>
                <MaterialIcons name="chevron-right" size={20} color="#64748b" />
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
